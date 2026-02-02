# Node.js Coding Problems

This repo has 2 coding problems I did. Both use only Node.js, no external libraries as instructed.

## Problem 1: Finding Kth Largest Element

**File:** `problem-item-1.js`

### What it does
Finds the kth largest number in array. Example: if you have `[3, 2, 1, 5, 6, 4]` and want 2nd largest, it gives you `5`.

### How I built it
I googled "efficient way to find kth largest element" and found quickselect algorithm. Its like quicksort but faster cause you only sort one side.

References I used:
- https://www.geeksforgeeks.org/kth-smallest-largest-element-in-unsorted-array/
- https://stackoverflow.com/questions/164163/quicksort-choosing-the-pivot
- https://www.geeksforgeeks.org/quick-sort/

### Files
- `problem-item-1.js` - main code
- `my-helper/arrayHelpers.js` - helper functions for swap and partition

### How to run
node problem-item-1.js


You can also run tests:
node test.js

### Usage example
const { findKthLargest } = require('./problem-item-1');

const arr = [3, 2, 1, 5, 6, 4];
const k = 2;
console.log(findKthLargest(arr, k)); // outputs: 5


## Problem 2: LRU Cache with Expiration

**File:** `problem-item-2.js`

### What it does
TTL handling

### How I built it
I searched "how to implement LRU cache" on google and found you need:
- Hash map (for fast lookup)
- Doubly linked list (to track usage order)

References:
- https://leetcode.com/problems/lru-cache/solutions/
- https://www.geeksforgeeks.org/lru-cache-implementation/
- https://www.geeksforgeeks.org/doubly-linked-list/

The linked list keeps recent items at head and old items at tail. When you access item, moves to front. When cache full and you add new item, tail gets removed.

### Files
- `problem-item-2.js` - main LRUCache class
- `my-helper/cacheHelper.js` - linked list stuff

### How to run
node problem-item-2.js


my test includes:
- TTL expiration after 10 seconds (checks every 2 sec)

Run tests:
node test-cache.js

### Usage example
const { LRUCache } = require('./problem-item-2');

// Create cache with capacity of 3
const cache = new LRUCache(3);

// Add items (key, value)
cache.put(1, 'one');
cache.put(2, 'two');
cache.put(3, 'three');

console.log(cache.get(1)); // 'one'

// Add item with 5 second expiration
cache.put(4, 'four', 5000);

// Cache is full, so least recently used gets evicted
// In this case, key 2 (since we just accessed key 1)
console.log(cache.get(2)); // -1 (evicted)
```

**Sample output with 10sec:**
--- TTL Expiration test (10 seconds) ---
Key 2 will expire in 10 seconds...
Checking every 2 seconds:
After 2s: cache.get(2) = 2
After 4s: cache.get(2) = 2
After 6s: cache.get(2) = 2
After 8s: cache.get(2) = 2
After 10s: cache.get(2) = -1

✓ Key 2 has expired!
(base) monroe@monroes-MacBook-Pro monroe-test % node problem-item-1.js
2
2


---

## Setup

 Node.js, no install.

I tested on Node v16 but should work on most versions.

## Testing

Test files:
- `test.js` - 12 tests for problem 1
- `test-cache.js` - 11 tests for problem 2

Using Node's built-in `assert`, no external stuff.

## Notes

- Problem 1 handles duplicates, negative numbers, empty arrays etc
- Problem 2 handles capacity 0, negative TTL (gets ignored), string keys
- Tried to keep code readable and efficient
- Helper functions in `my-helper/` folder


Let me know if you have more questions: mnrcamello@gmail.com
