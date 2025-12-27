// if


// const isUserLoggedIn = true
// const temprature = 41

// // if (temprature < 50) {
// //  console.log("less than 50");
    
// // }

// if (temprature === 50) {
//     console.log("true");
// }
// else {
//     console.log("false");
    
// }

// <, >, <=, >= , == , !=, ===, !==

// const score = 200

// if(score > 100) {
//     const power = "fly"
//     console.log(`User power: ${power}`);
    
// }


// const balance = 500

// if (balance > 300) console.log("true"),console.log("test");

// const balance = 1000

// if (balance < 500) {
//     console.log("less then 500");
    
// }
// else if (balance < 750) {
// console.log("less than 750");
    
// }
// else if (balance < 900) {
//     console.log("less then 900");
    
// }

// else {
//     console.log("less them 1200");
    
// }



const userLoggedIn = true
const debitCard = true
const userLoggedInFromGoogle = false
const userLoggedInFromEmail = true

if (userLoggedIn && debitCard) {
    console.log("Allow to buy items");
    
    
}

if (userLoggedInFromGoogle || userLoggedInFromEmail) {
    console.log("User Logged In");
    
    
}