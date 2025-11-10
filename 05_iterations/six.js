// const coding=["js","py","java","ruby","cpp"]
// const values=coding.forEach((item)=>{
//     console.log(item);
    
// })
// console.log(values);//not work

// const myNums=[1,2,3,4,5,6,7,8,9,10]
// const newNums=myNums.filter((num)=>num>4)
// console.log(newNums)
//another method to write:
// const myNums=[1,2,3,4,5,6,7,8,9,10]
// const newNums=myNums.filter( (num)=>{
//     return num>4
// })
// console.log(newNums)


const newNums =[]
newNums.forEach( (num)=>{
    if(num>4){
        newNums.push(num)
    }
})
console.log(newNums)

