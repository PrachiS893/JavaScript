const tinderUser = new Object() // created singelton object
const tinderuser = {} // created non singelton object

tinderuser.id = "123abc"
tinderuser.name = "Sammy"
tinderuser.isLoggedIn = false

const regularUser = {
    email : "some@gmail.com",
    fullname : {
        firstname: "prachi",
        lastname: "shandilya"
    }
}

console.log(regularUser.fullname.firstname)

const obj1 = {1:"a", 2:"b"}
const obj2 = {3:"a", 2:"b"}
const obj3 = Object.assign({}, obj1,obj2)
// all elements of obj1 ,obj2 get stored in {} this 

// or simply use spread 
const obj4 = {...obj1,...obj2}
// obj3==obj4

console.log(Object.keys(tinderuser))//['id','name','isLoggedIn']
// it return array of all keys

console.log(Object.values(tinderuser))
// it return array of all values

console.log(Object.entries(tinderuser))
//convert all key value pair in array i.e. array ke aandar array hai
//[['id','123abc'],['name','Sammy'],['isLoggedIn',false]]

console.log(tinderuser.hasOwnProperty('isLoggedIn'))//true
//used to ask ki kya ye key exist karti hai ya nhi

