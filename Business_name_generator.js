// create a business name generator by combining list of adjective + shop name and another words .

// without using arrays :


let random = Math.floor(Math.random() * 3) + 1;

// JavaScript     	Meaning
// Array []     	Stores multiple values
// Math.random()	Generates a random number between 0 and 1
// Math.floor()	    Rounds down to the nearest integer
// .length	        Returns the number of elements
// array[index]	    Accesses an array element

// Adjectives
let adjective;

if (random == 1) {
    adjective = "Crazy";
} else if (random == 2) {
    adjective = "Amazing";
} else {
    adjective = "Fire";
}

// Shop Names
random = Math.floor(Math.random() * 3) + 1;

let shopName;

if (random == 1) {
    shopName = "Engine";
} else if (random == 2) {
    shopName = "Foods";
} else {
    shopName = "Garments";
}

// Another Word
random = Math.floor(Math.random() * 3) + 1;

let anotherWord;

if (random == 1) {
    anotherWord = "Bros";
} else if (random == 2) {
    anotherWord = "Limited";
} else {
    anotherWord = "Hub";
}

// Generate Business Name
// console.log("Your Business Name is: " +
//     adjective + " " + shopName + " " + anotherWord);

console.log(`Your Business Name  is ${adjective} ${shopName} ${anotherWord} `)



// with using arrays :


// Business Name Generator

// let adjectives = ["Crazy", "Amazing", "Fire"];

// let shopName = ["Engine", "Foods", "Garments"];

// let anotherWord = ["Bros", "Limited", "Hub"];

// // Generate random indexes
// let random1 = Math.floor(Math.random() * adjectives.length);
// let random2 = Math.floor(Math.random() * shopName.length);
// let random3 = Math.floor(Math.random() * anotherWord.length);

// // Generate business name
// let businessName = adjectives[random1] + " " +
//                    shopName[random2] + " " +
//                    anotherWord[random3];

// // Display result
// console.log("Your Business Name is: " + businessName);

