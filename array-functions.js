// Array Functions:

// Find Maximum and Minimum: Write functions to find the maximum and minimum values in an array of numbers.
function minMax(arr) {
  let min = Math.min(...arr);
  let max = Math.max(...arr);
  return [min, max];
}

console.log(minMax([2, 5, 1, 9, 3]));
console.log(minMax([71, 7, 87]));

// Sum of Array: Create a function that calculates the sum of all elements in an array.
function sumOfArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

console.log(sumOfArray([1, 12, 3, 13, 55]));
console.log(sumOfArray([10, 22, 7]));
console.log(sumOfArray([]));

//  Filter Array: Implement a function that filters out elements from an array based on a given condition.
function filterArray(arr, condition) {
  return arr.filter(condition);
}

let num = [1, 2, 3, 4, 5, 15, 18, 19, 10, 11, 55];
let filter = filterArray(num, (num) => num >= 10);

console.log(filter);
