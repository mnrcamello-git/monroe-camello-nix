const { findElement } = require('./my-helper/arrayHelpers');

// tried using sort to test and compare
// const findKthLargest = (nums, k) => {
//   const sorted = [...nums].sort((a,b) => b-a);
//   return sorted[k-1];
// }

/**
 * Find kth largest in array - returns null for bad inputs
 * solution copied from: https://leetcode.com/problems/kth-largest-element-in-an-array/solutions/
 * @param {number[]} nums - array of integers
 * @param {number} k - position (1 = largest)
 * @returns {number|null} kth largest or null if invalid
 */
const findKthLargest = (nums, k) => {
  // basic checks
  if(!Array.isArray(nums) || nums.length === 0){
    return null;
  }
  
  if(k < 1 || k > nums.length){
    return null;
  }
  
  // make sure all elements are valid numbers
  // TODO: maybe add check for integer vs float later?
  if (!nums.every(num => typeof num === 'number' && !isNaN(num))) {
    return null;
  }
  
  // use spread so i can preserve original array
  const arrCopy = [...nums];
  
  return findElement(arrCopy, 0, arrCopy.length - 1, k - 1);
};

console.log(findKthLargest([1, 1, 2, 2, 3, 3], 4));
console.log(findKthLargest([5, 5, 4, 2, 1, 1, 1, 2, 3], 6));

module.exports = { findKthLargest };
