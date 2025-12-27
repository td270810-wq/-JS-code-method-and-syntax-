// const promiseOne = new Promise( (resolve,reject) => {
// // Do a async task
// // DB calls, cryptography, network
// setTimeout(function(){
//     console.log("Async task is complete");
//     resolve()
//     }, 1000)
// })

// promiseOne.then(function(){
//     console.log("promise consumed");
    
// })

// new Promise(function(resolve, reject){
//     setTimeout(function(){
//         console.log("async task two");
//         resolve();
        
//     }, 1000)
// }).then(function(){
//     console.log("async two resolved");
    
// })

const promiseThree = new Promise((resolve, reject) => {
setTimeout(() => {
resolve({username : "Tanmoy", 
        email : "td@123.com"})
}, 1000)
})

promiseThree.then((user) => {
console.log(user);

})

const promiseFour = new Promise((resolve, reject) => {
    setTimeout(() => {
        let error = false
        if(!error){
                resolve({username : "Tanmoy",
                        password : "12345"}) 
                 } else {
                        reject('ERROR : Something was going wrong')
                }
    }, 1000)
})

promiseFour.then((user) => {
console.log(user);
return user.password

}).then((password)=> {
   console.log(password);
   
}).catch((error) => {
 console.log(error);
 
}).finally(() => {
        console.log("DONE");
        
});


const promiseFive =  new Promise((resolve, reject) => {
      setTimeout(() => {
        let error = true
        if(!error){
                resolve({username : "JS",
                        password : "1234567"}) 
                 } else {
                        reject('ERROR : JS went wrong')
                }
    }, 1000)
});

async function consumePromiseFive() {
//        const response = await promiseFive
//        console.log(response);
 
try {
      const response =  await promiseFive
        console.log(response);
        
        
} catch (error) {
        console.log(error);
        
}
       
}
consumePromiseFive();

// async function getAllUser() {
//      try {
//         const response = await  fetch('https://jsonplaceholder.typicode.com/users')
//      const date = await response.json();
//      console.log(date);
     
//      } catch (error) {
//         console.log(error);
        
//      }
// }

// getAllUser();

fetch('https://jsonplaceholder.typicode.com/users')
.then((response) => {
         return response.json()

})
.then((data) => {
        console.log(data);
        
})
.catch((error) => console.log(error));
 