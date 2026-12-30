// .Interfaces in TypeScript
/**
 * Interfaces in typescript are like blueprints that define the structure of an object. They allow you to specify what properties and methods an object should have, along with their types. Infterfaces ensure that objects follow a certain structure, helping to catch errors and making your code more predictable.
 */

interface mystructure{
    name:string,
    email:string,
    mobile_no:number,
    rollno:number,
    status:boolean
}

let x:mystructure={
    name:"avinash",
    email:"avi",
    mobile_no:1232,
    rollno:1,
    status:true
}
console.log(x);








