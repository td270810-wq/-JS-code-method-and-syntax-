const name = "Tanmoy"
const repoCount = 100

// console.log( name + repoCount + " Value");

console.log(`Hello my name is ${name} and my repoCount is ${repoCount}`);

const gameName = new String('Devil-dc-com')
console.log(gameName[0]);
console.log(gameName.__proto__);

 console.log(gameName.length);
 console.log(gameName.toUpperCase());
 console.log(gameName.charAt(2));
 console.log(gameName.indexOf('i'));

 const newString = gameName.substring(0 ,2)
 console.log(newString);
 

const anotherString = gameName.slice(-5, 4)
console.log(anotherString);

const newStringOne = "     Tanmoy     "

console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://tanmoy.com/tanmoy%10Das"
console.log(url.replace('%10','-'));

console.log(url.includes('tanmoy'));
console.log(url.includes('Lol'));

console.log(gameName.split('-'));



 

