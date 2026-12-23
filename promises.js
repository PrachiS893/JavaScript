const promiseOne = new Promise(function(resolve,reject){
    // Do an async task
    //DB calls, cryptography, network
    setTimeout(function(){
        console.log('Async task is completed')
        resolve()
    }, 1000)
})
// 1. promise created (above)
// 2. promise consume

promiseOne.then(function(){
    console.log("Prommise Consumed")
})
// .then is connected with resolve

new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log("Async task 2")
        resolve()
    }, 1000)
}).then(function(){
    console.log("Async 2 resolved")
})

// resolve ke aandar ka data then ke pass chala jata hai
//Generally resolve ke aandar object hi pass karenge but humlog kuch bhi pass kar sakte hai


const promiseThree = new Promise(function(resolve,reject){
    setTimeout(function(){
        resolve({username: "Chai", email: "chai@example.com"})
    }, 1000)
})

promiseThree.then(function(user){
    console.log(user)

})

// agar resolve hui to .then ke aandar value aayegi 
// agar reject hui to .catch ke aandar value jayega

const promiseFour = new Promise(function(resolve,reject){
    setTimeout(function(){
        let error = true
        if(!error){
            resolve({username: "hitesh", password:"123"})
        }
        else{
            reject('ERROR: Something went wrong')
        }
    },1000)
})

promiseFour.then((user)=>{
    console.log(user)
    return user.username
}).then((username)=>{
    console.log(username)
}).catch(function(error){
    console.log(error)
}).finally(()=>{
    console.log("The promise is either resolved or rejected")
})

const promiseFive = new Promise(function(resolve,reject){
    setTimeout(function(){
        let error = true
        if (!error){
            resolve({username: "javascript", password: "123"})
        }
        else{
            reject("ERROR : JS went wrong")
        }
    },1000)
})

// async await direct handle nhi kar sakta hai error ko
async function consumepromiseFive (){
    const response = await promiseFive
    console.log(response)
}
// so we use try and catch

async function consumePromiseFive(){
    try {
        const response = await promiseFive
        console.log(response)
    } catch (error) {
        console.log(error)
    }
}

consumePromiseFive()


async function getAllUsers(){
    try{
        const response = await fetch('url')
        const data = await response.json()
        console.log(data)
    }
    catch(error){
        console.log("E:", error)
    }
}
getAllUsers()// but didn't give result

fetch('url').then((response)=>{
    return response.json()
}).then((data)=>{
    console.log(data)
}).catch((error)=> console.log(error))



