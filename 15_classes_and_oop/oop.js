const user = {
      username : "Tanmoy",
      loginCount : 8,    
      signIN : true,

      getUserDetails : function(){
        // console.log("Got user details from Database");
        // console.log(`Username : ${this.username}`);
        // console.log(this);
        
        
        
      }
}

// console.log(user.loginCount);
// console.log(user.getUserDetails());
// console.log(this);


function User(username, loginCount, isLoggedIn) {
   this.username = username
    this.loginCount = loginCount
    this.isLoggedIn = isLoggedIn

    this.greetig = function () {
        console.log(`Welcome ${this.username}`);
        
        
    }
    return this
}

const UserOne = new User("Tanmoy", 12, true);
const UserTwo = new User("Das", 23, false);



// console.log(UserOne);
// console.log(UserTwo);
console.log(UserOne.constructor);

