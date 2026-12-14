// object banane ke 2 tarike hai 1. literal 2. constructor
// agar constructor se banega to singelton banega
// agar literal se banega to non singelton banega
// object constructor  => object.create
// object literal => const jsuser ={}

const mySym = Symbol("key1")

const JsUser = {
    name: "Prachi",
    "full name": "Prachi Shandilya",
    [mySym]: "key1",
    age:20,
    location : "Dhanbad",
    email : "prachi@google.com",
    isLoggedIn : false,
    lastLoginDays: ["monday","saturday"]
}

console.log(JsUser.email)
console.log(JsUser["email"])
console.log(JsUser["full name"])
console.log(JsUser[mySym])

JsUser.email = "prachi@chatgpt.com"
// we can change our object things

Object.freeze(JsUser) 
// it freezes the object, now we cannot change anything

JsUser.email = "prachi@microsoft.com"// but it didnt get updated

JsUser.greeting = function(){
    console.log("Hello JS user");
}
JsUser.greetingTwo = function(){
    console.log(`Hello JS User, ${this.name}`);
}

console.log(JsUser.greeting())
console.log(JsUser.greetingTwo())