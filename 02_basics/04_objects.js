//const tinderUser = new Object()  //singleton object
const tinderUser ={}

tinderUser.id = "123abc"
tinderUser.name="sammy"
tinderUser.isLoggedIn=false
console.log(tinderUser)

const regularUser={
    email:"some@google.com",
    fullname:{
        userfullname:{
            firstname:"bhoomika",
            lastname:"jain"
        }
    }

}
console.log(regularUser.fullname)
//or
console.log(regularUser.fullname.userfullname)
//or
console.log(regularUser.fullname.userfullname.firstname)


//*we can combine objects like array:

const obj1={1:"a",2:"b"}
const obj2={3:"a",4:"b"}

//const obj3 = {obj1,obj2}
//console.log(obj3) //wrong method

//const obj3 = Object.assign({},obj1,obj2)//{}this is basically used as a empty target and all other object treated as a source that means we are combining all the sources in that empty target
//Object.assign is a static method copies enumerable own properties of one or more
//source objects to a target object
//console.log(obj3)//right method

//*another method by usead spread:
const obj3={...obj1,...obj2}
console.log(obj3)

console.log(Object.keys(tinderUser))
console.log(Object.values(tinderUser))
console.log(Object.entries(tinderUser))

console.log(tinderUser.hasOwnProperty('isLoggedIn'))//asking if it has this element or not

//?destructuring:
const course = {
    coursename:"js in hindi",
    price:"999",
    courseInstructor:"hitesh"
}
//const{courseInstructor}=course  //with the help of this we can only write course instructor in place of course.courseInstructor
//console.log(courseInstructor)
//we can also change the name or deconstruct the name:
const{courseInstructor:Instructor}=course
console.log(Instructor)

