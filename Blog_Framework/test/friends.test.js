'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { friendCards } = require('../scripts/lib/friends');
test('friend content is escaped, host derived and default avatar supplied', () => {
    const html = friendCards([{name:'<Friend>',url:'https://example.org/',description:'A & B'}]);
    assert.match(html,/&lt;Friend&gt;/);
    assert.match(html,/A &amp; B/);
    assert.match(html,/avatar.svg/);
    assert.match(html,/example.org/);
    assert.equal(friendCards([]),'');
});
test('reject unsafe links and avatar paths', () => {
    assert.throws(()=>friendCards([{name:'Friend',url:'javascript:alert(1)'}]),/invalid URL/);
    assert.throws(()=>friendCards([{name:'Friend',url:'https://example.org',avatar:'../private.png'}]),/avatar must/);
});
