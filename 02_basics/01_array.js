//arrays
//array is an object in which we have collection of different elements in single variable
//array are resizable
//array elements can not be accessed using arbitary strings
//array me jb copy krte hai toh vo shallow copy bnata hai mtlb jb copy me change krenge toh original me bhi change hoga


const myArr=[0,1,2,3,4,5,"hitesh"]//jruri nhi array me similar type ke elements ho
const myHeros = ["shaktiman","naagraj"]

const myArr2 = new Array(1,2,3,4)//another way of declaring array

console.log(myArr[3])
console.log(myHeros[3]);//it will show undefined


//array methods

// myArr.push(6)//ye array me ye value add on kr dega
// myArr.push(7)
// myArr.pop()//ye array ka last element remove kr dega

myArr.unshift(9)//isme bhi values add on hongi but isme starting me hongi na ki end me
myArr.shift()//isme values starting se ek remove ho jati hai
console.log(myArr.includes(9))//it will tell if 9 is in the array or not
console.log(myArr.indexOf(3))

const newArr = myArr.join()//main isme type change hoga-object se string ho jayega
console.log(myArr)
console.log(typeof myArr)
console.log( typeof newArr)


//slice or splice

console.log("A",myArr)

const myn1 = myArr.slice(1,3)//includes 1st, 2nd but not 3rd
const myn2 = myArr.splice(1,3)//includes 1st index element,2nd one and also 3rd one
console.log(myn1)
console.log(myn2)
console.log("B",myArr)//kyuki isse phele splice use kra hai toh original array bhi manipulate hoga or 1st index wala element, 2nd and 3rd one wale remove ho jayenge