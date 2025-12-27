const user = {
    username : "Tanmoy",
    price : 999,

    welcomeMessage : function (){
        console.log(`${this.username} , welcome to website`);
        // console.log(this);
        
    }
}

// user.welcomeMessage()
// user.username = "RAm"
// user.welcomeMessage()

// console.log(this);

// function js() {
//    let username = "Tanmoy"
    //   console.log(this.username);
// }
// js()
      
// const js = function (){
//      let username = "tanmoy"
//     console.log(this.username);
    

// }

// js()

// arrow funtion
      
// const js = () => {
//      let username = "tanmoy"
//     console.log(this);
    

// }

// js()

//  const addTwo = (num1,num2) => {
//    return num1 + num2
 
    

// }

// console.log(addTwo(23,4));



//  const addTwo = (num1,num2) =>  num1 + num2
//  const addTwo = (num1,num2) =>  (num1 + num2)
 const addTwo = (num1,num2) =>  ({username: "Tanmoy"})
 
// console.log(addTwo(23,4));

