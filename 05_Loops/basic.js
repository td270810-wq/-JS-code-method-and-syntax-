// for loop

// for (i = 0; i <= 10; i++) {
//     const element = i;
//     if (element == 5) {
//         console.log("5 is a best number");
        
        
//     }
//     console.log(element);
    
// }
    

for (let i = 1; i <= 10; i++) {
    // console.log(`Outer value : ${i}`);
    
    for (let j = 1; j <= 10; j++) {
        // console.log(`inner value : ${j} and Inner Value : ${i}`);
        // console.log(i + '*' + j + ' = ' + i*j);
        
        
    }
    
}

let myArr = [ "falsh", "batman", "superman"]
// console.log(myArr.length);

for (let i = 0; i < myArr.length; i++) {
    const element = myArr[i];
    // console.log(element);
    
    
}

// break and continue

// for (let i = 1; i <= 20; i++)  {
// if (i == 5) {
//     // console.log(`Detected : ${i}`);
//     console.log("Detected : 5");
//     break;
    
    
// }
//     console.log(`Value is : ${i}`);
    
    
// }
for (let i = 1; i <= 20; i++)  {
if (i == 5) {
    // console.log(`Detected : ${i}`);
    console.log("Detected : 5");
    continue;
    
    
}
    console.log(`Value is : ${i}`);
    
    
}