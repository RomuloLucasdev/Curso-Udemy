// Object Math

let num1 = 10.50;


console.log(Math.floor(num1)); // Outputs: 10 rounded down
console.log(Math.ceil(num1)); // Outputs: 11 rounded up
console.log(Math.round(num1)); // Outputs: 11 rounded to the nearest integer


console.log(Math.max(5, 10, 15)); // Outputs: 15 The `Math.max` method looks for the largest number.
console.log(Math.min(-5, 10, 15)); // Outputs: -5 The `Math.min` method looks for the smallest number.

console.log(Math.random()); // Outputs: A random number between 0 (inclusive) and 1 (exclusive)

const randomNum = Math.floor(Math.random()* (10 - 2 + 1)) + 2;//Outputs: A random number between 2 and 10
console.log(randomNum);