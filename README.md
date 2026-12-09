# Data Structures and Algorithms: A Practical Guide

This guide helps you choose a data structure or algorithm pattern based on the shape of the data and the operations you need. The best choice is usually the one that makes the important operation efficient while staying simple enough to reason about.

## How to choose

Before choosing a technique, ask:

1. **What operations matter most?** Lookup, insertion, deletion, ordering, range queries, or traversal?
2. **Is the input ordered or does it have a useful property?** Sorted data, a bounded value range, repeated states, or a monotonic condition can enable faster approaches.
3. **Is the task about a contiguous range, relationships, or choices?** These often point to sliding windows, graphs, or dynamic programming respectively.
4. **What are the constraints?** Estimate time and memory needs from the input size; a straightforward quadratic solution may be fine for small inputs but too slow for large ones.

## Data structures

| Structure | Choose it when | Benefits and trade-offs |
| --- | --- | --- |
| **Array** | You need indexed access, compact storage, or frequent scans. | Direct access by index is O(1), and iteration is cache-friendly. Inserting or removing in the middle usually costs O(n). |
| **Hash map / hash set** | You need fast membership tests, counts, or key-to-value lookup. | Lookup and updates are O(1) on average, often avoiding repeated scans. They use extra memory, do not provide sorted order, and worst-case operations can be slower. |
| **Linked list** | You need to insert or remove nodes frequently when you already have the relevant node or position. | Local insertion or deletion can be O(1); unlike arrays, elements do not need to shift. Finding an element by index is O(n), and each node adds pointer overhead. |
| **Stack** | The most recently added item should be handled first (LIFO), or you need to track nested or pending work. | Simple push/pop operations are O(1). Useful for parsing, DFS, undo history, and monotonic-stack patterns; it does not support efficient access to arbitrary items. |
| **Queue / deque** | Items should be handled in arrival order (FIFO), or items must be added and removed at either end. | End operations are typically O(1). Queues suit BFS and task scheduling; deques also suit sliding-window processing. |
| **Heap / priority queue** | You repeatedly need the smallest or largest item without fully sorting everything. | Peek is O(1), and insertion/removal is O(log n). More efficient than sorting after every update, but only the top item is guaranteed to be in order. |
| **Tree / binary search tree** | Data is hierarchical, or you need ordered lookup and traversal. | Trees represent parent-child relationships. A balanced search tree supports lookup, insertion, and deletion in O(log n); an unbalanced tree can degrade to O(n). |
| **Trie (prefix tree)** | You need to store words or keys and query prefixes. | Prefix lookup depends on the key length rather than the number of stored keys. It can use substantially more memory than a hash set. |
| **Graph** | Items have arbitrary relationships, such as connections, dependencies, or routes. | Models directed/undirected and weighted/unweighted relationships. BFS, DFS, and shortest-path algorithms answer different questions; graph storage and traversal require extra memory. |

## Algorithm patterns

| Pattern | Choose it when | Why it can be better; watch for |
| --- | --- | --- |
| **Sorting** | You need ordered output, need to compare neighboring values, or want to simplify later processing. | Often turns repeated searches or pair comparisons into a single sort plus a scan. Typical comparison sorting takes O(n log n), and sorting may change the original order. |
| **Binary search** | The search space is sorted, or a yes/no condition changes monotonically as a candidate value increases. | Reduces a linear search to O(log n) checks. The ordering or monotonicity must be proven; it is not limited to searching arrays. |
| **Two pointers** | You can move through a sequence from one or both ends, often after sorting or when the sequence has useful order. | Can reduce nested-loop work to a linear scan. Pointer movement must safely rule out skipped answers; sorting first may cost O(n log n). |
| **Sliding window** | You need an answer over a contiguous subarray or substring, and the window can be expanded or contracted while maintaining useful state. | Reuses work between overlapping ranges instead of recomputing each range. A simple shrinking rule often relies on non-negative values or another monotonic property. |
| **Prefix sums / running counts** | You need repeated range totals or counts over a sequence. | Precomputation makes many range-sum queries O(1); a hash map of prefix values can count matching ranges. Updates to the original data may require rebuilding or a different structure. |
| **Recursion** | A problem naturally breaks into smaller instances of the same kind, or its structure is hierarchical. | Makes divide-and-conquer and tree traversal clear. Deep recursion can use substantial call-stack space; iterative traversal may be safer for deep inputs. |
| **Backtracking** | You must enumerate or find valid combinations, arrangements, paths, or assignments. | Builds candidates incrementally and abandons a branch as soon as it cannot succeed. Worst-case time is often exponential, so pruning and constraint ordering matter. |
| **Greedy** | A locally best choice can be shown to lead to a globally optimal solution. | Often gives a simple, efficient one-pass or sorting-based solution with little memory. It is not safe without a correctness argument; many choice problems need DP or search instead. |
| **Dynamic programming (DP)** | The problem has overlapping subproblems and optimal substructure: smaller answers can be reused to build larger ones. | Avoids recomputing states, often reducing exponential recursion to polynomial time. Identify the state, transitions, and base cases; memory can sometimes be reduced when only recent states are needed. |
| **Bit manipulation** | Values represent flags or sets of small integer IDs, or the task explicitly involves binary representation. | Bitwise operations can test, combine, or toggle flags efficiently. The code can be less readable and is sensitive to integer width and signedness. |
| **Monotonic stack / queue** | You need next-greater/smaller relationships or an extremum for each moving window. | Resolves many range or neighbor queries in linear total time by discarding items that can no longer matter. Choose increasing or decreasing order to match the required relation. |

## Quick comparison

- **Need fast membership or counts?** Try a hash set or map; use a sorted structure or array when ordering or predictable iteration matters more.
- **Need the next minimum or maximum repeatedly?** Use a heap; sort once if the data is static and you need all items in order.
- **Need to process by arrival order?** Use a queue. For most-recent-first behavior, use a stack.
- **Need to search ordered values?** Use binary search. If the task involves a contiguous range, check whether a sliding window or prefix sums fit better.
- **Need to explore all valid choices?** Use backtracking. If many paths revisit the same state, memoize it or formulate a DP.
- **Thinking of using greedy?** First establish why making the locally best choice cannot block a better overall answer.

## Complexity reminders

- **O(1):** constant work, such as array indexing or a typical hash lookup.
- **O(log n):** repeatedly halves a search space, such as binary search.
- **O(n):** scans the input a constant number of times.
- **O(n log n):** common for comparison sorting.
- **O(n²):** compares many pairs; often too slow as input grows.
- **Space complexity** counts additional memory, including maps, tables, recursion stacks, and copied data.

Complexity is a guide, not the only consideration. Prefer a correct, clear approach first, then improve it when input constraints or measurements require it.
