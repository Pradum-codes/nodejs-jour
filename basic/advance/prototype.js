// Prototypal Inheritence
// JavaScript uses prototypal inheritance, meaning objects inherit from other objects, not from classes.
// Every object contains a hidden reference called [[Prototype]], which points to another object.
// When JavaScript cannot find a property on an object, it follows this reference and searches the next object in the chain.

// [[Prototype]]
// [[Prototype]] is an internal slot (hidden property) maintained by the JavaScript engine.
// It cannot be accessed directly.

user = {
    name: "pradum",
    canlogin: true,
    set name(name) {
        this._name = name;
    },
    get name() {
        return this._name;
    }
}
admin = {
    role: "admin",
    canAssignTasks: true,
    canAccessData: false,
    department: "IT",
    set department(department) {
        this._department = department;
    },
    get department() {
        return this._department;
    }
}

console.log(admin.__proto__) // Prints the prototype of admin object, which is Object.prototype

// But wait, what is Object ?
// Object is the built-in constructor function for ordinary objects.
// Since Object is a function it has a "prototype" property, which is an object itself.

// When an ordinary object is created (using {} or new Object()), its hidden [[Prototype]] points to Object.prototype. 
// If we later change its prototype to another object using Object.setPrototypeOf(), the object's [[Prototype]] now points to that object instead. 
// Since that new prototype object itself has Object.prototype in its own prototype chain, JavaScript can continue searching there if a property or method isn't found. 
// This is why methods like toString() still work.

console.log(typeof Object.prototype) // "object"
// [[Prototype]] is an internal slot that stores a reference to another object (or null).
// It is a link in the prototype chain that allows JavaScript to look up properties and methods on other objects if they are not found on the current object.

user.__proto__  = admin; // Now the [[Prototype]] of user object points to admin object
console.log(user.role); 
console.log(user.__proto__); // { role: 'admin', canAssignTasks: true }
// Prints "admin" because the role property is not found on the user object, so JavaScript looks up the prototype chain and finds it on the admin object.
// This is called prototype chaining, where JavaScript follows the [[Prototype]] references until it finds the property or reaches the end of the chain (null).
// Please note that __proto__ is not the same as the internal [[Prototype]] property. It’s a getter/setter for [[Prototype]].

// Writing into the Object does not write into the prototype chain, it writes into the object itself.
user.canAccessData = true; // This creates a new property on the user object, it does not modify the admin object.
console.log(user.canAccessData); // true
console.log(admin.canAccessData); // false

// Exception: If the property is an accessor property (getter/setter), then writing to it will invoke the setter on the prototype object, if it exists.
// The assignment finds the setter on admin,
// but the setter executes with `this` bound to user.
// Therefore _department is created on user, not on admin.
user.department = "HR"; // This invokes the setter on the admin object, which sets the _department property on the admin object.
console.log(user.department); // "HR" - This invokes the getter on the admin object, which returns the _department property on the admin object.

// Javascript does check for the property and if its a accessor property, it will invoke the setter on the prototype object, if it exists. If the setter does not exist, it will create a new property on the object itself.

// The for..in loop iterates over inherited properties too.
for(let key in user) {
    console.log(`${key}: ${user[key]}`); // Prints all the properties of the user object, including those inherited from the admin object.
}

// If that’s not what we want, and we’d like to exclude inherited properties, there’s a built-in method obj.hasOwnProperty(key): it returns true if obj has its own (not inherited) property named key.

console.log("Their own properties of user object are:")
for(let key in user) {
    if(user.hasOwnProperty(key)) {
        console.log(`${key}: ${user[key]}`); // Prints only the properties of the user object, excluding those inherited from the admin object.
    }
}

// Every function automatically has a normal property named prototype, which is an object with a constructor property that points back to the function itself.
// The prototype property is used ONLY by the new operator.
// It has no effect on objects created without new.
function Person(name) {
    this.name = name;
}
console.log(Person.prototype.constructor === Person); // true

// The prototype property is used to build the [[Prototype]] of instances created with the constructor function.
const person1 = new Person("Alice");
console.log(person1.__proto__ === Person.prototype); // true

// This means that person1 inherits properties and methods from Person.prototype.

// Setting or reading the prototype using __proto__ is not recommended, as it is not supported in all browsers and can lead to performance issues.
// Instead we have Object.getPrototypeOf() and Object.setPrototypeOf() methods to get and set the prototype of an object.
console.log(Object.getPrototypeOf(person1) === Person.prototype); // true
Object.setPrototypeOf(person1, admin); // Now the [[Prototype]] of person1 object points to admin object
console.log(person1.role); // Prints "admin" because the role property is not found on the person1 object, so JavaScript looks up the prototype chain and finds it on the admin object.

// Object.create(proto [, propertiesObject]) creates a new object with the specified prototype object and properties.
const person2 = Object.create(admin, {
    loggedIn: {
        value: true,
        writable: true,
        enumerable: true,
        configurable: true
    }
});
console.log(person2.loggedIn); // Prints true because the loggedIn property is defined on the person2 object.
console.log(person2.role); // Prints "admin" because the role property is not found on the person2 object, so JavaScript looks up the prototype chain and finds it on the admin object.

// the loggedin is the descriptor object with flags value, writable, enumerable and configurable. 
// The default value for these flags is false. If we want to create a property with default flags.

