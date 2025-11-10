//if

// if(condition){
//     implement
// }

//for strict checking in not equal we use "!=="
if(2!="2"){
    console.log("executed")
}
else{
    console.log("not executed")
}//this is giving output as not executed means acc to this both are equal
//but if we do strict checking

if(2!=="2"){
    console.log("executed")
}
else{
    console.log("not executed")
}// this is giving output as executed as acc to this these both are diff as both have diff data types

const score=200
if(score>100){
    const power ="fly"
    console.log(`User power: ${power}`)
}
 //console.log(`User power: ${power}`)// this will show error as outside if, power is not defined

 const balance =1000
 if(balance>500) console.log("test")//ise hum implicit scope kehte ki maan lijiye ki scope execute ho chuka hai or ise ek hi line me likhte hai


 if(balance<500){
    console.log("less than 500")
 }else if(balance<750){
    console.log("less than 750")
 }else if(balance<900){
    console.log("less than 900")
 }else(balance>2000)
    console.log("greater than 2000")
 

//we can also check multiple condition in if :
const userLoggedIn = true
const debitCard=true
const loggedInFromGoogle = false
const loggedInFromEmail = true

if(userLoggedIn && debitCard){//&& mtlb ki dono statements true hone chaiye
    console.log("allow to buy course")
}

if(userLoggedIn&&debitCard&&loggedInFromGoogle){
    console.log("allow to purchase course")
}//execute nhi hoga kyuki ek false hai

if(loggedInFromEmail || loggedInFromGoogle){// "||" isme ek bbhi true toh execute hoga true wali condition
    console.log("User logged in")
}
