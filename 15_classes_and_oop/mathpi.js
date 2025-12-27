const descripter = Object.getOwnPropertyDescriptor(Math, "PI");

// console.log(descripter);

const coffe = {
    type : "Milk",
    price : 300,
    Isavailble : true,

    orderChai : function () {
        console.log("coffie is not available");
        
    }
}

console.log(Object.getOwnPropertyDescriptor(coffe, "type"));

Object.defineProperty(coffe, 'type', {
    // writable: false,
    enumerable: false

})
console.log(Object.getOwnPropertyDescriptor(coffe, "type"));

for (const [key, value] of Object.entries(coffe)) {
    if (typeof value != 'function') {
          console.log(`${key} : ${value}`);
    }
  
    
}





