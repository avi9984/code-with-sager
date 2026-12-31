//Union Types
/**
 * Union types in typescript allow a variable to hold more than one type of value. This is useful when a variable can be one of several types, giving you flexibility while still enforcing type safety.
 */

let value: string | number = 1000
value = "apple"
// console.log(value)

interface Cat {
    name: string,
    email: string,
    mob: number
}

interface Dog {
    name: string,
    email: string,
    pass: string
}

let x: Cat | Dog={
    name:"avi",
    email:"avi",
    pass:"13"
}
console.log(x)