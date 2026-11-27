/*
You can Specify arrays of different types likke this
number[]
*/

function printNumbers(arr: number[]): void {
    arr.forEach((ele) => {
        console.log(ele*2);
    })
}

printNumbers([1,2,3,4]);

function saymyname(name: string, date: Date) {
    console.log(`Your name is ${name}, and todays date is ${date.toLocaleDateString()}`);
}

saymyname("Walter White", new Date);

// Object Types
/*
You can have optiopnal parameters
you have to use the '?' operatror
*/

function printCoordinates(
    pt: {
        x: number;
        y?: number;
    }
) {
    console.log(`X val ${pt.x.toString()}`)
    if(pt.y !== undefined) {
        console.log(`y val ${pt.y.toString()}`)
    }
}

printCoordinates({ x: 12});

// Type aliases
type id = number | string;
type employee = {
    emp_id: id;
    emp_name: string;
}

function printId(id: id){
    console.log(`Your Id is ${id}`);
}

function printEmpDetails(emp: employee) {
    console.log(`Employee ID: ${emp.emp_id} with name ${emp.emp_name}`);
}

let e1 = {
    emp_id: 121,
    emp_name: "Pradum Kumar",
}

printId(e1.emp_id);
printEmpDetails(e1);

// Interfaes
/*
Interface are like type aliases but with the power of extending
*/

interface Employee {
    id: number;
    name: string;
}

interface Manager extends Employee {
    department: string;
}

function getManagerDetails(manager: Manager){
    console.log(`${manager.name} works in ${manager.department} bearing the id ${manager.id}`);
}

const manager = {
    id: 1002,
    name: "Walter White",
    department: "Lab",
}

getManagerDetails(manager)