const user = {
    name: "Pradum",
    greet() {
        console.log(this.name);
    }
};

const sayHello = user.greet;
sayHello() // Will be undefined because it doesnt provide the reference for that function to be called. here there is nothing before the dot

// to solve this we can have wrappers, means a function calling another function
let sayHello2 = () => {
    user.greet();
}
sayHello2() // Now this prints Pradum

// Or we can use binding
let sayHi = user.greet.bind(user); // (*)
sayHi()