function sayMyName(){
    console.log("P");
    console.log("R");
    console.log("A");
    console.log("C");
    console.log("H");
    console.log("I");
}

sayMyName()

function addTwoNumbers(number1,number2){
    let result = number1+number2
    return result
}

const result = addTwoNumbers(3,5)

console.log("Result: ",result)

//agar kuch username input me nhi hai to by default usko sam le lenge


function loginUserMessage(username="sam"){
    return `$(username) just logged in`
}

console.log(loginUserMessage("Prachi"))

// rest operator is used to pass multiple elements in parameter

function calculateCartPrice(...num1){
    return num1
}
// it return array of all num1

console.log(calculateCartPrice(200,400,500))
//[200,400,500]

function calculatePrice(val1,val2,...num1){
    return num1
}

console.log(calculatePrice(200,400,500,20000))
//[500,2000]

const user = {
    username:"Prachi",
    price:199
}

function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`)

}

handleObject(user)

handleObject({
    username: "sam",
    price:399
})

const myNewArray =[200,400,100,600]

function returnSecondValue(getArray){
    return getArray[1]
}

console.log(returnSecondValue(myNewArray))

console.log(returnSecondValue([200,400,100,600]))

