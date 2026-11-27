function greet(name: String, date: Date): void {
    console.log(`Hello, ${name}! Today's date is ${date.toDateString()}.`);
}

let message = "This is the message"

greet("Alice", new Date());