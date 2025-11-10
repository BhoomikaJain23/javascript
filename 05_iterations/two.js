//*while:
//syntax:
// initialisation
// while(condition){
//     implementation
//termination conditon
// }

//common example:
let index=0;
while(index<=10){
//    console.log(` value of index is ${index}`)
   index=index+2
}

//array while loop se likhna:
let myArray =['flash',"batman","superman"]
let arr=0;
while(arr<myArray.length){
    // console.log(`value is ${myArray[arr]}`);
    arr=arr+1
}


//*do-while loop:
//syntax:
// intialisation
// do{
//     implement
// }while(conditon)

//common example:
// let score=1;
// do{
//     console.log(`score is ${score}`)
//     score++
// }while(score<=10)

let score=11;
do{
   console.log(`score is ${score}`)
    score++ //isme "score is 11" print hoga kyuki isme print phele ho rha hai or condition baad me dekh rhe hai
}   while(score<=10) 