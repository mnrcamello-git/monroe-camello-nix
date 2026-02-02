/**
 * swap two elements
 * ref: https://stackoverflow.com/questions/872310/javascript-swap-array-elements
 */
function swapElements(arr, i, j) {
  const temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;
}

/**
 * partition array - puts larger elements on left
 * from : https://www.geeksforgeeks.org/quick-sort/
 * @param {number[]} arr 
 * @param {number} left - start index
 * @param {number} right - end index
 * @returns {number} pivot position
 */
function splitArray(arr, left, right) {
  // split array from: https://stackoverflow.com/questions/164163/quicksort-choosing-the-pivot
  const pivotIndex = Math.floor(Math.random() * (right - left + 1)) + left;
  const pivotValue = arr[pivotIndex];
  // console.log('pivot:', pivotIndex, 'value:', pivotValue); // debug
  
  swapElements(arr, pivotIndex, right);
  
  let storeIndex = left;
  
  // move elements larger than pivot to the left
  for(let i = left; i < right; i++){
    // console.log('arr:::',arr);
    if(arr[i] > pivotValue){
      swapElements(arr, i, storeIndex);
      storeIndex++;
    }
  }
  
  swapElements(arr, storeIndex, right);
  return storeIndex;
}

/**
 * find element at position k
 * display array elemtn from: https://www.geeksforgeeks.org/kth-smallest-largest-element-in-unsorted-array/
 * @param {number[]} arr
 * @param {number} left
 * @param {number} right 
 * @param {number} k - target position (0-indexed)
 * @returns {number}
 */
function findElement(arr, left, right, k) {
  if(left === right){
    return arr[left];
  }
  
  const pivotIndex = splitArray(arr, left, right);
  
  if(k === pivotIndex){
    return arr[k];
  }else if(k < pivotIndex){
    // search left side
    return findElement(arr, left, pivotIndex - 1, k);
  }else{
    // search right side
    return findElement(arr, pivotIndex + 1, right, k);
  }
}

module.exports = { swapElements, splitArray, findElement };
