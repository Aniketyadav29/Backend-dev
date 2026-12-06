console.log("Hello World")
console.log("Hello Node.js world")
console.log("It's me Aniket")


// Conditional Statements :

let age = 23

if (age > 18) {
    console.log("You can drive .")
}
else {
    console.log("You can't drive.")
}

// Example 2:

// else if (ladder) Condition:

let age1 = 17
let grace = 1
console.log()
if (age1 + grace > 18) {

    console.log("You can drive .")
}
else if (age1 + grace == 18) {
    console.log("Are you kidding .")
}

else {
    console.log("You can't drive.")
}

// Ternory operator :


let a = 6
let b = 8

let c = (a > b) ? (a - b) : (b - a)
console.log(c)



// It translate :
// if (a > b) {
//     console.log(a - b)
// }
// else {
//     console.log((b - a))
// }


console.log("I am tutorial on Loops.")

// For Loop:

for (i = 1; i <= 100; i++) {
    console.log(i)
}

// For in Loop:

let student = {
    Name: "Aniket",
    Age: 22,
    Cgpa: 9.1

}

for (let key in student) {
    console.log(key, student[key])
}


// For of Loop :

let fruits = ["Apple", "Banana", "Mango", "Litchi"]

for (let fruit of fruits) {
    console.log(fruit)
}

// Example No.2:

for (const c of "Aniket") {
    console.log(c)
}

// While loop:

let j = 1
while (j < 101) {
    console.log(j)
    j++
}


// do while Loop:

let p = 1;

do {
    console.log(p);
    p++;
}
while (p <= 5);


// Example No.2:

let e = 12

do {
    console.log(e)
    e = e + 2
}
while (e <= 101)










