let arr = [1, 2, 3, 4, 5, 6]
console.log(arr)

// Push Operation:

arr.push("Harry")
console.log(arr)

// pop Operation:

arr.pop()
console.log(arr)

// Delete operation:

// delete arr[2]
// console.log(arr)


// Concat Operation:

let arr1 = [1, 2, 3, 4];
let arr2 = [5, 6, 7, 8];
let arr3 = [9, 10, 11, 13];

let arr4 = arr1.concat(arr2, arr3);

console.log(arr4);
console.log(arr4.length);
console.log(arr1.splice(2, 3))

arr4.sort()
console.log(arr4)


// to print the numbers in the ascendig order .

arr4.sort((a, b) => a - b);

console.log(arr4);

// to print the in the descending order :

arr4.sort((a, b) => b - a);

console.log(arr4);



let a = [1, 23, 45, 7, 85, 3]
// a.forEach((value, index, arr) => {
//     console.log(value, index, arr)
// })


// map :

let newarr = a.map((e) => {
    return e ** 2

})
console.log(newarr)


// reduce :

let arr8 = [1, 2, 3, 4, 6, 7, 8]
const red = ((a, b) => {
    return a * b
})

console.log(arr8.reduce(red))


//  write a program to print the factorial of a number .

let num = prompt("Enter your Number : ")
let factorial = 1

for (let i = 1; i <= num; i++) {
    factorial = factorial * i
}
console.log("the factorial of num is : ", factorial)