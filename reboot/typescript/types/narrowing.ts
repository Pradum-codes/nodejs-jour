// Narrowing is when TypeScript starts with a broad type, usually a
// union, and uses checks in your code to determine a more specific type.

// 1) typeof narrowing (primitives)
export function printValue(value: string | number): void {
    if (typeof value === "string") {
        console.log(value.toUpperCase());
    } else {
        console.log(value.toFixed(2));
    }
}

export function processValue(value: string | number) {
    if (typeof value === "string") return value.length;
    return value.toFixed(2);
}

// 2) null check
export function printName(name: string | null) {
    if (name !== null) {
        console.log(name.toUpperCase());
    } else {
        console.log("no name provided");
    }
}

// 3) undefined / optional property narrowing
export interface EmployeeOptionalAge {
    name: string;
    age?: number;
}

export function printAge(emp: EmployeeOptionalAge) {
    if (emp.age !== undefined) {
        console.log(emp.age.toFixed(2));
    } else {
        console.log("age not provided");
    }
}

// 4) truthiness narrowing (be careful with 0, false, "")
export function printNameIfTruthy(name?: string) {
    if (name) {
        console.log(name.toUpperCase());
    } else {
        console.log("empty or undefined name");
    }
}

export function printCount(count?: number) {
    // This will skip for 0 because 0 is falsy
    if (count) {
        console.log("truthy count:", count);
    }

    // If you specifically want to include 0:
    if (count !== undefined) {
        console.log("defined count:", count);
    }
}

// 5) in operator for object variants
export interface Developer {
    name: string;
    language: string;
}

export interface Manager {
    name: string;
    teamSize: number;
}

export type Employee = Developer | Manager;

export function printEmployeeIn(emp: Employee) {
    if ("language" in emp) {
        console.log("Developer language:", emp.language);
    } else {
        console.log("Manager teamSize:", emp.teamSize);
    }
}

// 6) instanceof for class instances
export class Dog {
    bark() {
        console.log("Woof!");
    }
}

export class Cat {
    meow() {
        console.log("Meow!");
    }
}

export function makeSound(animal: Dog | Cat) {
    if (animal instanceof Dog) {
        animal.bark();
    } else {
        animal.meow();
    }
}

// 7) literal types + discriminated union
export interface Success {
    status: "success";
    data: string;
}

export interface ErrorResponse {
    status: "error";
    message: string;
}

export type Response = Success | ErrorResponse;

export function handleResponse(response: Response) {
    if (response.status === "success") {
        console.log(response.data);
    } else {
        console.log(response.message);
    }
}

// 8) custom type guard
export function isDeveloper(emp: Employee): emp is Developer {
    return (emp as Developer).language !== undefined;
}

export function printEmployeeWithGuard(emp: Employee) {
    if (isDeveloper(emp)) {
        console.log("guarded developer:", emp.language);
    } else {
        console.log("guarded manager:", emp.teamSize);
    }
}

// 9) non-null assertion vs safe narrowing
export function unsafeToUpper(name: string | null) {
    // Non-null assertion (!) bypasses the compiler check — may throw at runtime
    // console.log(name!.toUpperCase()); // avoid this unless you're sure
}

export function safeToUpper(name: string | null) {
    if (name !== null) console.log(name.toUpperCase());
}

// 10) control-flow narrowing example
export function processControlFlow(value: string | number | null) {
    if (value === null) return;

    // value is string | number
    if (typeof value === "string") {
        console.log("string branch:", value.toUpperCase());
    } else {
        console.log("number branch:", value.toFixed(2));
    }
}

// Quick usage example (uncomment to run locally)
/*
printValue("hello");
printValue(3.1415);
printEmployeeIn({ name: "Alice", language: "TS" });
printEmployeeIn({ name: "Bob", teamSize: 5 });
makeSound(new Dog());
makeSound(new Cat());
handleResponse({ status: "success", data: "ok" });
handleResponse({ status: "error", message: "bad" });
*/