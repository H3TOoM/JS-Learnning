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

// let x = 10;
// x = 20; // This is allowed because 'x' is declared with 'let'
// console.log(x); // Output: 20

// var y = 5;
// y = 15;
// console.log(y); // Output: 15

// const z = 3.14;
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
// let numbers = [1, 2, 3, 4, 5];
// for (let i = 0; i < numbers.length; i++) { // Loop through the array and print each number
//   console.log(numbers[i]);
// }

// Search for a specific number in the array
// includes() method is used to check if the array contains a specific element
// It returns true if the element is found, and false otherwise

// indexOf() method is used to find the index of a specific element in the array
// It returns the index of the first occurrence of the element, or -1 if it is not found

// let searchNumber = 3;

// includes() method
// if (numbers.includes(searchNumber)) {
//   console.log(searchNumber + " is found in the array.");
// } else {
//   console.log(searchNumber + " is not found in the array.");
// }

// indexOf() method
// let index = numbers.indexOf(searchNumber);
// if (index !== -1) {
//   console.log(searchNumber + " is found at index " + index + ".");
// } else {
//   console.log(searchNumber + " is not found in the array.");
// }

// Sorting the array
// sort() method is used to sort the elements of an array in place and returns the sorted array
// By default, the sort() method sorts the elements as strings in alphabetical and ascending order
// numbers.sort();
// console.log(numbers);

// sort from largest to smallest
// numbers.sort(function(a, b) {
//   return b - a; // Sort in descending order
// });
// console.log(numbers);

// Some other array methods
// push() method is used to add one or more elements to the end of an array and returns the new length of the array
// numbers.push(6);
// console.log(numbers);

// pop() method is used to remove the last element from an array and returns that element
// let lastElement = numbers.pop();
// console.log(lastElement);

// shift() method is used to remove the first element from an array and returns that element
// let firstElement = numbers.shift();
// console.log(firstElement);

// unshift() method is used to add one or more elements to the beginning of an array and returns the new length of the array
// numbers.unshift(0);
// console.log(numbers);

// Slicing the array
// slice() method is used to return a shallow copy of a portion of an array into a new array object selected from start to end (end not included)
// The original array will not be modified
// let slicedArray = numbers.slice(1, 4); // This will return elements from index 1 to index 3
// console.log(slicedArray);

// By negative index
// let slicedArrayNegative = numbers.slice(-4, -1);
// console.log(slicedArrayNegative); // This will return the last 3 elements of the array

// console.log(numbers); // The original array remains unchanged

// Splicing the array
// splice() method is used to change the contents of an array by removing or replacing existing elements and/or adding new elements in place
// The original array will be modified
// numbers.splice(2, 1, 10); // This will remove 1 element at index 2 and add 10 at index 2
// console.log(numbers);

// Joinning the array
// join() method is used to join all elements of an array into a string and returns this string
// The original array will not be modified
// let myFruits = ["apple", "banana", "cherry"];
// let newFruits = ["grape", "orange"];

// console.log(myFruits) // Output: ["apple", "banana", "cherry"]
// console.log(newFruits) // Output: ["grape", "orange"]
// let allFruits = myFruits.concat(newFruits); // This will join the two arrays into one array
// console.log(allFruits); // Output: ["apple", "banana", "cherry", "grape", "orange"]

// join() method
// let fruitsString = allFruits.join(", ");
// console.log(fruitsString); // Output: "apple, banana, cherry, grape, orange"

// Array Challenge
// let names = ["Ahmed", "Mazero", "Elham", "Osama", "Ameer"];

// let reverseNames = names.reverse(); // This will reverse the order of the elements in the array
// console.log(reverseNames); // Output: ["Ameer", "Osama", "Elham", "Mazero", "Ahmed"]

// names.splice(0,1);

// console.log(names); // Output: ["Osama", "Elham", "Mazero", "Ahmed"]

// console.log(names.slice(1,3)); // Output: ["Elham", "Mazero"]

// let admins = ["Ahmed", "Rajab", "Hatim"];
// let employees = ["Amr", "Omar", "Osama", "Sayed"];

// let container = document.querySelector(".container");
// container.innerHTML = `
//   <h1>Admins count: ${admins.length}</h1>
//   <ul>
//     ${admins.map((admin) => `<li>${admin}</li>`).join("")}
//   </ul>
//   <h1>Employees count: ${employees.length}</h1>
//   <ul>
//     ${employees.map((employee) => `<li>${employee}</li>`).join("")}
//   </ul>
// `;

// Functions
// function sayHello(name) { // Parameter 'name' is used to receive the value when the function is called
//     return `Hello, ${name}!`; // This will return a string that includes the value of 'name'
// }

// console.log(sayHello("Hatim")); // Output: Hello, Hatim!  // Argument "Hatim" is passed to the function when it is called

// // Arrow function
// const sayHelloArrow = (name) => {
//     return `Hello, ${name}!`;
// }
// console.log(sayHelloArrow("Hatim")); // Output: Hello, Hatim!

// let hello = sayHelloArrow("Hatim");
// console.log(hello); // Output: Hello, Hatim!

// const calc = (num1, num2) => {
//     return num1 + num2;
// };

// let result = calc(5, 10);
// console.log(result); // Output: 15

// Interrupting the loop
// const interruptLoop = () => {
//   for (let i = 0; i < 10; i++) {
//     if (i === 5) break; // This will exit the loop when i is equal to 5
//     console.log(i); // This will print the value of i until it reaches 5
//   }
// };

// interruptLoop(); // Output: 0 1 2 3 4

// const sayHello = (name, age) => {
//   age = age || "unknown"; // This will assign "unknown" to age if it is not provided or is falsy
//   return `Hello, ${name}! You are ${age} years old.`;
// };


// console.log(sayHello("Hatim", 20)); // Output: Hello, Hatim! You are 20 years old.
// console.log(sayHello("Hatim")); // Output: Hello, Hatim! You are unknown years old.

// Function With Default Parameters
// const sayHello = (name, age = "unknown") => { // This will assign "unknown" to age if it is not provided
//   return `Hello, ${name}! You are ${age} years old.`;
// };

// console.log(sayHello("Hatim", 20)); // Output: Hello, Hatim! You are 20 years old.
// console.log(sayHello("Hatim")); // Output: Hello, Hatim! You are unknown years old.

