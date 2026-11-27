class Formula1 {
    static _teamCount = 0; // Static property to keep track of the number of teams
    constructor(name, leader) {
        this._name = name;
        this._leader = leader;
        Formula1._teamCount++;
    }

    set team(args) {
        args = args.split(",");
        this._name = args[0];
        this._leader = args[1];
    }

    get team() {
        return this._name + " has team principal " + this._leader;
    }

    getTeamCount(){
        return this._teamCount;
    }
}

let ferrari = new Formula1("Ferrari", "Frederic Vasseur");
console.log(ferrari.team);

console.log(typeof Formula1); // "function"

// Class is nothing but a syntactical sugar over the existing prototype-based inheritance and constructor functions in JavaScript.
// It does not introduce a new object-oriented inheritance model to JavaScript. 
// The class syntax is just a more convenient way to create constructor functions and manage prototypes.

// Creates  a function named Formula1, which is a constructor function for creating objects of type Formula1.
// Stores class methods in Formula1.prototype, which is an object that will be used as the prototype for all instances of Formula1.
// After a new Formula1 object is created, its hidden [[Prototype]] points to Formula1.prototype.

// Classes can also be defnied using class expressions, which can be named or unnamed.
let F2 = class {
    _name = "F2";
    _leader = "Unknown";
    constructor(name, leader) {
        this._name = name;
        this._leader = leader;
    }

    set team(args) {
        args = args.split(",");
        this._name = args[0];
        this._leader = args[1];
    }

    get team() {
        return this._name + " has team principal " + this._leader;
    }
};

let mercedes = new F2("Mercedes", "Toto Wolff");

// Getters and setters can be defined in classes using the get and set keywords.
// The getter method is used to get the value of a property, while the setter method is used to set the value of a property.

// Class fields define instance properties directly on each object when it is created. They are not stored on the prototype
// Class fields can be public or private. Public class fields are accessible from outside the class, while private class fields are only accessible from within the class.
// Public class fields are defined using the syntax: fieldName = value;
// Private class fields are defined using the syntax: #fieldName = value;

// Inheritance in classes is achieved using the extends keyword. A class can extend another class, which means it inherits all the properties and methods of the parent class.
class season extends Formula1 {
    constructor(name, leader, year) {
        super(name, leader); // Calls the constructor of the parent class
        this._year = year;
    }

    set team(args) {
        args = args.split(",");
        this._name = args[0];
        this._leader = args[1];
        this._year = args[2];
    }

    get team() {
        return this._name + " has team principal " + this._leader + " and the season is " + this._year;
    }
}

let redbull = new season("Red Bull Racing", "Christian Horner", 2024);
console.log(redbull.team);

// instanceof operator can be used to check if an object is an instance of a class or a subclass.
console.log(redbull instanceof season); // true
console.log(redbull instanceof Formula1); // true
console.log(redbull instanceof Object); // true

// Static methods are methods that are called on the class itself, rather than on instances of the class. They are defined using the static keyword.

// Mixins
// Mixins are a way to add functionality to classes without using inheritance. They allow you to create reusable pieces of code that can be added to multiple classes. 
// In JavaScript, mixins can be implemented using functions that take a class as an argument and return a new class with the added functionality.
const timestampMixin = {
    createdAt() {
        return new Date();
    }
};

class User {}
class Order {}
class Invoice {}

Object.assign(User.prototype, timestampMixin);
Object.assign(Order.prototype, timestampMixin);
Object.assign(Invoice.prototype, timestampMixin);

user = new User();

console.log(user.createdAt());
setTimeout(() => {
    order = new Order();
    console.log(order.createdAt());
}, 1000);
setTimeout(() => {
    invoice = new Invoice();
    console.log(invoice.createdAt());
}, 2000);