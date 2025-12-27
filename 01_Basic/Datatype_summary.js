// Primitive

// 7 type : String, Number, Boolearn, null, undefined, Symbol, BigInt

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);

const bigNumber = 234456787665443322n



// Reference (Non Primitive)

// Array, Objects, Functions

const heros = ["shaktiman", "naagraj" , "doga"]
let myObj = {
    name : "Tanmoy",
    age : 22,
}

 const myFunction = function()
 {console.log("Hello");}

 console.log(typeof anotherId);



 // +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
 // Stack (Primitive), Heap (Non-Primitive)

 let Myname = "Tanmoy" 
 let anothername = Myname
 anothername = "Tatai"

 console.log(Myname);
 console.log(anothername);

 let userOne = {
    email : "user@google.com",
    upi : "user@ybl"
 }
 
 let userTwo = userOne

 userTwo.email = "Tanmoy@google.com"

 console.log(userOne.email);
 console.log(userTwo.email);
 
 
 