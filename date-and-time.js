// Dates

let myDate = new Date()

console.log(myDate)
console.log(myDate.toString())
console.log(myDate.toDateString())
console.log(myDate.toLocaleString())

console.log(typeof myDate)//object

let myCreatedDate = new Date(2027,0,23)// year,month,date
console.log(myCreatedDate.toDateString())

let myCreatedDate1 = new Date(2027,0,23,5,3)// year,month,date,hour,minutes,seconds
console.log(myCreatedDate1.toLocaleString())

let myCreateddate2 = new Date("01-14-2027")

let myTimeStamp = Date.now()// time in millisecond


console.log(myTimeStamp)
console.log(myCreatedDate.getTime())

console.log(Math.floor(Date.now()/1000))//time in second

let newDate = new Date()
console.log(newDate.getMonth()+1)
console.log(newDate.getDay())

newDate.toLocaleString('default',{
    weekday: "long",
})