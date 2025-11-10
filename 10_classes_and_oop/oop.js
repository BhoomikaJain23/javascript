
// object literal******
const user ={
    username:"hitesh",
    loginCount:8,
    signedIn:true,
    getUserDetails:function(){
   //console.log("got user details from database");
   console.log(`Username: ${this.username}`); //this use nhi krenge toh iss function ko pta hi  nhi ki kis username ki baat ho rhi hai
   console.log(this);//ye sb ki values bta dega
    }}

console.log(user.username);
console.log(user.getUserDetails());
console.log(this);//ye global contexxt me krenge toh output {} ye aayega kyuki abhi global context me kuch nhi hai

// constructor function****

function User(username,loginCount,IsLoggedIn){
    this.username=username;
    this.loginCount=loginCount;
    this.IsLoggedIn=IsLoggedIn;

    thisgreeting = function(){
        console.log(`Welcome ${this.username}`);
    }

    return this;
}

const userOne = new User ("hitesh",12,true);
const userTwo = new User("ChaiaurCode",11,false);//yha pr usertwo apni values overwrite kr rha hai userOne me toh isko resolve krne ke liye hum new ka use krenge
// console.log(userOne);
console.log(userOne.constructor);//output is function is user
console.log(userTwo);
