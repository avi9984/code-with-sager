// Classes are a blueprint for creating objects. They encapsulate data behavior together, making code more organized and reusable. TypeScript enhances classes from JavaScript by introducing access modifiers to control the visibility of properties and methods.

class Cars {
    tiers: string
    engine: string
    door: string
    color: string
    seat: number

    constructor(tiers: string, engine: string, door: string, color: string, seat: number) {
        this.tiers = tiers
        this.engine = engine
        this.door = door
        this.color = color
        this.seat = seat
    }

    fun(a:number,b:number):number{
        console.log("values is a",a)
        console.log("values is b",b)
        return a+b
    }
}

let creata = new Cars("MRF", "1.5 petrol", "left right", "green", 4)

console.log(creata)

let sum=creata.fun(10,10)
console.log(sum)
