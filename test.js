const assert = require('assert');
const { findKthLargest } = require('./problem-item-1');

// test suite
function runTests() {
  let testsPassed = 0;
  let testsFailed = 0;

  console.log('Running tests for findKthLargest...\n');

  // basic test
  try {
    const result = findKthLargest([3, 2, 1, 5, 6, 4], 2);
    assert.strictEqual(result, 5);
    console.log('✓ Test 1 passed: Basic case with distinct elements');
    testsPassed++;
  } catch (error) {
    console.log('✗ Test 1 failed:', error.message);
    testsFailed++;
  }

  // duplicates should work
  try {
    const result = findKthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4);
    assert.strictEqual(result, 4);
    console.log('✓ Test 2 passed: Array with duplicate elements');
    testsPassed++;
  } catch (error) {
    console.log('✗ Test 2 failed:', error.message);
    testsFailed++;
  }

  // k=1 means largest
  try {
    const result = findKthLargest([7, 10, 4, 3, 20, 15], 1);
    assert.strictEqual(result, 20);
    console.log('✓ Test 3 passed: k=1 (largest element)');
    testsPassed++;
  } catch (error) {
    console.log('✗ Test 3 failed:', error.message);
    testsFailed++;
  }

  // k=n means smallest
  try {
    const result = findKthLargest([7, 10, 4, 3, 20, 15], 6);
    assert.strictEqual(result, 3);
    console.log('✓ Test 4 passed: k=n (smallest element)');
    testsPassed++;
  } catch (error) {
    console.log('✗ Test 4 failed:', error.message);
    testsFailed++;
  }

  // single element
  try {
    const result = findKthLargest([42], 1);
    assert.strictEqual(result, 42);
    console.log('✓ Test 5 passed: Single element array');
    testsPassed++;
  } catch (error) {
    console.log('✗ Test 5 failed:', error.message);
    testsFailed++;
  }

  // empty array edge case
  try {
    const result = findKthLargest([], 1);
    assert.strictEqual(result, null);
    console.log('✓ Test 6 passed: Empty array returns null');
    testsPassed++;
  } catch (error) {
    console.log('✗ Test 6 failed:', error.message);
    testsFailed++;
  }

  // k=0 is invalid
  try {
    const result = findKthLargest([1, 2, 3], 0);
    assert.strictEqual(result, null);
    console.log('✓ Test 7 passed: Invalid k=0 returns null');
    testsPassed++;
  } catch (error) {
    console.log('✗ Test 7 failed:', error.message);
    testsFailed++;
  }

  // k too large
  try {
    const result = findKthLargest([1, 2, 3], 5);
    assert.strictEqual(result, null);
    console.log('✓ Test 8 passed: Invalid k > length returns null');
    testsPassed++;
  } catch (error) {
    console.log('✗ Test 8 failed:', error.message);
    testsFailed++;
  }

  // negatives should work fine
  try {
    const result = findKthLargest([-1, -5, 3, 0, -2, 8], 3);
    assert.strictEqual(result, 0);
    console.log('✓ Test 9 passed: Array with negative numbers');
    testsPassed++;
  } catch (error) {
    console.log('✗ Test 9 failed:', error.message);
    testsFailed++;
  }

  // all same values
  try {
    const result = findKthLargest([5, 5, 5, 5, 5], 3);
    assert.strictEqual(result, 5);
    console.log('✓ Test 10 passed: All elements are the same');
    testsPassed++;
  } catch (error) {
    console.log('✗ Test 10 failed:', error.message);
    testsFailed++;
  }

  // performance check with large array
  try {
    const largeArray = Array.from({ length: 10000 }, (_, i) => Math.floor(Math.random() * 100000));
    const result = findKthLargest(largeArray, 5000);
    assert.strictEqual(typeof result, 'number');
    console.log('✓ Test 11 passed: Large array performance test');
    testsPassed++;
  } catch (error) {
    console.log('✗ Test 11 failed:', error.message);
    testsFailed++;
  }

  // two elements
  try {
    const result = findKthLargest([1, 2], 1);
    assert.strictEqual(result, 2);
    console.log('✓ Test 12 passed: Two elements array');
    testsPassed++;
  } catch (error) {
    console.log('✗ Test 12 failed:', error.message);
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

runTests();
