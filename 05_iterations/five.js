const coding=["js","py","java","ruby","cpp"]

coding.forEach( function (val) {
    // console.log(val)
})

coding.forEach((item)=>{
//    console.log(item)
})

function printMe(item){
//    console.log(item)
}
coding.forEach(printMe)

coding.forEach((item,index,arr)=>{
    // console.log(item,index,arr)
})

const myCoding=[
    {
        languageNAME:"javascript",
        languageFileName:"js"
    },
    {
        languageNAME:"java",
        languageFileName:"java"
    },
    {
        languageNAME:"python",
        languageFileName:"py"
    }
]
myCoding.forEach((item)=>{
    console.log(item.languageNAME)
})