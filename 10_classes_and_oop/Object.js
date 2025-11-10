function multipleBy5(num){
    return num*5;
}

multipleBy5.power =2//toh function function bhi hai aur object bhi hai toh hum use object ki tarah bhi behave kra skte hai
console.log(multipleBy5(5));
console.log(multipleBy5.power);
console.log(multipleBy5.prototype);

function createUser(username,score){
    this.username= username;
    this.score = score;
}

createUser.prototype.increment = function(){
    this.score++;//yha this ka mtlb hai ki jis object ne is function ko call kra hai uska score increment krdo

}

createUser.prototype.printMe = function(){
    console.log(`price is ${this.score}`);
}
    
const chai =new createUser("Chai",25);
const tea = createUser("Tea",250);

chai.printMe();//ye bina new keyword use kre work nhi krega



// extra notes********
// here's is what happenns behind the scenes when the new keyword 
// is used: 

// A new object is created: The new keyword initiates the 
// creation of a new JavaScript object. 

// A prototype is linked: The newly created object gets linked 
// to the prototype of the constructor function.This 
// means that it has access to properties and methods defined on 
// the constructor's prototype. 

// The constructor is called: The constructor function is 
// called with the specofied arguments and this is bound to 
// the newly created object.If no explicit return value is 
// specified from the constructor. Javacscript assumes this,
// the newly created object, to be the intended return value. 

// The new object is returned:After the constructor function
// has been called, if it doesn't return a non-primitive value  
// (object,array,function etc.), the newly created object 
// is returned.