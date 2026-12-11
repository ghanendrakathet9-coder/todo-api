const test = require('node:test');
const assert = require('node:assert/strict');

const {
    isValidDate,
    isValidState,
    isValidTitle
} = require('../../utils/validators');


test('should accept a valid date', () => {
    assert.equal(isValidDate('2026-12-11'), true);
});

test('should reject an invalid date format', () => {
    assert.equal(isValidDate('11-12-2026'), false);
});

test('should reject an impossible date', () => {
    assert.equal(isValidDate('2026-02-30'), false);
});

test('should accept valid Todo states', () => {
    assert.equal(isValidState('todo'), true);
    assert.equal(isValidState('doing'), true);
    assert.equal(isValidState('done'), true);
});

test('should reject an invalid Todo state', () => {
    assert.equal(isValidState('pending'), false);
});

test('should accept a non-empty title', () => {
    assert.equal(isValidTitle('Learn JavaScript'), true);
});

test('should reject an empty title', () => {
    assert.equal(isValidTitle(''), false);
});

test('should reject a title containing only spaces', () => {
    assert.equal(isValidTitle('   '), false);
});


