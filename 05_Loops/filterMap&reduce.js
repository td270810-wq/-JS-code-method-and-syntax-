// const coding = ["js", "ruby", "java", "python", "cpp"]

// const values = coding.forEach ( (items) => {
// console.log(items);
// return

// })

// console.log(values);

// const myNum = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// const newNum = myNum.filter( (num) => num > 4)
// const newNum = myNum.filter( (num) => { 
//    return num > 4
// } )

// const newNum = []

// myNum.forEach ( (num) => {
// if (num > 4) {
//     newNum.push(num)
// }
// } )

// console.log(newNum);

// MAP

// const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// // const newNums =myNums.map ( (num) => {
// //   return num + 10
// //  })

// const newNums = myNums
// .map( (num) => num * 10 )
// .map( (num) => num + 1 )
// .filter ( (num) => num >=40 )

// console.log(newNums);

// REDUCE

// const myNums = [1, 2, 3]

// const myTotal = myNums.reduce (function(acc, curval) {
//     console.log(`acc : ${acc} and curval : ${curval}`);
    
//     return acc + curval
// },0)
    
// console.log(myTotal);


// const myNum = [ 1, 2, 3 ,4, 5, 6]

//  const Total = myNum.reduce( (acc, curval) => acc + curval, 0)

//  console.log(Total);

const shoppingCart = [
    {
        itemName : "js course",
        price : 2999
    },
    {
        itemName : "python course",
        price : 999
    },
    {
        itemName : "App Dev course",
        price : 4999
    },
    {
        itemName : "data science course",
        price : 12999
    }
]
 
//  const Total = shoppingCart.reduce ( ( acc, item) => acc + item.price,0 )

 const Total = shoppingCart.reduce( (acc, item) => {

console.log(` Total ${acc} and bill ${item.price}`);
    return acc + item.price
},0)

 console.log(Total);
 