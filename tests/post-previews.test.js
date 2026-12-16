'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');

const source = readFileSync(join(__dirname, '..', 'sidelinien-plus.user.js'), 'utf8');
const location = new URL('https://sidelinien.dk/forums/');
const path = '/forums/showthread.php';
const settle = () => new Promise(resolve => setImmediate(resolve));

// Run the userscript's actual preview handlers with a synthetic frame, clock and fetch.
// The template stub models already parsed posts. Browser parsing and layout need UAT.
function preview(t, debug = false) {
    const clock = t.mock.timers;
    clock.enable({ apis: ['setTimeout', 'Date'] });
    class Element {
        children = [];
        style = {};
        dataset = {};
        events = {};
        classList = { contains: () => false };
        isConnected = true;
        offsetHeight = 160;
        offsetWidth = 440;
        append(child) { this.children.push(child); child.parentElement = this; }
        replaceChildren() { this.children = []; }
        contains(node) { return !!node && (node === this || this.children.some(child => child.contains(node))); }
        addEventListener(type, fn) { this.events[type] = fn; }
        getAttribute(name) { return this[name] ?? null; }
        setAttribute(name, value) { this[name] = value; }
        getBoundingClientRect() { return { left: 20, right: 80, top: 50, bottom: 70 }; }
        cloneNode() { return Object.assign(new Element(), { children: [...this.children] }); }
        matches(selector) { return this === frame && selector.endsWith('_frame'); }
        closest(selector) {
            if (selector.endsWith('a[href]')) return this.href && this.isConnected ? this : null;
            if (selector.includes('data-shoutid')) return this.row;
            if (selector.endsWith('_frame')) return frame;
            return null;
        }
        querySelector() { return null; }
    }
    const document = new Element(), chat = new Element(), frame = new Element();
    chat.append(frame);
    document.head = new Element();
    document.body = new Element();
    document.documentElement = { clientWidth: 900, clientHeight: 700 };
    document.querySelector = selector => selector.endsWith('_frame') ? frame : chat;
    chat.querySelectorAll = selector => selector.endsWith('a[href]') ? frame.children : [];
    document.createTextNode = textContent => Object.assign(new Element(), { textContent });
    document.createElement = tag => {
        const node = new Element();
        if (tag === 'template') node.content = {
            querySelector(selector) {
                const ids = node.innerHTML.split(',');
                const id = selector.startsWith('#posts ') ? ids[0] : selector.match(/^#post_message_(\d+)$/)?.[1];
                if (!ids.includes(id)) return null;
                return Object.assign(new Element(), {
                    parentElement: new Element(), childNodes: [{ nodeType: 3, nodeValue: id }]
                });
            }
        };
        return node;
    };
    let mutate;
    const requests = [], logs = [];
    const context = {
        URL, URLSearchParams, location, window: new Element(), document, Element,
        setTimeout, clearTimeout, AbortController, Date, TextDecoder,
        localStorage: { getItem: () => null },
        sessionStorage: { getItem: () => debug ? '1' : null },
        console: { debug: (...args) => logs.push(args) },
        MutationObserver: class { constructor(fn) { mutate = fn; } observe() {} },
        fetch: (url, options) => new Promise((resolve, reject) => {
            requests.push({ url, options, reject, reply(ids, final = url, ok = true) {
                resolve({ url: final, ok, status: ok ? 200 : 403, redirected: url !== final, headers: new Headers(), arrayBuffer: () => new TextEncoder().encode(ids).buffer });
            } });
        })
    };
    runInNewContext(source.replace('    start();', `
        initialisePostPreviews();
        globalThis.api = { classifyPostPreview, closePostPreview, settings };
    `), context);
    const panel = document.body.children[0];
    function link(id = '1', query = '?p=42') {
        const row = new Element();
        row.dataset.shoutid = id;
        return Object.assign(new Element(), { row, title: 'Tip', href: path + query });
    }
    function refresh(...links) {
        for (const old of frame.children) old.isConnected = false;
        frame.replaceChildren();
        for (const item of links) { item.isConnected = true; frame.append(item); }
        mutate();
    }
    function hover(target) {
        document.events.pointerover({ target, relatedTarget: null });
        clock.tick(500);
    }
    const first = link();
    refresh(first);
    return { ...context.api, logs, chat, link, first, panel, refresh, hover, requests, clock, frame,
        events: document.events, content: () => panel.children[1]?.children[0]?.textContent };
}

test('replacing a shout during hover, loading and reading keeps one request and the scrolled body', async t => {
    const p = preview(t);
    p.events.pointerover({ target: p.first });
    p.clock.tick(300);
    p.refresh(p.link());
    p.clock.tick(200);
    assert.equal(p.requests.length, 1);
    p.refresh(p.link('2'), p.link('1', '?t=7#post42'));
    assert.equal(p.requests[0].options.signal.aborted, false);
    p.requests[0].reply('41,42');
    await settle();
    assert.equal(p.content(), '42');
    const body = p.panel.children[1];
    body.scrollTop = 90;
    p.panel.events.pointerenter();
    for (const seconds of [3, 5, 10]) {
        const replacement = p.link();
        const other = p.link('2');
        const changed = p.link('1', '?p=99');
        p.refresh(other, changed, replacement);
        p.clock.tick(seconds * 1000);
        assert.equal(other.title, 'Tip');
        assert.equal(changed.title, 'Tip');
        assert.equal(replacement.title, '');
        assert.equal(p.panel.children[1], body);
        assert.equal(body.scrollTop, 90);
    }
    p.refresh();
    p.events.scroll({ target: body });
    assert.equal(p.panel.children[1], body);
    assert.equal(p.requests.length, 1);
    p.panel.events.pointerleave({ relatedTarget: null });
    p.clock.tick(250);
    assert.ok(p.panel.hidden);
});

test('observer alone must not dismiss a visible panel when the source ages out', async t => {
    const p = preview(t);
    p.hover(p.first);
    p.requests[0].reply('42');
    await settle();
    p.panel.events.pointerenter();
    p.refresh(p.link('2'));
    assert.equal(p.content(), '42');
    p.events.keydown({ key: 'Escape' });
    assert.ok(p.panel.hidden);
});

test('frame scroll preserves reading, outside scroll dismisses and restores title', t => {
    const p = preview(t);
    p.hover(p.first);
    p.panel.events.pointerenter();
    p.events.scroll({ target: p.frame });
    assert.equal(p.panel.hidden, false);
    p.events.scroll({ target: {} });
    assert.ok(p.panel.hidden);
    assert.equal(p.first.title, 'Tip');
});

test('switching, leaving and disabling invalidate late responses', async t => {
    const p = preview(t);
    const second = p.link('2', '?p=43');
    p.refresh(p.first, second);
    p.hover(p.first);
    p.hover(second);
    p.requests[1].reply('43');
    p.requests[0].reply('42');
    await settle();
    assert.equal(p.content(), '43');
    p.events.pointerout({ target: second, relatedTarget: null });
    p.clock.tick(250);
    assert.ok(p.panel.hidden);
    p.hover(p.first);
    p.settings.previewPosts = false;
    p.closePostPreview();
    p.requests[2].reply('42');
    await settle();
    assert.ok(p.panel.hidden);
});

test('canonical post and thread URLs retain only safe target parameters', t => {
    const { classifyPostPreview: classify } = preview(t);
    for (const query of ['?p=42', '?t=7&do=reply#post42', '?p=41#post42']) {
        const target = classify('http://www.sidelinien.dk' + path + query);
        assert.equal(target.request, location.origin + path + '?p=42');
        assert.equal(target.href, target.request + '#post42');
    }
    for (const query of ['?7-slug&page=2&extra=1', '?t=7&page=2']) {
        assert.equal(classify('/showthread.php' + query).href, location.origin + '/showthread.php?t=7&page=2');
    }
    for (const host of ['other.invalid', 'x@sidelinien.dk', 'sidelinien.dk:1234']) {
        assert.equal(classify('https://' + host + path + '?p=42'), null);
    }
});

test('reject missing post, HTTP failure and foreign final origin, then cache exact redirected post', async t => {
    const p = preview(t);
    for (const args of [['41'], ['42', undefined, false], ['42', 'https://other.invalid/']]) {
        p.hover(p.first);
        p.requests.at(-1).reply(...args);
        await settle();
        assert.equal(p.panel.children[1].textContent, 'Indlægget kunne ikke indlæses.');
        p.closePostPreview();
    }
    p.hover(p.first);
    p.requests[3].reply('40,42', location.origin + path + '?t=1&page=2');
    await settle();
    assert.equal(p.content(), '42');
    p.closePostPreview();
    p.hover(p.first);
    assert.equal(p.content(), '42');
    assert.equal(p.requests.length, 4);
    p.closePostPreview();
    p.clock.tick(120000);
    p.hover(p.first);
    assert.equal(p.requests.length, 5);
});

test('a different link under a stationary pointer only takes over after movement', async t => {
    const p = preview(t);
    p.hover(p.first);
    const next = p.link('2', '?p=43');
    p.refresh(next);
    p.hover(next);
    assert.equal(p.requests.length, 1);
    p.requests[0].reply('42');
    await settle();
    assert.equal(p.content(), '42');
    p.events.pointermove({ target: next });
    p.clock.tick(500);
    assert.equal(p.requests.length, 2);
    p.chat.events.wheel();
    assert.ok(p.panel.hidden);
    assert.equal(next.title, 'Tip');
});

test('returning to replacement cancels grace, leaving both dismisses after age-out', t => {
    const p = preview(t);
    p.hover(p.first);
    p.events.pointerout({ target: p.first, relatedTarget: p.frame });
    const replacement = p.link();
    p.refresh(replacement);
    p.events.pointermove({ target: replacement });
    p.clock.tick(300);
    assert.equal(p.panel.hidden, false);
    p.refresh();
    p.events.pointermove({ target: p.frame });
    p.clock.tick(250);
    assert.ok(p.panel.hidden);
});

test('a thread page uses the first returned post and keeps the original link intact', async t => {
    const p = preview(t);
    const link = p.link('7', '?7-slug&page=3&extra=1');
    p.refresh(link);
    p.hover(link);
    const request = p.requests[0];
    assert.equal(request.options.mode, 'same-origin');
    assert.equal(request.options.credentials, 'same-origin');
    assert.equal(request.url, location.origin + path + '?t=7&page=3');
    request.reply('93,94');
    await settle();
    assert.equal(p.content(), '93');
    assert.equal(link.href, path + '?7-slug&page=3&extra=1');
    assert.equal(p.panel.children.at(-1).children[0].href, request.url);
});

test('cache evicts the oldest of 21 successful targets', async t => {
    const p = preview(t);
    for (let id = 1; id <= 21; id++) {
        const link = p.link('1', '?p=' + id);
        p.refresh(link);
        p.hover(link);
        p.requests.at(-1).reply(String(id));
        await settle();
        assert.equal(p.content(), String(id));
        p.closePostPreview();
    }
    const oldest = p.link('1', '?p=1');
    p.refresh(oldest);
    p.hover(oldest);
    assert.equal(p.requests.length, 22);
});

test('preview diagnostics are silent by default', async t => {
    const p = preview(t);
    p.hover(p.first);
    p.requests[0].reply('41');
    await settle();
    assert.deepEqual(p.logs, []);
});

test('debug distinguishes missing targets and timeouts without URLs, content or exception details', async t => {
    const p = preview(t, true);
    p.hover(p.first);
    p.requests[0].reply('123456', location.origin + path + '?t=123456');
    await settle();
    p.closePostPreview();
    p.hover(p.first);
    p.clock.tick(10000);
    assert.ok(p.requests[1].options.signal.aborted);
    p.requests[1].reject(new Error('private'));
    await settle();
    assert.deepEqual(p.logs.map(args => args.slice(1)), [
        ['Preview response', 200, 'redirected', true],
        ['Preview target missing', 'page contains posts', true],
        ['Preview failed', 'extract'],
        ['Preview failed', 'timeout']
    ]);
});

test('a page with nearby posts cannot satisfy a missing target or poison their cache entries', async t => {
    const p = preview(t);
    for (const id of ['48', '49', '42']) {
        const link = p.link('1', '?p=' + id + '#post' + id);
        p.refresh(link);
        p.hover(link);
        const request = p.requests.at(-1);
        assert.equal(request.url, location.origin + path + '?p=' + id);
        request.reply('1,42,49', location.origin + path + '?t=7');
        await settle();
        if (id === '48') assert.equal(p.panel.children[1].textContent, 'Indlægget kunne ikke indlæses.');
        else assert.equal(p.content(), id);
        assert.equal(p.panel.children.at(-1).children[0].href, request.url + '#post' + id);
        p.closePostPreview();
    }
    assert.equal(p.requests.length, 3);
});
