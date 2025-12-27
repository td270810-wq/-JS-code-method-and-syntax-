class User {
  constructor(username) {
    this.Username = username;
  }
  logMe() {
    console.log(`USERNAME is: ${this.Username}`);
  }
}

class Teacher extends User {
  constructor(username, password, email) {
    super(username);
    this.password = password
    this.email = email
  }
addCourse(){
    console.log(`A new course was added by ${this.Username}`);
    
}

}

const td = new Teacher ("Tanmoy", "td@123", "123456")
// console.log(td);
td.addCourse()
td.logMe()

const code = new User ("code")
code.logMe()

console.log(td === code);
console.log(td instanceof Teacher);
console.log(td instanceof User);

