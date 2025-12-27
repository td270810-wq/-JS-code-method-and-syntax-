const marvel_heros = ["thor", "hulk", "spiderman"]
const DC_heros = ["superman", "batman", "Flash"]

// marvel_heros.push(DC_heros)

// console.log(marvel_heros);
// console.log(marvel_heros[3][2]);

//  const All_heros = marvel_heros.concat(DC_heros)
// console.log(All_heros);

const all_new_heros = [...marvel_heros, ...DC_heros]
// console.log(all_new_heros);

const another_arr = [1, 2, 3, 4, [5,6], 7, [8,9, [10,11,12]]]
const real_another_arr = another_arr.flat(Infinity)

console.log(real_another_arr);



console.log(Array.isArray("Tanmoy"));
console.log(Array.from("Tanmoy"));
console.log(Array.from({name:"Tanmoy"}));

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3));


