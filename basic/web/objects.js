// 1. Object Declaration and access

// let user = new Object() // Object Constructor
// Object Literal
let user = {
    name: "Pradum Kumar",
    age: 42,
    designation: "Senior Software Engineer",
}
console.log(user)
console.log(user.name + ": " + user.designation)
// Add a Property
user.isAdmin = true
console.log("Admin: " + user.isAdmin)
// Delete a Property
delete user.age
console.log(user)

// We can use multi word for property name as string but for that accessing through dot is not possible, there we use square bracket to access it.
user["Current Address"] = "Jalandhar"
console.log("Current Address" + user["Current Address"])


// 2. Property Existence in Object using "in"
// we can do it simply by vierifying if its return a undefined or not,
console.log(user.age === undefined) // True
console.log("age" in user) // False because it does not exist.

// 3. for in loop
for(let key in user) {
    console.log(key + ": " + user[key])
}

// 4. Object Methods
// A function that is a property of an object is called its method.
user.sayHi = function() {
    console.log(`Hello! Its me ${this.name}`)
}
user.sayHi()
// this keyword used to access its own property
// Arrow funcition do not create there own this rather rely on the surrounding scope, if the scope is the object itself it will not have any problem accessing its propertis using this
// Use regular functions.

// A shorthand approach would be this
/*
user = {
  sayHi: function() {
    alert("Hello");
  }
};

// method shorthand
user = {
  sayHi() { // same as "sayHi: function(){...}"
    alert("Hello");
  }
};
*/

// 5. Constructor Functions:
// A constructor function is a regular function used as a blueprint
// for creating multiple objects with the same structure.
//
// Convention:
// a. Constructor names start with a capital letter.
// b. They are called using the `new` keyword.

function User(name) {
  // this = {};  (implicitly)
  // add properties to this
    this.name = name;
    this.isAdmin = false;
  // return this;  (implicitly)
}

let user1 = new User("Shivam");
console.log(user1);

/*
When a function is executed with "new", it does the following steps:
A new empty object is created and assigned to this.
The function body executes. Usually it modifies this, adds new properties to it.
The value of this is returned.
*/

// 6. Optional Chaining
// We will get an error for accessing the properties which do not exist
// Optional Chaining provides a way to overcome this.
// The optional chaining ?. stops the evaluation if the value before ?. is undefined or null and returns undefined.
console.log(user?.age) // Undefined
user.address = {
  city: "Jalandhar",
  state: "Pubjab",
}
console.log(user?.address) // { city: 'Jalandhar', state: 'Pubjab' }
console.log(user?.address?.city) // Jalandhar
user.address.city = undefined
console.log(user?.address?.city) // undefined

