//agar function ke aandar function hai to this keyword global matlab bahar wale function ko refer karta hai 

//. window= {this = window}
// node = {}

function SetUsername(username){
    //complex DB calls
    this.username=username
    console.log("called")
}

function createUser(username, email, password){
    SetUsername.call(this,username)
    // call reference ko hold karke rakhta hai

    this.email=email
    this.password = password
}

const chai = new createUser("chai", "chai@fb.com", "123")
console.log(chai)