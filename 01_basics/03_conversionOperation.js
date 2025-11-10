//let score=33// aese type score dikhayega
let score="33"  //aese string dikhayega type

// const{score}=req.body 

console.log(typeof score);

let valueInNumber = Number(score)//aese dusre data type me change kr skte hai 
console.log(typeof valueInNumber);
console.log(valueInNumber);

//"33"=>33
//"33abc"=>NaN
//true=> 1;false=>0
//null=> 0

let isLoggedIn = 1
console.log(isLoggedIn);//output is 1

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn)//here 1 means true so output is true

// when we are giving a value in variable and converting it into boolean
// then following values are shown:
//  1 => true;  0 => false
//  " " => false
//  "hitesh"=> true


let someNumber= 33
console.log(typeof someNumber);//here type is number


let stringNumber= String(someNumber)
console.log(stringNumber)
console.log(typeof stringNumber)//here type is converted into string



// ****************************Operations****************

let value=3
let negvalue=-value
console.log(negvalue);


console.log(2+2);
console.log(2-2);
console.log(2*2);
console.log(2/2);
console.log(2**3);// "**"iska mtlb to the power hai
console.log(2%2);

let str1 ="hello"
let str2 =" hitesh"

let str3=str1+str2
console.log(str3)

console.log("1"+2);// gives output 12
console.log("1"+2+2);// gives output 122
console.log(1+2+"2")// gives output 32 not 122

console.log(true)//output will be true
console.log(+true)//output will be 1
console.log(+"")// gives output 0

let num1,num2, num3

num1 = num2 = num3 = 2+2

let gameCounter = 100
gameCounter++;// gives output 101 // can be written as ++gameCounter here
console.log(gameCounter)


