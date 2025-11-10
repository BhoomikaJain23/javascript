//reduce:

const myNums =[1,2,3]
const myTotal=myNums.reduce(function(acc,currval){
    console.log(`acc: ${acc} and currval: ${currval}`)
    return acc+currval
},0)//0 bta rha haiki vha se start krna hai 
console.log(myTotal)

const shoppingCart =[
    {
        itemName:"js course",
        price:2999
    },
    {
        itemName:"py course",
        price:999
    },
     {
        itemName:"mobile dev course",
        price:2999
     },
     {
        itemName:"data science",
        price:12999
     }
]

const myBill = shoppingCart.reduce( (acc,item) =>acc+item.price,0)
console.log(myBill)