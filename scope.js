function one(){
    const username = "Prachi"

    function two(){
        const website = "youtube"
        console.log(username)

    }

    // console.log(website) // this will give error because its not this this scope

    two()

}
//child function matlab aandar ke functions parent functions ke variables ko access kar pate hai

one()
addone(5)//dont give error
function addone(num){
    return num + 1
}

//addTwo(5)/ give error
const addTwo = function(num){
    return num+2
}
addTwo(5)// dont give error
