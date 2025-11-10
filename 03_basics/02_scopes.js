// let a = 10
// const b=20
// var c=30
// console.log(a)
// console.log(b)
// console.log(c)
//here we can use any of them  but problems arrises when we use{}

// "{}" are called scopes

let a=300 //global scope
 if (true){

    let a=10//block scope
    const b=20//block scope
    var c=30//block scope
    console.log("INNER:",a)// yha pr 10 hi milega
    //here if we console let ,var and const outside the scope then we will only get the value of c not a,b which is not right
    //that's why we try to avoid  the usage of var
 }
 console.log(a)//yha pr 30 milega
 //global scope ki value block me jaa skti hai but block ki global me nhi, global scope wale ki priority jada hogi jo ki var me nhi thi
 //isley var ko ignore krte hau


 function one(){
   const username ="hitesh"

   function two(){
      const website = "youtube"
      console.log(username)
   }
   //console.log(website)//this will not work
   two()//agr two ko call nhi krenge toh hitesh kbhi execute hoga hi nhi
 }
 one()


 if(true){
   const username = "hitesh"
   if(username==="hitesh"){
      const website = "youtube"
      console.log(username + website)

   }
  // console.log(website)//not possible
 }
 //console.log(username)//not possible


 //++++++++++++++++++++++++interesting+++++++++++++++
console.log(addone(5))//this will give output as 6 bcz we have only declared it as a function
 function addone(num){
   return num+1
 }
 //addone(5)//do not give any output

 //console.log(addTwo(5))//this will not work as with declaration we have also put this under a const
 const addTwo = function(num){
   return num+2
 }
 //addTwo(5)