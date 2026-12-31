// Extending interface
/**
 * You can create new interfaces by exteding existing ones, which allows you to build on previous structures without rewriting them.
 */

interface Person{
    name:string;
    age:number
}

interface Employee extends Person{
    employeeId:number;
}

let employee1:Employee={
    name:"Avinash",
    age:30,
    employeeId:1234
};

console.log(employee1)