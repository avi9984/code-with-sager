//Any- Allows a variable to hold any type. Use cautiously, as it disables type checking

let x: any = 1000;
x = "hellow world";
// x=true;
console.log(x.toUpperCase())
console.log(x)

// Unknown- Similar to any, but safer as it requires type checking before usage.

let y: unknown = "Hello World"
if (typeof y === "string")
    console.log("y", y.toUpperCase())

