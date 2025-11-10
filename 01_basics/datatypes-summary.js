//kis tarah se data ko memory me rakha jata hai nd access kra jata hai uss basis pr
// data types ko do type me divide kra gya hai:1.primitive & 2. non-primitive
//JS is a dynamically typed language

// #PRIMITIVE:7 categories:
//a-> string, b->number, c->boolean, d-> null, e->undefined , f->symbol, g->BigInt

const score=100
const scoreValue=100.3

const IsLoggedIn= false
const outsideTemp=null //null is type of object
let userEmail; //undefined is a type of undefined

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id===anotherId)//this will show false

const bigNumber = 5642576878989n//for bigInt


//# REFERENCE or NON-PRIMITIVE:
//array,objects,functions

const heros = ["spiderman","naagraj","doga"]//array
let myObj={
    name:"hitesh",//object
    age :   22,//object
}

const myFunction = function() {
    console.log("hello world");
}

//to find the data type of anything:
console.log(typeof bigNumber) //type is BigInt
console.log(typeof anotherId)//type is symbol
console.log(typeof myFunction) //here type is function but actually it is function object




//******************************************************** */

//two types of memory:
//stack(used in primitive), Heap(used in non-primitive)

let myYoutubename = "bhoomikajaindotcom"

let anothername = myYoutubename


//but if we also assign a value to another name:

 anothername="chaiaurcode"
console.log(anothername)
 console.log(myYoutubename)

 let userOne ={
    email:"bhoomi@google.com ",
    upi:"user@ybl"
 }
  let  userTwo=userOne

  userTwo.email = "bhoomika@google.com"

  console.log(userOne.email);
  console.log(userTwo.email);
  

 