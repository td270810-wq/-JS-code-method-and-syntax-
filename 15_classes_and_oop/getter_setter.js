


class Uder {
    constructor(email, password) {
        this.email = email;
        this.password = password;
    }
    get email(){
        return this._email.toUpperCase()
    }
    set email(value){
        this._email = value
    }

    get password(){
        return (`${this._password}tanmoy`);
    }
    set password(value){
        this._password = value
    }   
}
const code =  new Uder ("td@123", "23455");
console.log(code.email);
