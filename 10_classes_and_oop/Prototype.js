// let myName = "Bhoomika"// this will give length is  8 
// let myName = "Bhoomika  "// this will give length is 10

// console.log(myName.length);
// console.log(myName.truelength);// now to use this truelength to reove the extra spaces , let's see how we can do this:

let myHeros = ["thor", "spiderman", "ironman"];

let heroPower ={
    thor:"hammer",
    spiderman:"sling",
    ironman:"suit",
    

    getSpiderPower:function(){
    console.log(`Spidey Power is ${this.spiderman}`);

    }
}
Object.prototype.Bhoomika = function(){
    console.log(`hitesh is present in all objects`); 
}

Array.prototype.heyBhoomika = function(){
    console.log(`Bhoomika says hello`);
    
}

//heroPower.Bhoomika()
myHeros.Bhoomika();
// now if we want to add a new property to all the objects we can use prototype
// like here we have added a new function called Bhoomika to Object prototype so now all the objects will have this function
// similarly we have added a new function to Array prototype so all the arrays will have this function

myHeros.heyBhoomika();
//heroPower.heyBhoomika();// this will not work because heyBhoomika is only added to Array prototype

//inheritance

const User={
    name:"Chai",
    email:"chai@google.com"
}

const Teacher={
    makeVideo: true
}
const TeachingSupport = {
    isAvailable: false
}

const TASupport={
    makeAssignment:'JS assignment',
    fullTime:true,
    __proto__:TeachingSupport
}

Teacher.__proto__=User

//modern syntax
Object.setPrototypeOf(TeachingSupport,Teacher)

let anotherUsername="ChaiAurCode  "//length is 11 only

String.prototype.trueLength=function(){
    console.log(`${this}`);
    console.log(`${this.name}`);
    console.log(`True Length is:${this.trim().length}`);  
}

anotherUsername.trueLength()
"Bhoomika".trueLength()
"iceTea".trueLength()

