'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');

const source = readFileSync(join(__dirname, '..', 'sidelinien-plus.user.js'), 'utf8');

// Replace startup only in memory. Exercise the real parser, batch and unread logic
// without running the forum adapters or needing a browser.
function chat() {
    const rows = [];
    const received = [];
    const frame = { querySelectorAll: () => rows };
    const context = {
        URLSearchParams, location: { search: '' },
        window: { addEventListener() {} },
        document: { hidden: true, querySelector: () => frame },
        localStorage: { getItem: () => null },
        receive: message => received.push(message.id)
    };
    runInNewContext(source.replace('    start();', `
        onNewMessage = receive;
        applyHighlights = updateUnreadIndicators = renderUnreadSeparator = () => {};
        globalThis.chat = { processMessages, state, unread };
    `), context);
    const { processMessages, state, unread } = context.chat;
    function batch(...ids) {
        rows.length = 0;
        for (const id of ids) {
            rows.push({
                dataset: { shoutid: String(id) },
                querySelector: () => ({ dataset: {}, textContent: 'Synthetic author', value: 'Example' }),
                querySelectorAll: () => [{ textContent: '[12:34]' }, { textContent: 'Example' }],
                closest: () => null
            });
        }
        processMessages();
    }
    return { batch, received, state, unread };
}

test('empty frame and duplicate initial history produce no notifications', () => {
    const { batch, received, unread, state } = chat();
    batch();
    batch(9, 9, 5);
    assert.deepEqual(received, []);
    assert.equal(unread.count, 0);
    assert.equal(state.highestShoutId, 9);
});

test('each new numeric ID counts once in ascending order despite gaps and duplicates', () => {
    const { batch, received, unread } = chat();
    batch(9);
    batch(18, 12, 18, 9, 14, '012', 14);
    assert.deepEqual(received, ['012', '14', '18']);
    assert.equal(unread.count, 3);
    assert.equal(unread.separatorCount, 3);
    assert.equal(unread.boundary, 12);
});

test('rerenders refresh references without recounting or lowering the watermark', () => {
    const { batch, received, state, unread } = chat();
    batch(10);
    batch(11, 11);
    const row = state.messages.get('11').element;
    batch(11, 10);
    assert.notEqual(state.messages.get('11').element, row);
    batch(8);
    batch(12, 11, 12);
    assert.deepEqual(received, ['11', '12']);
    assert.equal(unread.count, 2);
});

test('invalid and unsafe IDs cannot trigger events or mask later messages', () => {
    const { batch, received } = chat();
    batch(1);
    batch('invalid', '2.5', '9007199254740992');
    batch(2);
    assert.deepEqual(received, ['2']);
});
