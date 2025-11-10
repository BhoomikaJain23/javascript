const user = {
    username:"hitesh",
    price: 999,

    welcomeMessage:function(){
        console.log(`${this.username},welcome to website`)//this is used to refer the current context 
        // console.log(this)
    }
}
// user.welcomeMessage()
user.username="sam" 
user.welcomeMessage()

console.log(this)

// function chai(){
//     let username = "hitesh"
//     //console.log(this)
//     console.log(this.username)//" this" will not work in function , it is only working in objects
// }

// const chai=function(){
//     let username="hitesh"
//     console.log(this.username)//this will also show undefined
// }
// chai()

const chai=()=>{
    let username = "hitesh"
    console.log(this.username)//arrow function me bhi this work nhi krega
}
 chai()

 //arrow functon:////////////////////////

 //basic arrow function example
//  const addTwo = (num1,num2)=>{
//     return num1+num2
//  }
// console.log(addTwo(3,4))

//another method
//implicit return
const addThree = (num1,num2,num3)=> num1+num2+num3 //or // (num1,num2,num3)//isme curly braces hai toh return nhi likhna
console.log(addThree(3,1,2))

//we can also return object like this:
const addTwo=(num1,num2)=>({username:"hitesh"})
console.log(addTwo(3,4))


