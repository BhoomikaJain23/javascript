// for

 for (let index  = 0;  index <10;  index++) {
    const element = index;
    if(element==5){
      //  console.log("5 is best number");
        
    }
   // console.log(element)
 }
// console.log(element);//element bhar accessible nhi hai
 
 //loops ke andr bhi loop aa skte hai
 for (let i = 0; i <=10; i++) {
   //  console.log(`outer loop value:${i}`)
   for (let j = 0; j <=10; j++) {
   // console.log(`inner loop value${j} and outer loop ${i}`)
   // console.log(i+'*'+j+'='+i*j )
   }
    }


 let myArray = ["flash","batman","superman"]
//  console.log(myArray.length)
 for (let index = 0; index < myArray.length; index++) {
    const element = myArray[index];
   // console.log(element)
 }


 //break and continue

 //break:
 for (let index = 1; index <=20; index++) {
    if(index==5){
      //  console.log(`detected 5`);
        break;//break se fer output aage nhi badega yhi ruk jayega
    }
   //  console.log(`value of i is ${index}`)
}

//continue:
 for (let index = 1; index <=20; index++) {
    if(index==5){
        console.log(`detected 5`);
        continue;//chalte raho
    }
    console.log(`value of i is ${index}`)
}


