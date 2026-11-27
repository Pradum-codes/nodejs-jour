try {
    somthing();
} catch (error) {
    console.log('An error occurred:', error.message);
}
// try...catch only works for runtime errors, not syntax errors. If you have a syntax error in your code, it will prevent the code from running at all, and the try...catch block will not be executed.
// It works synchronously, meaning if you have a settimeout in a try block but the code inside the settimeout is wrong then the catch block will not handle the error.

// Error Object: The Error object is a built-in object in JavaScript that provides information about an error that has occurred.
// name property: The name property of the Error object is a string that represents the type of error that occurred. For example, if you create a new Error object with the message "Something went wrong", the name property will be "Error".
// message property: The message property of the Error object is a string that provides a description of the error that occurred. For example, if you create a new Error object with the message "Something went wrong", the message property will be "Something went wrong".
// stack property: The stack property of the Error object is a string that provides a stack trace of the error that occurred. The stack trace shows the sequence of function calls that led to the error, which can be useful for debugging purposes. For example, if you create a new Error object with the message "Something went wrong", the stack property will contain a string that shows the function calls that led to the error.

// Throwing Errors: In JavaScript, you can throw errors using the throw statement. When an error is thrown, it interrupts the normal flow of the program and transfers control to the nearest catch block. You can throw built-in error types like Error, TypeError, ReferenceError, etc., or create your own custom error types by extending the Error class.
try {
    throw new Error('This is a custom error message');
} catch (error) {
    console.log('Caught an error:', error.message);
}

// Re-throwing Errors: You can also re-throw an error from a catch block to propagate it up the call stack. This is useful when you want to handle an error in a specific way but still allow it to be handled by higher-level error handlers.
// try {
//     throw new Error('This is a custom error message');
// } catch (error) {
//     console.log('Caught an error:', error.message);
//     throw error; // Re-throw the error to propagate it up the call stack
// }

// try..catch..finally: The finally block is an optional block that can be added after the catch block. It contains code that will always be executed, regardless of whether an error was thrown or not. This is useful for cleaning up resources or performing any necessary finalization tasks.
try {
    throw new Error('This is a custom error message');
} catch (error) {
    console.log('Caught an error:', error.message);
} finally {
    console.log('This code will always be executed, regardless of whether an error occurred or not.');
}

// Built-in Error Types: JavaScript provides several built-in error types that you can use to throw specific types of errors. Some of the most commonly used built-in error types include:
// Error - The base error type that all other error types inherit from. It is used to represent a generic error that has occurred in the program.
// TypeError - Represents an error that occurs when a value is not of the expected type. For example, if you try to call a method on a non-function value, a TypeError will be thrown.
// ReferenceError - Represents an error that occurs when a reference to a variable or function is made that does not exist. For example, if you try to access a variable that has not been declared, a ReferenceError will be thrown.
// SyntaxError - Represents an error that occurs when there is a syntax error in the code. For example, if you forget to close a parenthesis or use an invalid character in your code, a SyntaxError will be thrown.
// RangeError - Represents an error that occurs when a value is outside the range of valid values. For example, if you try to create an array with a negative length, a RangeError will be thrown.
// URIError - Represents an error that occurs when there is an issue with encoding or decoding a URI. For example, if you try to decode a malformed URI, a URIError will be thrown.
// AggregateError - Represents an error that occurs when multiple errors are thrown at once. It is used to group multiple errors together into a single error object. For example, if you have multiple promises that reject with different errors, you can use an AggregateError to group them together into a single error object.
// EvalError (legacy) - Represents an error that occurs when there is an issue with the eval() function. It is a legacy error type and is not commonly used in modern JavaScript code.

// Custom Error Types: You can create your own custom error types by extending the built-in Error class. This allows you to create more specific error types that can be used to represent different types of errors in your application. For example, you could create a custom error type called ValidationError that represents an error that occurs when user input fails validation.
class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ValidationError';
    }
}

try {
    throw new ValidationError('Invalid user input');
} catch (error) {
    console.log('Caught a validation error:', error.message);
    console.log('Error name:', error.name);
}