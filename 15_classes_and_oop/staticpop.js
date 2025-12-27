class User {
    constructor(username) {
        this.username = username;
    }
    logMe(){
        console.log(`USER : ${this.username}`);
        
    }
    
     static createId(){
        return `1234`
    }
}

const code = new User ('Tanmoy')
// console.log(code.createId())
console.log(code);

class Teacher extends User (){
    constructor(username, email){
        super(username)
        this.email = email
    }
}

const iphone = new Teacher ("iphoene", "iphone@123")
// console.log(iphone);
logMe();
