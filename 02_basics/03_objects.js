//objects
//objects ko declare krne ke do ways hai - 1. literal ki tarah 2. ek constructor ki tarah

//singleton

//object literals

const mySym = Symbol("Key1")
const JsUser = {
    name :"HItesh",
    "full name":"Bhoomika Jain",
    [mySym]:"mykey1",
    age:20,
    location:"delhi",
    email:"bhoomikagoogle.com",
    isLoggedIn:false,
    lastLoginDays:["Monday","Saturday"]
}

console.log(JsUser.email)//there is one more method by which we can access this which is-
console.log(JsUser["email"])
//console.log(JsUser.full name)//not allowed
//so here second method come in use
console.log(JsUser["full name"])
console.log(JsUser[mySym])//here type will be symbol

JsUser.email = "hitesh@chatgpt.com"//we can change the value like this 
JsUser.age = 50
//Object.freeze(JsUser)//after using this we can not do any changes
JsUser.age = 30 //age will not chnage as in previous line we have already froze the values
//console.log(JsUser)

JsUser.greeting = function(){
    console.log("Hello JS User")
}
JsUser.greetingTwo = function(){
    console.log(`Hello JS user,${this.name}`)
}
console.log(JsUser.greeting)
console.log(JsUser.greeting())
console.log(JsUser.greetingTwo())


