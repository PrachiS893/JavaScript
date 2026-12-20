const score =400
console.log(score)

const balance = new Number(100)
console.log(balance)// [Number:100]

console.log(balance.toString())//change number to string
//also we can apply properties of string

console.log(balance.toString().length)
console.log(balance.toFixed(1))// decimal ke baad kitne values tk dekhna hai

const otherNumber = 123.8966

console.log(otherNumber.toPrecision(3))//kitna bhi bada number ko 3 number me precise karke de dega
// 124

const hundreds = 1000000
console.log(hundreds.toLocaleString('en-IN'))
// use to put commas between numbers i.e. 10,00,000


//************MATHS*****************//



console.log(Math) // it is an object which provide some properties
console.log(Math.abs(-4))//4
//use to find absolute of any number

console.log(Math.round(4.4))//4
console.log(Math.round(4.6))//5
//use to round off any value

console.log(Math.ceil(4.2))//5
//use to find just highest integer

console.log(Math.floor(4.9))//4
//use to find just lower integer

console.log(Math.min(4,2,5,8))//2
//use to find minimum element from an array

console.log(Math.max(4,3,6,8,9))//9
// use to find maximum element from an array

console.log(Math.random());
//it give value between 0 and 1

console.log((Math.random()*10)+1)
console.log(Math.floor(Math.round()*10)+1);

const min =10
const max = 20

console.log(Math.floor(Math.random()*(max-min+1))+min)
