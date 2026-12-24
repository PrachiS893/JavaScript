let myName = "Prachi"

console.log(myName.length)// 6
myName = "Prachi     "
console.log(myName.length)// 11

// console.log(myName.trueLength) 
// ek aaisi method define kar do jisme actual length pata chale 

let myHeros = ["thor", "spiderman"]

let heroPower = {
    thor: "hammer",
    spiderman: "sling",
    getSpiderPower:function(){
        console.log(`Spidy power is ${this.spidderman}`)
    }
}

// agar hum object me hi koi method define karenge to sara array,string,function,object ... usko access kar payega
// kyuki string, array,function,object .... end of the day sb array hi hai

Object.prototype.hitesh = function(){
    console.log(`Prachi is present in all object`)
}

heroPower.hitesh()


myHeros.hitesh()


const User = {
    name:"chai",
    email: "chai@google.com"
}

const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
    __proto__: TeachingSupport // inherit all properites from TeachingSupport

}

Teacher.__proto__ = User
// yaha teacher user ki saari properties access kar sakta hai
// yahi inheritance hai


// Modern syntex
Object.setPrototypeOf(TeachingSupport, Teacher)
//teacher ko mila teachingsupport ka properties

let anotherUssername = "ChaiAurCode"

String.prototype.trueLength = function(){
    console.log(`${this}`)
    console.log(`True length is : ${this.trim().length}`)
}

anotherUssername.trueeLength()