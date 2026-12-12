// DataTypes are of two types : 1. Primitive 2. Non Primitive

/*
Primitive (call by value)

7 types : number, string, null, undefined, bigint, boolean, symbol

*/

/*
Non Primitive (call by refrence)

array, objects, functions

*/

const score = 200
const scoreValue = 100.6987890
const isLoggedIn = false
const outsideTemp = null

let email;

const id = Symbol('1234')
const anotherId = Symbol('1234')
// symbol ke aandar uniquely value store hota hai 

console.log(id === anotherId)


// array

let heroes = ["shaktiman", "naagraj" , "doga"]

// objects (objects ko curley brackets ke aandar define karte hai)

let myobj = {
    name: "prachi",
    age : 20
}

// function

const myFunc = function(){
    console.log("Hello World")
}

// to know the type of datatype we use typeof

console.log(typeof outsideTemp) // object

console.log(typeof myFunc) // function


/*

undefined => undefined
null => object
boolean => boolean
number => number
*/