const assert = require('assert');
const { LRUCache } = require('./problem-item-2');

// test suite for LRU cache
function runTests() {
  let testsPassed = 0;
  let testsFailed = 0;

  console.log('Running tests for LRUCache...\n');

  // basic get/put
  try {
    const cache = new LRUCache(2);
    cache.put(1, 1);
    cache.put(2, 2);
    assert.strictEqual(cache.get(1), 1);
    assert.strictEqual(cache.get(2), 2);
    console.log('✓ Test 1 passed: Basic get and put operations');
    testsPassed++;
  } catch (error) {
    console.log('✗ Test 1 failed:', error.message);
    testsFailed++;
  }

  // LRU eviction test
  try {
    const cache = new LRUCache(2);
    cache.put(1, 1);
    cache.put(2, 2);
    cache.put(3, 3); // evicts key 1
    assert.strictEqual(cache.get(1), -1);
    assert.strictEqual(cache.get(2), 2);
    assert.strictEqual(cache.get(3), 3);
    console.log('✓ Test 2 passed: LRU eviction works correctly');
    testsPassed++;
  } catch (error) {
    console.log('✗ Test 2 failed:', error.message);
    testsFailed++;
  }

  // update existing key
  try {
    const cache = new LRUCache(2);
    cache.put(1, 1);
    cache.put(1, 10); // update
    assert.strictEqual(cache.get(1), 10);
    console.log('✓ Test 3 passed: Update existing key');
    testsPassed++;
  } catch (error) {
    console.log('✗ Test 3 failed:', error.message);
    testsFailed++;
  }

  // recency update on get
  try {
    const cache = new LRUCache(2);
    cache.put(1, 1);
    cache.put(2, 2);
    cache.get(1); // makes 1 recently used
    cache.put(3, 3); // should evict 2, not 1
    assert.strictEqual(cache.get(1), 1);
    assert.strictEqual(cache.get(2), -1);
    console.log('✓ Test 4 passed: Get updates recency');
    testsPassed++;
  } catch (error) {
    console.log('✗ Test 4 failed:', error.message);
    testsFailed++;
  }

  // expiration test
  try {
    const cache = new LRUCache(2);
    cache.put(1, 1, 100); // expires in 100ms
    assert.strictEqual(cache.get(1), 1);
    
    // wait for expiration
    setTimeout(() => {
      assert.strictEqual(cache.get(1), -1);
      console.log('✓ Test 5 passed: TTL expiration works');
      testsPassed++;
      continueTests();
    }, 150);
    return; // pause here
  } catch (error) {
    console.log('✗ Test 5 failed:', error.message);
    testsFailed++;
  }

  function continueTests() {
    // capacity 0 edge case
    try {
      const cache = new LRUCache(0);
      cache.put(1, 1);
      assert.strictEqual(cache.get(1), -1);
      console.log('✓ Test 6 passed: Capacity 0 edge case');
      testsPassed++;
    } catch (error) {
      console.log('✗ Test 6 failed:', error.message);
      testsFailed++;
    }

    // negative capacity should throw
    try {
      const cache = new LRUCache(-1);
      console.log('✗ Test 7 failed: Should throw for negative capacity');
      testsFailed++;
    } catch (error) {
      console.log('✓ Test 7 passed: Throws error for negative capacity');
      testsPassed++;
    }

    // single capacity
    try {
      const cache = new LRUCache(1);
      cache.put(1, 1);
      cache.put(2, 2);
      assert.strictEqual(cache.get(1), -1);
      assert.strictEqual(cache.get(2), 2);
      console.log('✓ Test 8 passed: Single capacity works');
      testsPassed++;
    } catch (error) {
      console.log('✗ Test 8 failed:', error.message);
      testsFailed++;
    }

    // string keys
    try {
      const cache = new LRUCache(2);
      cache.put('a', 1);
      cache.put('b', 2);
      assert.strictEqual(cache.get('a'), 1);
      assert.strictEqual(cache.get('b'), 2);
      console.log('✓ Test 9 passed: String keys work');
      testsPassed++;
    } catch (error) {
      console.log('✗ Test 9 failed:', error.message);
      testsFailed++;
    }

    // negative ttl should be ignored
    try {
      const cache = new LRUCache(2);
      cache.put(1, 1, -100);
      assert.strictEqual(cache.get(1), 1);
      console.log('✓ Test 10 passed: Negative TTL ignored');
      testsPassed++;
    } catch (error) {
      console.log('✗ Test 10 failed:', error.message);
      testsFailed++;
    }

    // update with new ttl
    try {
      const cache = new LRUCache(2);
      cache.put(1, 1);
      cache.put(1, 10, 100); // update with ttl
      assert.strictEqual(cache.get(1), 10);
      console.log('✓ Test 11 passed: Update with TTL');
      testsPassed++;
    } catch (error) {
      console.log('✗ Test 11 failed:', error.message);
      testsFailed++;
    }

    // Summary
    console.log('\n' + '='.repeat(50));
    console.log(`Tests passed: ${testsPassed}`);
    console.log(`Tests failed: ${testsFailed}`);
    console.log('='.repeat(50));

    if (testsFailed === 0) {
      console.log('\n✓ All tests passed successfully!');
    } else {
      console.log('\n✗ Some tests failed. Please review the implementation.');
      process.exit(1);
    }
  }
}

runTests();
