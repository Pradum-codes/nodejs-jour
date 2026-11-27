// function sayHi(...name) {
//     console.log(`HI ${name}`)
// }

// setTimeout(sayHi, 1000, "Pradum", "Pradum", "Pradum")

// let termId = setTimeout(() => {
//     console.log("Log after 10s")
// }, 10000)

// setTimeout(() => clearTimeout(termId), 5000) // Cacels the 10s scheduler

// let intervalTermId = setInterval(() => {
//     console.log('tick')
// }, 1000);

// setTimeout(() => {
//     clearInterval(intervalTermId)
//     console.log('stopping ticks')
// }, 5000);


// Clousure
// A function remembers and continues to access variables from its outer lexical environment even after the outer function has finished executing
// function outer() {
//     let count = 0;

//     return function inner() {
//         count++;
//         console.log(count);
//     };
// }

// const counter = outer();

// counter();
// counter();

