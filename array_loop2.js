const coding = ["js", "ruby", "java", "python", "cpp"]

coding.forEach( function(val){
    console.log(val)
} )


// arrow function

coding.forEach( (item)=>{
    console.log(item)
} )

function printMe(item){
    console.log(item);
}

coding.forEach(printMe) // just pass the refrence here , dont call function

coding.forEach( (item, index, array)=>{
    console.log(item, index, array)
} )

const myCoding = [
    {
        language: "javascript",
        languageFileName: "js"
    },
    {
        language: "java",
        languageFileName: "java"
    },
    {
        language: "python",
        languageFileName: "py"
    }
]


myCoding.forEach( (item)=>{
    console.log(item.language)
} )

