// for of

// ["", "", ""]
// [{}, {}, {}]

const arr = [1, 2, 3,4 ,5]
for (const num of arr) {
    // console.log(num);
    
    
}

const greetings = "Hello World"

for (const greet of greetings) {
    // console.log(`Each char is :${greet}`);
    
    
}

// Maps

const maps = new Map()
maps.set ("IN", "India")
maps.set ("USA", "United State of America")
maps.set ("FR", "France")

// console.log(maps);

for (const [key, values] of maps) {
    console.log(key, ':-', values);
    
}

const myObj =  {
    'game1': 'NFS',
    'game2': 'COD'
}


// for (const  [key, values] of myObj) {
//     console.log(key, ':-', values);
    
// }