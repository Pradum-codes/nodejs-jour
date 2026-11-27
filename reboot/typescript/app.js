function greet(name, date) {
    console.log("Hello, ".concat(name, "! Today's date is ").concat(date.toDateString(), "."));
}
greet("Alice", new Date());
