console.log(1 > 2)
console.log(1 < 2)
console.log(1 == 2)
console.log(1 != 2)
console.log(1 >= 2)
console.log(1 <= 2)

// comparision of same datatype is easy 
// but comparision of different datatype is difficult

console.log("2" > 1) // true
console.log("02" > 1) // true

// during comparision the comparision symbols (> , < , >= , <=) convert null to a number i.e. 0
// whereas equality check (==) don't do it 
 

console.log(null > 0) // false
console.log(null == 0) // false
console.log(null >= 0) // true


console.log(undefined > 0) // false
console.log(undefined == 0) //false
console.log(undefined < 0) //false

// === (strict check) it check number as well as datatype

console.log("2" == 2) // true
console.log("2" === 2) // false