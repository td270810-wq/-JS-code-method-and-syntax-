// let MyName = "Tanmoy     "
// let MyfbName = "Devil     "                                               

// console.log(MyName.trueLength);

let myHero = ["thor", "spiderman"];

let heroPower = {
    thor : "hammer",
    spiderman : "siling",

getSpiderPower : function(){
console.log(`Spidy power is ${this.spiderman}`);
  }


}

Object.prototype.tanmoy = function(){
    console.log(`tanmoy is present in all object`);
    
}

Array.prototype.heyTanmoy = function(){
    console.log(`Tanmoy says hello`);
    
}

// heroPower.tanmoy();
// myHero.tanmoy()
// myHero.heyTanmoy()
// heroPower.heyTanmoy


// inheritance

const User = {
    name : "Tanmoy",
    email : "tan@123"
}

const Teacher = {
    makeVideo : true
}

const TeachingSupport = {
    IsAvailble : false
}

const TASupport = {
    makeAssignment : 'JS assignment',
    fullTime: true,
    __proto__ : TeachingSupport
}

Teacher.__proto__ = User


// modern syntax
Object.setPrototypeOf(TeachingSupport, Teacher)

let anotherUsername = "tanmoy     "

String.prototype.trueLength = function(){
console.log(`${this}`);
console.log(`True length is : ${this.trim().length}`);
}
anotherUsername.trueLength()
"JS".trueLength()
"python".trueLength()
