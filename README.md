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

## Practice loop

Read the prompt, write your own solution, and run both versions on the same inputs. Then add at least one boundary case, such as an empty input, duplicates, a missing search target, or a 32-bit integer limit where relevant. Explain time and auxiliary-space complexity before moving on.

The checked-in examples are demonstrations, not a comprehensive automated test suite.
