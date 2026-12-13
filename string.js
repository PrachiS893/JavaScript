const name = "Prachi"
const repoCount = 50

console.log(name + repoCount + " value") 
// this is not very good way to write sentences but we use ``

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`)

const gameName = new String("PrachiSh")
// store string as an object not as an array 
// i.e. it provide index to each letter 

console.log(gameName[0]) //P

console.log(gameName.__proto__)

console.log(gameName.length)// tell the length of string
console.log(gameName.toUpperCase())// convert all letters of string to uppercase

console.log(gameName.charAt(3)) // tells the character at that index
console.log(gameName.indexOf('c')) // tells the index of that character

const newString = gameName.substring(0,4)// Prac // cant take negative number as input
console.log(newString)

const anotherString = gameName.slice(-8,4)// can take negative number as input
console.log(anotherString)

// trim used to remove extra spaces from string

const newStringOne = "   prachi   "
console.log(newStringOne)
console.log(newStringOne.trim())

// replace is used to replace anything 

const url = "https://prachi.com/prachi%20shandilya"

console.log(url.replace('%20', '-'))
 
console.log(url.includes('prachi'))//true
console.log(url.includes('sundar'))//false

// we can convert string to array by using split and giving a parameter 

const game = "prachi-shandilya-dot-com"
console.log(game.split('-'));