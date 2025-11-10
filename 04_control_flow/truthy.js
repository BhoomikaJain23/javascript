const userEmail = "hitesh@.ai"//value hai toh maan liya ki vo true value hai
//agr value ki jagah bss ye hota " " toh maan lete ki false hai
// agr [] ye hota toh maan lete ki true hai

if(userEmail){
    console.log("got user email")
}else{
    console.log("don't have the user email")
}

//falsy values:
// false , 0 , -0 , BigInt 0n , "" , null , undefined , NaN

//truthy values:
// "0" , 'false' , " " , [] , {} , function(){}

if(userEmail.length===0){
    console.log("array is empty")
}console.log("array is not empty")

//object ko check kr skte hai aese ki empty hai ya nhi:
const emptyObj = {}
if(Object.keys(emptyObj).length===0){
    console.log("object is empty")
}


//Nullish Coalescing Operator (??):null undefined

let val1;
val1=5 ?? 10
console.log(val1) // isme value 5 hogi

val1=null??10
console.log(val1)// isme value null nhi 10 hogi

val1=undefined ?? 15
console.log(val1)// iame bhi 15 dega

val1 = null?? 10 ?? 20
console.log(val1)//isme 10 hoga assign


//Terniary Operator
// condition? true: false 

const iceTeaPrice = 200
iceTeaPrice <=80? console.log("less than 80"): console.log("more than 80")
