const user = {
    username: "prachi",
    loginCount: 8,
    signedIn: true,

    getUserDetails: function(){
        console.log("Got user details from database")
        console.log(`Username: ${this.username}`)
    }

}

console.log(user.username)
console.log(user.getUserDetails())
console.log(this) // {}=>empty object
//**********Constructor********** */
function User(username, loginCount, isLoggedIn){
    this.username = username
    this.loginCount = loginCount
    this.isLoggedIn = isLoggedIn

    return this
}


const userOne = new User("Prachi", 12, true)
const userTwo = new User("ChaiAurCode", 11, false)

console.log(userOne)// this get overwrite by userTwo value

// so we use new keyword to create new instances

console.log(userOne.constructor) //[Function:User]
