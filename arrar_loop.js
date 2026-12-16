// for of

// ["", "",""] (array ke aandar string hai)
// [{},{},{}] (array ke aandar object hai)

const arr = [1,2,3,4,5]

for (const i of arr){
    console.log(i)
}

const greetings = "Hello World!"

for(const i of greetings){
    console.log(`Each char is ${i}`)
}

const map = new Map()

map.set('In', "India")
map.set('USA', "United States of America")
map.set('Fr', "France")
map.set('In', "India")

console.log(map)
// map me order same rehata hai
// jis order me enter karte hai

// foor destructuring we have 

for(const [key,value] of map){
    console.log(key, ":-", value);
}

const myObject = {
    game1 : 'NFS',
    game2 : "Spiderman"
}

for (const[key,value] of myObject){
    console.log(key, ':-', value);
}
// this will give error as this is not iteratable

// so for of is applicable for object soo, here we use for in loop



// for in


const myobj = {
    js : "javascript",
    cpp: "C++",
    rb: "ruby",
    swift: "swift by apple"
}

for (const key in myobj){
    console.log(`${key} shortcut is for ${myobj[key]}`)
}


const programming = ["js", "rb", "py", "java", "cpp"]

for(const key in programming) {
    console.log(programming[key])
}
// here key give index of array

// map is not iteratable so we cant use for in or map

