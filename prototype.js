const newHeros = ["hulk", "spiderman"]

//prototype give access to this keyword

// array -----> object ------> null
// string ------>object ------> null

// so jo properties object ke pass hai wo array or string ke pass bhi hai

// function , function bhi hai or object bhi hai

function multipleBy5(num){
    return num*5
}

multipleBy5.power = 2

console.log(multipleBy5(5)) // 25
console.log(multipleBy5.power) // 2

console.log(multipleBy5.prototype) // {}

function createUser(username,score){
    this.username = username
    this.score = score
}

//humlog prototype me khud ke methods daal sakte hai

createUser.prototype.increment = function(){
    this.score++
}

createUser.prototype.printMe = function(){
    console.log(`Price is $(this.score)`)
}

const chai = new createUser("chai", 25)
const tea = new createUser("tea", 250)

// this is liye lagate hai taki jo bulaye bs ussi ka score badhaye

chai.printMe()