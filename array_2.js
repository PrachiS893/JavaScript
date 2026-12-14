const marvelHeros = ["thor", "ironman", "spiderman"]
const dcHeros = ["superman", "flash", "batman"]

marvelHeros.push(dcHeros)//it will add the second array as one element in first array
console.log(marvelHeros)//it will change the original array
//["thor", "ironman", "spiderman", ["superman", "flash", "batman"]]

console.log(marvelHeros[3][1])//flash

const allHeros = marvelHeros.concat(dcHeros)//it will make a new array , it didnt make change in marvelHeros aeeay
console.log(allHeros)
//["thor", "ironman", "spiderman", "superman", "flash", "batman"]

//spread is used to spread elements
const all_new_heros = [...marvelHeros, ...dcHeros]
console.log(all_new_heros)
//["thor", "ironman", "spiderman", "superman", "flash", "batman"]

const another_array = [1,2,3,[4,5,6],7,[6,7,[4,5]]]

const real_another_array = another_array.flat(Infinity)
// it will open up all internal array in just one array
console.log(real_another_array)
//[1,2,3,4,5,6,7,6,7,4,5]

console.log(Array.isArray("Prachi"))//false
//hum pooch rahe hai ki kya ye array hai

console.log(Array.from("Prachi"))//['P','r','a','c','h','i']
// hum bol rahe hai ki isko array bana do

// dictionary se array banana muskil hai uss time empty array return karega ....humlog ko waha specify karna hoga ki keys ka ya values ka array bananan hai

console.log(Array.from({name:"Prachi"}))//[]

let score1=100
let score2=200
let score3=300

console.log(Array.of(score1,score2,score3))
//array from different elements
//[100,200,300]