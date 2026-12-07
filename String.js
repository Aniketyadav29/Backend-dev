console.log("This is a String Tutorial.")


let a = "Aniket"
console.log(a[0])
console.log(a[1])
console.log(a[2])
console.log(a[3])
console.log(a[4])
// console.log(a[5])  # gives Undefined 


console.log(a.length)



// ****************String Methods **************

let b = "Harry"
console.log(b.toUpperCase())
console.log(b.toLowerCase())
console.log(b.slice(1, 4))
console.log(b.slice(1))
console.log(b.replace("Ha", "An")) // "Anrry" 
console.log(b.replace("Ha", "77"))
console.log(b.concat(a))
console.log(b.concat(a, "Anupam"))




// Template latrals:

let real_name = "Aniket"
let friend = "Anupam"

console.log(`my name is ${real_name} and my friend name is ${friend}`)


