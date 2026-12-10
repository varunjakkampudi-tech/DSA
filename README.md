# JavaScript Data Structures & Algorithms

A dependency-free practice notebook for working through common interview problems in JavaScript. Most files print sample results when run directly; a few are source-only practice exercises. Several problems show two implementations so you can compare the trade-offs. This repository is a notebook, not the interactive DSA Patterns Playground.

## Quick start

Open [`app/index.html`](app/index.html) in a browser and open the developer console. The page loads the exercise script and writes the sample results to the console, not to the page itself.

Or, from the repository root, run the same examples with Node.js:

```sh
node app/index.js
```

No package installation is required. The first two lines are both `9`, from the reduce-based and loop-based summation examples. To check syntax without running the examples, use `node --check app/index.js`.

## Learning path

| Start with | Examples in the script | What to compare |
| --- | --- | --- |
| Iteration and parsing | Variadic sum, second-largest digit, numeric palindrome, reverse integer | One pass versus intermediate data; duplicates and overflow |
| Searching and collections | Linear search, iterative and recursive binary search, stack, queue | Sorted-input preconditions; LIFO versus FIFO; recursion overhead |
| Interview patterns | Frequency counts, first non-repeating element, array rotation, two sum, valid parentheses, maximum profit, anagrams | When to use a map, a stack, or a rolling best value |

## Topic catalog

| Topic | Sources | What to observe |
| --- | --- | --- |
| Core exercises | [Browser entry](app/index.html), [exercise script](app/index.js), [visual reference](app/DSA.jpeg) | The browser page only opens the console exercise script. Start here for the examples in the learning path. |
| Stack and queue | [Stack](stack/stack.js), [queue](queue/queue.js), [stack/queue practice](problems/stack-queue.js) | Compare LIFO and FIFO; trace which end each operation changes. |
| Linked lists | [Insertion demo](linkedList/linkedList.js), [source-only practice](problems/linkedlist.js) | The demo prints list changes and intentional out-of-bounds messages. The source-only file defines a class but has no sample call or output. |
| Sorting | [Insertion sort](sorting/insertion-sort.js), [quick sort](sorting/quick-sort.js) | Both sort in place. Quicksort recurses only on the smaller partition, bounding the call stack to O(log n); its last-element pivot can still do O(n²) work on sorted or equal inputs. |
| Graph traversal | [Adjacency-list graph](graph/graph.js) | Run from Node to print the graph and its BFS/DFS orders. BFS uses an indexed queue and tracks visited vertices by identity, taking O(V + E) time over the reachable component. |
| Tree views | [Left view](problems/left-view.js), [right view](problems/right-view.js) | Both visit one level at a time. The right-view file's comments and function name say “left,” but it selects the last node per level. |
| Merge and extrema | [Array-based list merge](problems/merge1.js), [recursive list merge](problems/merge-linkedlist.js), [min/max](problems/min-max.js) | Compare extra array storage with recursive call frames. The min/max demo uses a nonempty array; define your empty-input behavior before extending it. |

## Practice loop

```mermaid
flowchart LR
    A["Open a topic source"] --> B["Trace sample input by hand"]
    B --> C["Write your solution before reading the example"]
    C --> D["Run both on the same input"]
    D --> E["Add a boundary case"]
    E --> F["Explain time and auxiliary space"]
```

Try this with the linked tree exercises. Both use the same sample tree: root 1,
children 2 and 3, and grandchildren 4 and 5 under node 2. Predict the first and
last node of each level, then check the actual output:

```text
$ node problems/left-view.js
1 2 4
$ node problems/right-view.js
1 3 5
```

Next, try an empty tree, a single node, and a tree with only one child per
level. Keep experiments in a local copy if you want the original examples intact.

Run the selected regression checks with `node --test tests/exercises.test.cjs tests/graph.test.cjs`. They cover the learner entry point and boundary cases for sums, signed integer reversal, search, stack and queue order, array rotation, selected interview exercises, and graph traversal boundaries. Pushes to `main` and pull requests repeat these checks on GitHub. Other examples are demonstrations and are not covered by this suite.
