console.log(Math.PI)//3.14..

Math.PI = 5
console.log(Math.PI)//3.14..
// so iski valur overwrite nhi ho sakti hai

const descripter = Object.getOwnPropertyDescriptor(Math,"PI")
console.log(descripter)

const chai = {
    name: 'ginger chai',
    price: 250,
    isAvailable: true
}

console.log(chai)
console.log(Object.getOwnPropertyDescriptor(chai))//undefined
console.log(Object.getOwnPropertyDescriptor(chai,"name"))

Object.defineProperty(chai, 'name', {
    writable:false,
    enumerable:false
})

console.log(Object.getOwnPropertyDescriptor(chai,"name"))

for (let [key,value] of Object.entries(chai)){
    if(typeof value !== 'function'){
        console.log(`${key} : ${value}`)
    }
}

