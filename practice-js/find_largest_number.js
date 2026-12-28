//Write a function to find the largest number in array

function largest(arr) {

    let max = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max
}
console.log(largest([10, 5, 15, 2, 30]));

//? Write a function to find the smallest number in the array

function smallest(arr) {

    let min = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
    }
    return min;
}
console.log(smallest([10, 5, 15, 2, 30]));

