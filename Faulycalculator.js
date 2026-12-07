// Create a faulty calculator using JS.

/*
this faulty calculator does this following :

1. it takes two input from the user .
2 . it perform the operation as folows:

+   ---->  -
*   ---->  +
-   ---->  /
/   ---->  *


*/

// It performs wrong operation 10% of time .

let random = Math.random();

let a = Number(prompt("Enter first number"));
let b = Number(prompt("Enter second number"));

let op = prompt("Enter operator (+, -, *, /)");

let result;

if (random < 0.1) {
    if (op == "+") result = a - b;
    else if (op == "*") result = a + b;
    else if (op == "-") result = a / b;
    else if (op == "/") result = a * b;
}
else {
    if (op == "+") result = a + b;
    else if (op == "*") result = a * b;
    else if (op == "-") result = a - b;
    else if (op == "/") result = a / b;
}

console.log("Result:", result);