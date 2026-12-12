import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rollDice, isHigherBid, countMatching, resolveChallenge } from './liars-dice.js';

test('rollDice uses the injected random function', () => {
    const values = [0, 0.16, 0.33, 0.5, 0.66, 0.83];
    let i = 0;
    const random = () => values[i++];

    assert.deepEqual(rollDice(6, random), [1, 1, 2, 4, 4, 5]);
});

test('isHigherBid: first bid has no previous bid', () => {
    assert.equal(isHigherBid({ quantity: 2, face: 3 }, null), true);
    assert.equal(isHigherBid({ quantity: 1, face: 1 }, undefined), true);
});

test('isHigherBid: same quantity, higher face wins', () => {
    const previous = { quantity: 3, face: 4 };
    assert.equal(isHigherBid({ quantity: 3, face: 5 }, previous), true);
    assert.equal(isHigherBid({ quantity: 3, face: 4 }, previous), false);
    assert.equal(isHigherBid({ quantity: 3, face: 3 }, previous), false);
});

test('isHigherBid: more dice is higher even with a lower face', () => {
    const previous = { quantity: 3, face: 5 };
    assert.equal(isHigherBid({ quantity: 4, face: 2 }, previous), true);
    assert.equal(isHigherBid({ quantity: 2, face: 6 }, previous), false);
});

test('countMatching: 1 is wild for faces 2–6', () => {
    const allDice = [1, 1, 5, 5, 3];
    assert.equal(countMatching(allDice, 5), 4);
    assert.equal(countMatching(allDice, 3), 3);
});

test('countMatching: bidding on 1s only counts actual 1s', () => {
    const allDice = [1, 1, 5, 5, 3];
    assert.equal(countMatching(allDice, 1), 2);
});

test('resolveChallenge: bid holds when matches equal the quantity', () => {
    const allDice = [2, 2, 1, 4];
    const result = resolveChallenge({ quantity: 3, face: 2 }, allDice);
    assert.equal(result.matches, 3);
    assert.equal(result.bidHolds, true);
});

test('resolveChallenge: bid fails when matches are short', () => {
    const allDice = [2, 2, 1, 4];
    const result = resolveChallenge({ quantity: 4, face: 2 }, allDice);
    assert.equal(result.matches, 3);
    assert.equal(result.bidHolds, false);
});
