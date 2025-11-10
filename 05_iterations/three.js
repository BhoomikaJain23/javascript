//for of loop 
///arrays specific loop
//syntax:
 

const arr=[1,2,3,4,5]

for (const num of arr) {//means kis object pr aap loop lgana cha rhe hai
    // console.log(num);
    }

const greetings = "hello world!"
for(const greet of greetings) {
//    console.log(`each char is ${greet}`);
}

//*maps:isme unique values milti hai
const map= new Map()
map.set('IN',"India")
map.set('USA',"United States Of America")
map.set('Fr',"France")
map.set('IN',"India")//ab ye dubara print nhi hoga kyuki ye duplicate hai
// console.log(map)

// for (const key of map) {//aese alg alg element aa jayenge
    // console.log(key)
// }

for(const [key,value] of map){
   console.log(key,':-',value)
}

const myObject={
    'game':'NFS',
    'game2':'Spiderman'
}
// for(const [key,value] of myObject){//object iterable nhi hai
//     console.log(key,':-',value)
// }

