// Mathematical Functions:

// Factorial: Write a function to calculate the factorial of a given number.
function factorial(n) {
  if (n < 0) return "Factorial not defined for negative numbers";

  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}
console.log(factorial(5));
console.log(factorial(-1));
console.log(factorial(0));
console.log(factorial(4));

// Prime Number Check: Create a function to check if a number is prime or not.
function isPrime(num) {
  if (num <= 1) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;

  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

console.log(isPrime(2));
console.log(isPrime(11));
console.log(isPrime(25));
console.log(isPrime(1));

// Fibonacci Sequence: Implement a function to generate the Fibonacci sequence up to a given number of terms. (search on the net )
function fibonacci(n) {
  let sequence = [];

  if (n <= 0) return sequence;
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  sequence = [0, 1];

  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }

  return sequence;
}

console.log(fibonacci(1));
console.log(fibonacci(2));
console.log(fibonacci(5));
console.log(fibonacci(10));
