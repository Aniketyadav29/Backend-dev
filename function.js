
// Function:

function sum(a, b) {
    console.log(a + b)
}
sum(2, 3)


//Example:

function data(name) {
    console.log("Hey " + name + " you are the best!")
    console.log("Hey " + name + " you are the good!")
    console.log("Hey " + name + " you are the brave!")
    console.log("Hey " + name + " you are the Cute!")
}
data("Aniket")

// Exapmle :

function calculatemul(a, b, c) {
    // console.log(a * b * c)
    return a * b * c
}
result = calculatemul(2, 3, 423435523)
result1 = calculatemul(2, 3, 423432355)
result2 = calculatemul(2, 3, 42343525)
result3 = calculatemul(2, 3, 44234355)

console.log("The result of the calculatemul is ", result)
console.log("The result of the calculatemul is ", result1)
console.log("The result of the calculatemul is ", result2)
console.log("The result of the calculatemul is ", result3)

// we use " return keyword instead of console.log " to store the result in a new varriable .


// Example :(Default Parameter )

function def1(a, b, c = 3) {   // Here c is default value .
    return a * b * c
}
result = def1(2, 3)
console.log(result)


// Arrow Function:

const sum2 = (x, y) => {
    return x + y;
};

console.log(sum2(10, 20));






