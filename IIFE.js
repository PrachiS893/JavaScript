//immediate invoked function expressions (IIFE)

//jo function immediately execute ho jaye
//global scope ke pollution ko hatane ke liye humne iife ka use kiya

(function chai(){
    //named iife
    console.log(`DB CONNECTED`)
})();

((name) => {
    console.log(`DB CONNECTED TWO ${name}`);
})('prachi')