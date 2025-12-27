function nums(num) {
     return num * 5
    //  console.log(num * 5);
     
}
nums.power = 3
console.log(nums(2));
console.log(nums.power);
console.log(nums.prototype);

// nums(2);

function createUser(username, score) {
    this.username = username;
    this.score = score
}

createUser.prototype.increment = function () {
    this.score++
    
}

createUser.prototype.printMe = function () {
    console.log(`price is ${this.score}`);
    
}

const chai = new createUser("chai", 25);
const coffie = createUser("coffie", 50);

chai.printMe()