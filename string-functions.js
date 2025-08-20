// String Manipulation Functions:

// Reverse a String: Write a function that reverses a given string.

function reverseString(str) {
  return str.split("").reverse().join("");
}

console.log(reverseString("hello"));
console.log(reverseString("aminah"));

// Count Characters: Create a function that counts the number of characters in a string.
function countCharacters(str) {
  return str.length;
}
console.log(countCharacters("My name is Aminah"));
console.log(countCharacters("I learn at Gomycode Abuja"));

// Capitalize Words: Implement a function that capitalizes the first letter of each word in a sentence.
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

console.log(capitalizeWords("hello world"));
console.log(capitalizeWords("javaScript is fun"));
console.log(capitalizeWords("adebayo aminat"));
