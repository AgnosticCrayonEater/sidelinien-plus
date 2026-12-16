'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');
const { buildDev, checkStable } = require('../scripts/build-dev');

const source = readFileSync(join(__dirname, '..', 'sidelinien-plus.user.js'), 'utf8');
const base = checkStable(source);
const dev = buildDev(source, 1);
const url = 'https://raw.githubusercontent.com/AgnosticCrayonEater/sidelinien-plus/dev-dist/sidelinien-plus-dev.user.js';

test('DEV is deterministic and has a separate identity and update channel', () => {
    assert.equal(buildDev(source, '1'), dev);
    assert.match(dev, /^\/\/ @name +Sidelinien\+ DEV$/m);
    assert.match(dev, /^\/\/ @namespace +https:\/\/sidelinien\.dk\/dev\/$/m);
    assert.equal(dev.match(/@updateURL +(\S+)/)[1], url);
    assert.equal(dev.match(/@downloadURL +(\S+)/)[1], url);
    assert.doesNotMatch(dev, /releases\/latest|skakt-enhanced[.-](?:settings|popout)|sidelinien-plus\.(?:debug|matches)/);
    const permissions = text => text.match(/^\/\/ @(?:match|grant|connect|run-at) .+$/gm);
    assert.deepEqual(permissions(dev), permissions(source));
    assert.equal(dev.slice(dev.indexOf('MIT License')), source.slice(source.indexOf('MIT License')));
    assert.match(dev, /id="se-settings-title">Sidelinien\+ DEV</);
    assert.match(dev, /Skakten – Sidelinien\+ DEV/);
});

test('reject DEV as stable input, mixed channels, missing substitutions and invalid revisions', () => {
    assert.throws(() => checkStable(dev));
    assert.throws(() => checkStable(source.replace(/@updateURL +\S+/, '@updateURL ' + url)));
    assert.throws(() => checkStable(source.replace('skakt-enhanced.settings', 'skakt-enhanced-dev.settings')));
    assert.throws(() => buildDev(source.replace('skakt-enhanced.settings', 'other'), 1));
    for (const bad of [0, -1, '01', '2.5', 'dev.1', '1\n', '9007199254740992']) {
        assert.throws(() => buildDev(source, bad));
    }
});

// Check the generated numeric suffixes, not an emulation of the extension.
test('metadata and runtime use the same increasing DEV revisions across digit boundaries', () => {
    for (const n of [1, 2, 9, 10]) {
        const script = buildDev(source, n);
        assert.equal(script.match(/@version +(\S+)/)[1], base + '-dev.' + n);
        assert.ok(script.includes(`name: 'Sidelinien+ DEV',\n        version: '${base}-dev.${n}'`));
    }
});

function load(script, storage) {
    const context = {
        URLSearchParams, location: { search: '' }, window: { addEventListener() {} },
        localStorage: storage, sessionStorage: storage
    };
    runInNewContext(script.replace('    start();', `
        onSettingsChanged = () => {};
        globalThis.api = { settings, saveSettings, writePopoutLease, releasePopoutLease,
            readPopoutLease, readMatchCache, POPOUT_FOCUS, debugEnabled };
    `), context);
    return context.api;
}

test('saving, reloading and releasing the DEV popout leave stable storage untouched', () => {
    const stable = new Map([
        ['skakt-enhanced.settings', '{"previewPosts":false}'],
        ['skakt-enhanced.popout.lease', '{"id":"stable","expires":9999999999999}'],
        ['skakt-enhanced.popout.focus', 'stable'],
        ['sidelinien-plus.debug', '1'],
        ['sidelinien-plus.matches.v1', 'stable']
    ]);
    const data = new Map(stable);
    const accesses = new Set();
    const storage = {
        getItem(key) { accesses.add(key); return data.get(key) ?? null; },
        setItem(key, value) { accesses.add(key); data.set(key, value); },
        removeItem(key) { accesses.add(key); data.delete(key); }
    };
    const api = load(dev, storage);
    assert.equal(api.settings.previewPosts, true);
    assert.equal(api.debugEnabled, false);
    assert.equal(api.readPopoutLease(), null);
    assert.equal(api.POPOUT_FOCUS, 'skakt-enhanced-dev.popout.focus');
    api.readMatchCache();
    api.writePopoutLease('dev');
    assert.equal(api.readPopoutLease().id, 'dev');
    api.releasePopoutLease('dev');
    api.saveSettings({ ...api.settings, refreshInterval: '3' });
    assert.equal(load(dev, storage).settings.refreshInterval, '3');
    assert.ok(accesses.has('sidelinien-plus-dev.matches.v1'));
    for (const [key, value] of stable) {
        assert.equal(accesses.has(key), false);
        assert.equal(data.get(key), value);
    }
    assert.equal(load(source, storage).settings.refreshInterval, 'native');
});

test('DEV skips startup if a previous instance has installed its settings styles', () => {
    const warnings = [];
    runInNewContext(dev, {
        URLSearchParams, location: { search: '' }, window: { addEventListener() {} },
        localStorage: { getItem: () => null },
        document: { getElementById: id => id === 'se-settings-css' },
        console: { warn: msg => warnings.push(msg) }
    });
    assert.equal(warnings.length, 1);
    assert.match(warnings[0], /DEV/);
});

test('DEV revision 2 loads revision 1 preferences in the same profile without changing stable settings', () => {
    const stableKey = 'skakt-enhanced.settings';
    const devKey = 'skakt-enhanced-dev.settings';
    const stableSettings = '{"previewPosts":true,"inputPosition":"top"}';
    const data = new Map([[stableKey, stableSettings]]);
    const storage = {
        getItem: key => data.get(key) ?? null,
        setItem(key, value) {
            assert.equal(key, devKey);
            data.set(key, value);
        }
    };
    const first = load(dev, storage);
    first.saveSettings({ ...first.settings, previewPosts: false, inputPosition: 'bottom' });
    const saved = data.get(devKey);
    const next = buildDev(source, 2);
    assert.equal(next, dev.replaceAll(base + '-dev.1', base + '-dev.2'));
    const second = load(next, storage);
    assert.equal(second.settings.previewPosts, false);
    assert.equal(second.settings.inputPosition, 'bottom');
    assert.equal(data.get(devKey), saved);
    second.saveSettings({ ...second.settings, previewPosts: true });
    assert.equal(load(next, storage).settings.inputPosition, 'bottom');
    assert.equal(data.get(stableKey), stableSettings);
});
