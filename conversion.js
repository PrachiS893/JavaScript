let score = "33"

console.log(typeof score) //=> string
console.log(typeof(score)) //=> string

let value_in_number = Number(score)
console.log(typeof value_in_number) // => number

let a = null
let b = undefined
console.log(Number(a)) // => 0
console.log(Number(b)) // =>NaN

// convert to number
// "33" => 33
// "33abc" => NaN
// true => 1; false => 0


let isLoggedIn = 1

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn)

// convert to boolean
// 1 => true
// 0 => false
// (empty string) "" => false
// (non empty string) "prachi" => true

let somenumber = 33
let stringNumber = String(somenumber)
console.log(stringNumber)