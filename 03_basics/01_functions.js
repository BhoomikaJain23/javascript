function sayMyName(){ //here function is the keyword
    console.log("H")
    console.log("I")
    console.log("T")
    console.log("E")
    console.log("S")
    console.log("H")
}
sayMyName() //execution

// function addTwoNumbers(number1,number2){ //number1 and number 2 are parameters
//     console.log(number1+number2)
// }
//addTwoNumbers(3.4)
function addTwoNumbers(number1,number2){ //number1 and number 2 are parameters
//     let result = number1+number2
//     return result
return number1 +number2
 }

const result = addTwoNumbers(3,4)//here 3,4 are arguments
console.log("result is:",result)


function loginUserMessage(username){
    if(username===undefined){// we can also write !username in parenthesis in place of username==undefined
        console.log("Please enter a username")
        return
    }
    return `${username} just logged in`
}
console.log(loginUserMessage("hitesh"))
console.log(loginUserMessage())//this will show undefined just logged in


//when we have multiple arguments
function calculateCartprice(){
    return num1
}
// console.log(calculateCartprice(200,400,500))
//how to use object in functions:
const user ={
    username:"hitesh",
    price:199
}
function handleObject(anyObject){
    console.log(`Username is ${anyObject.username} and price is ${anyObject.price}`)
}
//handleObject(user)
//or we can also do:
handleObject({
    username:'sma',
    price:399
})

//how to use arrays in functions:
const myNewArray =[200,400,100,600]

function returnSecondValue(getArray){
    return getArray[1]
}

//console.log(returnSecondValue(myNewArray))
//or
console.log(returnSecondValue([2000,400,100,1000]))