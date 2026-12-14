const user = {
    username:"hitesh",
    price:999,

    welcomeMessage: function(){
        console.log(`${this.username} , welcome to website`)
      console.log(this)//is print the entire state i.e. current object
    }
       
}

user.welcomeMessage()
user.username = "sam"
user.welcomeMessage()

console.log(this) // this gives empty state i.e empty object{}

// this bs object ke aandar hi kaam karta hai normal funvtions ke aandar kaam nhi karta hai

function chai(){
    let username = "prachi"
    console.log(this.username)//give error
}

chai()

const chai = function(){
    let username = "prachi"
    console.log(this.username)
}

chai() // undefined

// arrow function
const chai = () => {
    let username = "prachi"
    console.log(this.username)
}
chai() // undefined

const addTwo = (num1,num2) => {
    return num1 + num2
}

console.log(addTwo(3,4))//7

//implecit return

const addthree = (num1,num2) => (num1+num2) // output ko parenthesis me wrap kar dena especially in object

addthree(3,4)//7
