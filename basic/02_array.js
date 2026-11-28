const marver_heroes = ["Thor","ironman","spiderman"]
const dc_heroes = ["superman","flash","batman"]

// marver_heroes.push(dc_heroes)
// console.log(marver_heroes);
// console.log(marver_heroes[3][0]);

// const array = marver_heroes.concat(dc_heroes)
// console.log(array);

const all_new_heroes = [...marver_heroes, ...dc_heroes]
// console.log(all_new_heroes);


const another_array = [1,2,3,[4,5,6],7,[6,7,[4,5]]]
const real_another_array = another_array.flat(Infinity)
// console.log(real_another_array);

console.log(Array.isArray("AKASH"));
console.log(Array.from("AKASH"));

console.log(Array.from({name: "AKASH"})) // it will give me an **** empty array ****

let score1 = 100; 
let score2 = 200;
let score3 = 300;

console.log(Array.of(score1,score2,score3));


