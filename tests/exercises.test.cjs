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

function loadExercise(relativePath) {
    const filename = path.join(__dirname, '..', relativePath);
    const output = [];
    const errors = [];
    const context = vm.createContext({
        console: {
            log(value) {
                if (output.length === 100) throw new Error('exercise exceeded log limit');
                output.push(value);
            },
            error(value) { errors.push(value); }
        }
    });
    vm.runInContext(readFileSync(filename, 'utf8'), context, { filename, timeout: 1000 });
    output.length = 0;
    errors.length = 0;
    return { output, errors, evaluate: (code, timeout = 1000) => vm.runInContext(code, context, { timeout }) };
}

test('the notebook stack prints exactly once per item, top first', () => {
    const { evaluate, output } = loadExercise('app/index.js');
    evaluate('(() => { const stack = new Stack(); stack.print(); stack.push("bottom"); stack.push("top"); stack.print(); stack.pop(); stack.print(); })()');
    assert.deepEqual(output, ['top', 'bottom', 'bottom']);
});

test('the standalone linked-list demo rejects an insertion past an empty list', () => {
    const { evaluate, errors } = loadExercise('linkedList/linkedList.js');
    assert.equal(evaluate('(() => { const empty = new LinkedList(); empty.insertAt(99, 1); return empty.head; })()'), null);
    assert.deepEqual(errors, ['Error: Index 1 is out of bounds.']);
    assert.equal(evaluate('(() => { const list = new LinkedList(); list.insertAt(7, 0); list.insertAt(8, 1); list.insertAt(99, 3); return list.head.data + "," + list.head.next.data; })()'), '7,8');
    assert.deepEqual(errors, ['Error: Index 1 is out of bounds.', 'Error: Index 3 is out of bounds.']);
});

test('the source-only linked-list example can add its first item with addLast', () => {
    const { evaluate } = loadExercise('problems/linkedlist.js');
    const values = evaluate('(() => { const list = new LinkedList(); list.addLast(7); list.addLast(8); return [list.head.data, list.head.next.data, list.head.next.next]; })()');
    assert.deepEqual(Array.from(values), [7, 8, null]);
});

test('the stack backed by queues returns the popped item', () => {
    const { evaluate } = loadExercise('problems/stack-queue.js');
    const popped = evaluate('(() => { const stack = new StackWithQueues(); stack.push("first"); stack.push("second"); return [stack.pop(), stack.pop(), stack.pop()]; })()');
    assert.deepEqual(Array.from(popped), ['second', 'first', undefined]);
});

test('the adapter sizes account for both backing stacks and queue state changes', () => {
    const { evaluate } = loadExercise('problems/stack-queue.js');
    const sizes = evaluate(`(() => {
        const stack = new StackWithQueues();
        const queue = new QueueWithStacks();
        const values = [stack.size(), queue.size()];
        stack.push(1); stack.push(2); queue.enqueue(1); queue.enqueue(2);
        values.push(stack.size(), queue.size());
        stack.pop(); values.push(stack.size());
        values.push(queue.dequeue()); queue.enqueue(3);
        values.push(queue.size(), queue.dequeue(), queue.dequeue(), queue.size());
        return values;
    })()`);
    assert.deepEqual(Array.from(sizes), [0, 0, 2, 2, 1, 1, 2, 2, 3, 0]);
});

test('quicksort sorts only the requested inclusive range in place', () => {
    const { evaluate } = loadExercise('sorting/quick-sort.js');
    const sorted = evaluate(`(() => {
        const values = [99, 3, -2, 3, 0, -99];
        quickSort(values, 1, 4);
        quickSort([], 0, -1);
        return values;
    })()`);
    assert.deepEqual(Array.from(sorted), [99, -2, 0, 3, 3, -99]);
});

test('quicksort completes on a sorted array with highly unbalanced partitions', () => {
    const { evaluate } = loadExercise('sorting/quick-sort.js');
    assert.equal(evaluate(`(() => {
        const values = Array.from({ length: 20_000 }, (_, index) => index);
        quickSort(values, 0, values.length - 1);
        return values.length === 20_000 && values.every((value, index) => value === index);
    })()`, 10000), true);
});

test('the two-stack queue prints both stacks in FIFO order without changing queue state', () => {
    const { evaluate, output } = loadExercise('problems/stack-queue.js');
    const state = evaluate(`(() => {
        const queue = new QueueWithStacks();
        queue.print();
        queue.enqueue(0);
        queue.enqueue(1);
        queue.enqueue(2);
        queue.dequeue(); // Transfer once, leaving two older items in outStack.
        queue.print();
        queue.enqueue(3);
        queue.enqueue(4);
        queue.print();
        return [queue.size(), queue.dequeue(), queue.dequeue(), queue.dequeue(), queue.dequeue(), queue.isEmpty()];
    })()`);
    assert.deepEqual(output.map(items => Array.from(items)), [[], [1, 2], [1, 2, 3, 4]]);
    assert.deepEqual(Array.from(state), [4, 1, 2, 3, 4, true]);
});

test('the standalone stack/queue exercise shows the remaining queue in dequeue order', () => {
    const script = path.join(__dirname, '..', 'problems', 'stack-queue.js');
    const result = spawnSync(process.execPath, [script], { encoding: 'utf8', timeout: 5000 });
    assert.ifError(result.error);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout.trimEnd().split(/\r?\n/).at(-1), "[ '2', '3' ]");
});
