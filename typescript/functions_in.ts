// Interface for Functions
/**
 * Interfaces can also be used to define the structure of functions, including the parameters and return type.
 */

const myAnimeFunc = (arr: Array<any>, letth: number): any => {
    console.log(arr, letth)
}
myAnimeFunc([1, 2, 3, 4, 5], 10)