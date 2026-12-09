# JavaScript Data Structures & Algorithms

A dependency-free practice notebook for working through common interview problems in JavaScript. Each example is runnable, and several problems include two implementations so you can compare the trade-offs.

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

## Repository map

- [`app/index.html`](app/index.html): browser entry point.
- [`app/index.js`](app/index.js): problem statements, implementations, and sample calls in one script.
- [`app/DSA.jpeg`](app/DSA.jpeg): supplementary visual reference.
- [`graph/graph.js`](graph/graph.js): undirected adjacency-list graph with breadth-first and depth-first traversals. Run `node graph/graph.js` to print both orders. BFS uses an indexed queue and tracks visited vertices by identity, taking O(V + E) time over the reachable component.

## Practice loop

Read the prompt, write your own solution, and run both versions on the same inputs. Then add at least one boundary case, such as an empty input, duplicates, a missing search target, or a 32-bit integer limit where relevant. Explain time and auxiliary-space complexity before moving on.

Run the selected regression checks with `node --test tests/exercises.test.cjs tests/graph.test.cjs`. They cover the learner entry point and boundary cases for sums, signed integer reversal, search, stack and queue order, array rotation, selected interview exercises, and graph traversal boundaries. Pushes to `main` and pull requests repeat these checks on GitHub. Other examples are demonstrations and are not covered by this suite.
