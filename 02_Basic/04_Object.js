const tinderUser = new Object()
const tinderUser2 = {}

tinderUser.id = "123abc"
tinderUser.name = "Tanmoy"
tinderUser.isloggedIn = false

// console.log(tinderUser);

const regularUser = {
    email : "some@google.com",
    fullname : {
        userfullname  : {
            firstname : "Tanmoy",
            lastname : "Das"
        }
    }

}

// console.log(regularUser.fullname.userfullname.lastname);

const obj1 = {1: "a", 2:"b"}
const obj2 = {3: "c", 4:"d"}

// const obj3 = {obj1, obj2}
// const obj3 = Object.assign(obj1 , obj2)
// const obj3 = Object.assign({}, obj1 , obj2)
const obj3 = {...obj1, ...obj2}

// console.log(obj3);

const USer = [
    {
        id : 23,
        email : "t@gamil.com"

    },

     {
        id : 2,
        email : "t@gamil.com"

    },

     {
        id : 43,
        email : "t@gamil.com"

    },

]

// console.log(USer[0].id);
 

console.log(tinderUser);

console.log(Object.keys(tinderUser));
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser));

console.log(tinderUser.hasOwnProperty('isloggedIn'));
console.log(tinderUser.hasOwnProperty('loggedIn'));

