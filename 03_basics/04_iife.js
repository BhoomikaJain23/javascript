//Immediately Invoked Function Expressions(IIFE)
//global scope ke pollution se prblm hoti hai bhut baar toh global scope ke jo bhi declaration hai unko hatane ke liye iife ka use kiya

//named iife:
(function chai(){
    console.log(`DB CONNECTED`)
})();//here semi colon is needed to end this first code
// phela parenthesis() use ho rha hai function ki value dene ke liye , dusra parenthesis() use ho rha hai execution ke liye

//un-named iife
(()=>{
    console.log(`DB CONNECTED TO`)
})();


//we can also pass variable:
((name)=>{
    console.log(`DB CONNECTED TO ${name}`)
})("hitesh")