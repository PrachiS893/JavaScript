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

