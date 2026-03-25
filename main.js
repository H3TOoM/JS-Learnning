// Data Types
// let name = "John"; // String
// let age = 30; // Number
// let isStudent = true; // Boolean
// let hobbies = ["reading", "gaming", "coding"]; // Array
// let address = { city: "New York", country: "USA" }; // Object

// Variables
// let name = "John";
// const PI = 3.14;

// Different ways to declare variables
// var oldVariable = "This is an old variable"; // Function-scoped, can be redeclared and updated
// let newVariable = "This is a new variable"; // Block-scoped, can be updated but not redeclared
// const constantVariable = "This is a constant variable"; // Block-scoped, cannot be updated or redeclared

let x = 10;
x = 20; // This is allowed because 'x' is declared with 'let'
console.log(x); // Output: 20

var y = 5;
y = 15;
console.log(y); // Output: 15

const z = 3.14;
// z = 2.71; // This will cause an error because 'z' is declared with 'const'
// console.log(z); // Output: 3.14

// Functions
// function greet() {
//     console.log("Hello, " + name + "!");
// }

// greet(); // Output: Hello, John!

// Conditional Statements
// if (age >= 18) {
//     console.log("You are an adult.");
// } else {
//     console.log("You are a minor.");
// }

// Loops
// for (let i = 0; i < hobbies.length; i++) {
//     console.log(hobbies[i]);
// }

// Objects and Classes
// class Person {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }

//     greet() {
//         console.log("Hello, my name is " + this.name + " and I am " + this.age + " years old.");
//     }
// }

// let person1 = new Person("Alice", 25);
// person1.greet(); // Output: Hello, my name is Alice and I am 25 years old.

// Arrays
let numbers = [1, 2, 3, 4, 5];
for (let i = 0; i < numbers.length; i++) { // Loop through the array and print each number
  console.log(numbers[i]);
}


// Search for a specific number in the array
// includes() method is used to check if the array contains a specific element
// It returns true if the element is found, and false otherwise

// indexOf() method is used to find the index of a specific element in the array
// It returns the index of the first occurrence of the element, or -1 if it is not found


let searchNumber = 3;

// includes() method
if (numbers.includes(searchNumber)) {
  console.log(searchNumber + " is found in the array.");
} else {
  console.log(searchNumber + " is not found in the array.");
}


// indexOf() method
let index = numbers.indexOf(searchNumber);
if (index !== -1) {
  console.log(searchNumber + " is found at index " + index + ".");
} else {
  console.log(searchNumber + " is not found in the array.");
}



// Sorting the array
// sort() method is used to sort the elements of an array in place and returns the sorted array
// By default, the sort() method sorts the elements as strings in alphabetical and ascending order
numbers.sort();
console.log("Sorted array: " + numbers);

// sort from largest to smallest
numbers.sort(function(a, b) {
  return b - a; // Sort in descending order
});
console.log("Sorted array (descending): " + numbers);