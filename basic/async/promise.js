// Promises - A way to handle asynchronous operations in JavaScript
// A Promise is an object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value.

// Creating a Promise
const myPromise = new Promise((resolve, reject) => {
    // Simulating an asynchronous operation using setTimeout
    setTimeout(() => {
        const success = true; // Change this to false to simulate an error
        if (success) {
            resolve("Operation completed successfully!");
        } else {
            reject("Operation failed.");
        }
    }, 2000);
});
// resolve(value)
// - Changes the Promise state from Pending to Fulfilled.
// - Stores 'value' as the Promise's result.
// - Any attached .then() handlers will receive this value.

// reject(error)
// - Changes the Promise state from Pending to Rejected.
// - Stores the error.
// - Any attached .catch() handlers will receive it.

// Consuming the Promise
myPromise
    .then((message) => {
        console.log(message); // This will run if the promise is resolved
    })
    .catch((error) => {
        console.error(error); // This will run if the promise is rejected
    })
    .finally(() => {
        console.log("Promise has been settled (either resolved or rejected).");
    });
// Every call to .then() returns a new Promise.
//
// If a value is returned:
//     return value;
//
// the next .then() receives that value.
//
// If another Promise is returned:
//
//     return fetch(...);
//
// the next .then() waits for that Promise.

// A Promise can be in one of three states:
//
// 1. Pending   -> Initial state; operation is still running.
// 2. Fulfilled -> Operation completed successfully.
// 3. Rejected  -> Operation failed.
//
// Once a Promise is fulfilled or rejected, it becomes settled.
// A settled Promise cannot change its state.

// Chaining Promises
const anotherPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve(42);
    }, 1000);
});

anotherPromise
.then((value) => {
    console.log("First then:", value);
    return value * 2; // Returning a new value to the next then
})
.then((newValue) => {
    console.log("Second then:", newValue);
    return newValue + 10; // Returning another new value
})
.then((finalValue) => {
    console.log("Final then:", finalValue);
})
.catch((error) => {
    console.error("Error occurred:", error);
});

// Using Promise.all to handle multiple promises
const promise1 = new Promise((resolve) => setTimeout(() => resolve("First Promise"), 1000));
const promise2 = new Promise((resolve) => setTimeout(() => resolve("Second Promise"), 2000));
const promise3 = new Promise((resolve) => setTimeout(() => resolve("Third Promise"), 1500));

Promise.all([promise1, promise2, promise3])
.then((results) => {
    console.log("All promises resolved:", results);
})
.catch((error) => {
    console.error("One of the promises failed:", error);
});

// Using Promise.race to get the result of the first settled promise
Promise.race([promise1, promise2, promise3])
.then((firstResult) => {
    console.log("First promise settled:", firstResult);
})
.catch((error) => {
    console.error("Error in race:", error);
});

// async/await - A more readable way to work with Promises
// The async keyword is used to declare an asynchronous function, and the await keyword is used to wait for a Promise to resolve or reject.
async function asyncFunction() {
    try {
        const result = await myPromise; // Wait for the promise to resolve
        console.log("Async/Await Result:", result);
    } catch (error) {
        console.error("Async/Await Error:", error);
    } finally {
        console.log("Async function has completed.");
    }
}

asyncFunction();

// Promisification - Converting callback-based functions to return Promises
const fs = require('fs');

// Original callback-based function
function readFileCallback(filePath, callback) {
    fs.readFile(filePath, 'utf8', callback);
}

// Promisified version of the readFile function
function readFilePromise(filePath) {
    return new Promise((resolve, reject) => {
        fs.readFile(filePath, 'utf8', (err, data) => {
            if (err) {
                reject(err);
            } else {
                resolve(data);
            }
        });
    });
}

// Using the promisified function
readFilePromise('example.txt')
    .then((data) => {
        console.log("File content:", data);
    })
    .catch((error) => {
        console.error("Error reading file:", error);
    });