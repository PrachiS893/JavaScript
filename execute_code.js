// js humare code ko 2 phase me run karti hai 
// JavaScript Execution Context : 1. Global Execution Context
// 2. Functional Execution Context
// 3. Eval Execution Context(it come under global EC)

// There are 2 phase :
 // 1.Memory Creation Phase (here memory is allocated to variables)
 //2.Execution Phase(all arithmetic operation executes here)

 let val1=10
 let val2 = 5
 function addNum(num1,num2){
    let total = num1+num2
    return total
 }

 let result1 = addNum(val1,val2)
 let result2 = addNum(10,2)