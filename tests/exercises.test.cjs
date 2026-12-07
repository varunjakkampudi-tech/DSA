const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const entryPath = path.join(__dirname, '..', 'app', 'index.js');
const source = readFileSync(entryPath, 'utf8');
const exercises = vm.createContext({ console: { log() {} } });
vm.runInContext(source, exercises, { filename: entryPath, timeout: 1000 });
const run = (expression) => vm.runInContext(expression, exercises, { timeout: 1000 });
// Copy VM arrays into this realm so strict assertions compare like prototypes.
const array = (expression) => Array.from(run(expression));

test('the Node learner entry point demonstrates both sum methods', () => {
    const result = spawnSync(process.execPath, [entryPath], { encoding: 'utf8', timeout: 5000 });
    assert.ifError(result.error);
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(result.stdout.split(/\r?\n/).slice(0, 2), ['9', '9']);
});

test('numeric exercises handle empty sums and signed 32-bit overflow', () => {
    assert.equal(run('new Sum().solution1()'), 0);
    assert.equal(run('new Sum().solution2()'), 0);
    assert.equal(run('new ReverseInteger(-120).reverse()'), -21);
    assert.equal(run('new ReverseInteger(1534236469).reverse()'), 0);
});

test('binary search rejects unsorted input and reports an absent target', () => {
    assert.match(run('new Search([3, 1, 2], 2).iterativeBinarySearch()'), /sorted array/);
    assert.match(run('new Search([1, 2, 3], 4).recursiveBinarySearch()'), /not found/);
    assert.match(run('new Search([1, 2, 3], 2).iterativeBinarySearch()'), /position 1/);
});

test('stack and queue preserve last-in-first-out and first-in-first-out order', () => {
    assert.deepEqual(array('(() => { const stack = new Stack(); stack.push(1); stack.push(2); return [stack.pop(), stack.pop(), stack.isEmpty()]; })()'), [2, 1, true]);
    assert.deepEqual(array('(() => { const queue = new Queue(); queue.enqueue(1); queue.enqueue(2); return [queue.dequeue(), queue.dequeue(), queue.isEmpty()]; })()'), [1, 2, true]);
});

test('rotation wraps full turns without sparse entries or input mutation', () => {
    assert.deepEqual(array('rotateArray([1, 2, 3], "left", 4)'), [2, 3, 1]);
    assert.deepEqual(array('rotateArray([1, 2, 3], "right", 9)'), [1, 2, 3]);
    assert.deepEqual(array('rotateArray([], "right", 5)'), []);
    assert.deepEqual(array('(() => { const input = [1, 2, 3]; rotateArray(input, "right", 1); return input; })()'), [1, 2, 3]);
});

test('interview exercises cover duplicates, mismatches, and no profitable trade', () => {
    assert.deepEqual(array('twoSum([3, 3], 6)'), [0, 1]);
    assert.equal(run('validParentheses("([)]")'), 'invalid');
    assert.equal(run('maxProfit([5, 4, 3])'), 0);
});
