const arr = [0,1,2,3,4,5]
//in js array can be homogeneous or heterogeneous

const myHeroes = ["Shaktiman", "Nagraj"]
console.log(arr[0])//to access 0th element of array

const arr2 = new Array(1,2,3,4,5)

arr.push(6)//add an element to end of the array
arr.push(7)

arr.pop() // remove last element from array

arr.unshift(9)//add element to starting of array

arr.shift()//remove first element from array

console.log(arr.includes(9)) //false
console.log(arr.indexOf(9))//-1
console.log(arr.indexOf(3))//3

const newArr = arr.join() // it convert array to string with comma seperated element

console.log(newArr)
console.log(typeof newArr) // string

const myn1 = arr.slice(1,3)

console.log(myn1)
console.log(arr)
// it doesn,t manipulate original array
// it doesn,t include last element

//myn1=[1,2]
//arr=[0,1,2,3,4,5,6]

const myn2 = arr.splice(1,3)
// it manipulate original array

console.log(myn2)
console.log(arr)
// it include last element
// original array include rest of the element
// myn2 = [1,2,3]
// arr=[0,4,5,6]

