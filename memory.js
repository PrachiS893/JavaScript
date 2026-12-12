// memory are of two types 1. stack 2. heap

// stack(primitive) 
// heaap (non primitive)

let myYouTubename = "prachidotcom"

let anothername = myYouTubename

anothername = "chaiaurcode"

console.log(myYouTubename)
console.log(anothername)

let userone ={
    email: "user@gmail.com",
    upi: "user@ybl"
}

let usertwo = userone

usertwo.email ="prachi@gmail.com"

console.log(userone.email)
console.log(usertwo.email)