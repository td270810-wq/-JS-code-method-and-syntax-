// const userEmail = "tan@123"

// if (userEmail) {
//     console.log("Got user Email");
    
// } else {
//     console.log("User don't have user Email");
    
// } 
// const userEmail = ""

// if (userEmail) {
//     console.log("Got user Email");
    
// } else {
//     console.log("User don't have user Email");
    
// } 
const userEmail = []

if (userEmail) {
    console.log("Got user Email");
    
} else {
    console.log("User don't have user Email");
    
} 

// falsy values
// false , 0, -0, BigInt 0n, "", null, undefined, NaN

// truthy Values
// "0", 'false', " ", [], {}, function(){}

// if (userEmail.length === 0) {
//     console.log("array is empty");
    
    
// }

const emptyObt = {}

if (Object.keys(emptyObt).length === 0) {
    console.log("Object is empty");
}

// Nullish Coalescing Operator (??) : null & undefineds

let value;
// value = 5 ?? 10
// value = null ?? 20
// value = undefined ?? 30
value = null ?? 10 ?? 30



console.log(value);

// Terniary Operator

//condition ? true : false

const price = 100

price <= 80 ? console.log("less than 80") : console.log("more than 80");


