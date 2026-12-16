//reduce
//there is accumulator,current value, initial value
//we define initial value
//current value comes from array
//first time accumulator take value of initial value then from second time accumulator take sum of accumulator and current value

const myNums = [1,2,3]

const myTotal = myNums.reduce(function(acc,currval){
    console.log(`acc : ${acc} and currval : ${currval}`)
    return acc+currval
}, 0)

console.log(myTotal)

const total = myNums.reduce( (acc,currval) => acc+currval,0 )

console.log(total)

const shoppingCart = [
    {
        itemName: "js course",
        price: 2999
    },
    {
        itemName: "py course",
        price: 999
    },
    {
        itemName: "mobile dev course",
        price: 5999
    },
    {
        itemName: "data science course",
        price: 12999
    },

]

const priceToPay = shoppingCart.reduce( (acc,currval)=> acc+currval.price,0 )

console.log(priceToPay)// 22996

