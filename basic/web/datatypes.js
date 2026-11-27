/*
In JavaScript, a primitive (primitive value, primitive data type) is data that is not an object and has no methods or properties. There are 7 primitive data types:
1. string
2. number
3. bigint
4. boolean
5. undefined
6. symbol
7. null
Most of the time, a primitive value is represented directly at the lowest level of the language implementation.
All primitives are immutable; that is, they cannot be altered.

The language allows access to methods and properties of strings, numbers, booleans and symbols.
In order for that to work, a special “object wrapper” that provides the extra functionality is created, and then is destroyed.

The string str is a primitive. So in the moment of accessing its property, a special object is created that knows the value of the string, and has useful methods, like toUpperCase().
That method runs and returns a new string (shown by alert).
The special object is destroyed, leaving the primitive str alone.
So primitives can provide methods, but they still remain lightweight.
*/
// ====================
// Numbers
// ====================
// 1e3 means 1 * 1000 the 3 after the e tells the number of zeros
console.log(1e3 + " " + 1000 + " " + 1_000) // 1000 1000 1000
console.log(1e3 === 1000)
// 1e-3 means 1 / 1000
console.log(1e-3) // 0.001
console.log(1e-3 === 1/1000)

// Represent other format
console.log(0xff) // HEX 
console.log(0b11111111) // BIN
console.log(0o377) // OCT

// toString(base) converts the string to the given base
let str = 255
console.log(str.toString(16) + " | " + str.toString(2))

// ====================
// Strings
// ====================

// Strings are immutable in javascript. Workaround is to create a whole new string for updating a string value.
let sum = (a,b) => a+b;
console.log(`Sum: ${sum(2,2)}`) // Backticks allow adding expression in string with wrapping them in ${}
let name = "Pradum Kumar"
let len = "Pradum Kumar".length
console.log(name.length + " " + len) // 12 12
// Accessing Charater
// Use [] or .at(pos) the at methods allow negative values which counts the posiiot from the last
console.log(`${name[4]} ${name.at(4)} `) // u u
for (let char of "Hello") {
  console.log(char); // H,e,l,l,o (char becomes "H", then "e", then "l" etc)
}
// Changing the Case
// Methods toLowerCase() and toUpperCase() change the case:
console.log("SOMETHING".toLocaleLowerCase()) // something
console.log("Something".toUpperCase()) // SOMETHING
// Searching for a substring
// A. indexOf("substring", pos) // return -1 if not found
console.log("Something".indexOf('meth')) // Retuns the first index of the occurence return 2
console.log("banana".indexOf("na",3)) // Search for the substring after posioitn 3 returns 4
// B. includes("substring") // returns a boolean
// C. startsWith("substring") // returns a boolean
// D. endsWith("Substring") // returns a boolean
// Getting a substring
// A. .slice(start, end)
str = "Something"
console.log(str.slice(3)) // ething  If no end index is provided it will take till the last
console.log(str.slice(3,7)) // ethi last index is not included
// If negative values pased as index then it will count from the right side.
// B. .substring(start, end) // same as slice but allows start to be greater. it just simply swaps the bigger with the smaller value
// C. .substr(start, length) // start index and the length
console.log(str.substr(6,7)) // if substring length passed is greater than the actual substring length it ignores it

// ====================
// Arrays
// ====================
let arr = ["a", "b", "c"];
console.log(arr); // ["a", "b", "c"]

// push()     -> adds element(s) to the end
// pop()      -> removes the last element and returns it
// shift()    -> removes the first element and returns it
// unshift()  -> adds element(s) to the beginning

// ====================
// splice(start, deleteCount, item1, item2, ...)
// ====================
// Remove 1 element from index 1
console.log(arr.splice(1, 1)); // ["b"]
console.log(arr);              // ["a", "c"]

// Insert "b" at index 1
console.log(arr.splice(1, 0, "b")); // []
console.log(arr);                   // ["a", "b", "c"]

// Remove 1 element at index 1 and replace it with "x"
console.log(arr.splice(1, 1, "x")); // ["b"]
console.log(arr);                   // ["a", "x", "c"]

// Insert "e" and "f" at index 1
console.log(arr.splice(1, 0, "e", "f")); // []
console.log(arr);                        // ["a", "e", "f", "x", "c"]

// When removing elemet it return the removed elemt
let removed = arr.splice(1,3)
console.log(removed) // [ 'e', 'f', 'x' ]
console.log(arr)

// arr.slice(start, end) end is not included
arr = ['a','b','c','d']
console.log(arr.slice(1,3)) // [ 'b', 'c' ]

let forarr = ["Bilbo", "Gandalf", "Nazgul"]
forarr.forEach((item, index, array) => {
  console.log(`${item} is at index ${index} in ${array}`);
});
// arr.indexOf(item, from) // looks for item starting from index from, and returns the index where it was found, otherwise -1.
// arr.includes(item, from) // looks for item starting from index from, returns true if found.

// ====================
// filter
// ====================
// let results = arr.filter(function(item, index, array) {
//   // if true item is pushed to results and the iteration continues
//   // returns empty array if nothing found
// });
users = [
  {id: 1, name: "John"},
  {id: 2, name: "Pete"},
  {id: 3, name: "Mary"}
];

// returns array of the first two users
let someUsers = users.filter(item => item.id < 3);
console.log(someUsers.length); // 2

// ====================
// map()
// ====================
// Creates a NEW array by applying a function to every element.
// Does NOT modify the original array.
let numbers = [1, 2, 3, 4];
let doubled = numbers.map(num => num * 2);
console.log(numbers); // [1, 2, 3, 4]
console.log(doubled); // [2, 4, 6, 8]

// ====================
// sort()
// ====================
// Sorts the ORIGINAL array (mutates it).
// By default, elements are sorted as strings.
let nums = [10, 2, 30, 5];
console.log(nums.sort()); // [10, 2, 30, 5] (lexicographical)
// Numeric ascending
nums.sort((a, b) => a - b);
console.log(nums); // [2, 5, 10, 30]
// Numeric descending
nums.sort((a, b) => b - a);
console.log(nums); // [30, 10, 5, 2]
// String sorting
let fruits = ["banana", "apple", "mango"];
fruits.sort();
console.log(fruits); // ["apple", "banana", "mango"]