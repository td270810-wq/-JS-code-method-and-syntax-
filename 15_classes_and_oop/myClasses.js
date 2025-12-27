// // ES6

// class User {
//   constructeor(username, email, password) {
//     this.username = username;
//     this.email = email;
//     this.password = password;
//   }

//   encryptPassword() {
//     return `${this.password}abc`;
//   }
//   changeusername() {
//     return `${this.username.toUpperCase()}`;
//   }
// }

// const tan = new User("Tanmoy", "td@123", 1234);

// console.log(tan.encryptPassword());
// console.log(tan.changeusername());

// behind the scene

function User(username, email, password) {
  this.username = username;
  this.email = email;
  this.password = password;
}

User.prototype.encryptPassword = function () {
  return `${this.password}abc`;
};

User.prototype.changeusername = function () {
  return `${this.username.toUpperCase()}`;
};

const tan = new User("Tanmoy", "td@123", 1234);

console.log(tan.encryptPassword());
console.log(tan.changeusername());
