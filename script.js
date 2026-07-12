// STRING FUNCTIONS

// Reverse a String
function reverseString(str) {
    return str.split("").reverse().join("");
  }
  
  // Count Characters
  function countCharacters(str) {
    return str.length;
  }
  
  // Capitalize Words
  function capitalizeWords(str) {
    return str
      .split(" ")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }
  
  
  // ARRAY FUNCTIONS
  
  // Find Maximum
  function findMax(arr) {
    return Math.max(...arr);
  }
  
  // Find Minimum
  function findMin(arr) {
    return Math.min(...arr);
  }
  
  // Sum of Array
  function sumArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
      sum += arr[i];
    }
    return sum;
  }
  
  // Filter Array (example: keep numbers > 5)
  function filterArray(arr) {
    return arr.filter(num => num > 5);
  }
  
  
  // MATHEMATICAL FUNCTIONS
  
  // Factorial
  function factorial(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) {
      result *= i;
    }
    return result;
  }
  
  // Prime Check
  function isPrime(n) {
    if (n <= 1) return false;
  
    for (let i = 2; i < n; i++) {
      if (n % i === 0) return false;
    }
  
    return true;
  }
  
  // Fibonacci Sequence
  function fibonacci(n) {
    let seq = [0, 1];
  
    for (let i = 2; i < n; i++) {
      seq[i] = seq[i - 1] + seq[i - 2];
    }
  
    return seq;
  }
  
  
  // TEST (simple examples)
  console.log(reverseString("hello"));
  console.log(countCharacters("hello"));
  console.log(capitalizeWords("hello world"));
  
  console.log(findMax([1, 5, 3]));
  console.log(findMin([1, 5, 3]));
  console.log(sumArray([1, 2, 3]));
  console.log(filterArray([1, 6, 3, 8]));
  
  console.log(factorial(5));
  console.log(isPrime(7));
  console.log(fibonacci(6));