const score = 400
console.log(score)


const balance =new Number(100)
console.log(balance);//[Number:100]


console.log(balance.toString())//here type number is changed to string
console.log(balance.toFixed(2))//give precise value -here it will give 100.00

const otherNumber =23.8955
console.log(otherNumber.toPrecision(3))//number of digits

const hundreds = 1000000
console.log(hundreds.toLocaleString())//convert value with commas
console.log(hundreds.toLocaleString('en-IN'))//commas yha bhi honge but acc to indian standards

//+++++++++++++Maths************************

console.log(Math)//it will show object
console.log(Math.abs(-4))//absolute me bss negative postive me ho jata hai but not vice versa
console.log(Math.round(4.3))//round-off to 4
console.log(Math.round(4.7))//round-off to 5
console.log(Math.ceil(4.2))//ceil me thoda sa bhi uss number se jada hua toh next number hi output hoga
console.log(Math.floor(4.9))//isme decimal me koi vlaue  hi kyu na ho pr output vo number hi hoga like isme 4 hoga

console.log(Math.random())//give me a random number between 0 an 1
console.log(Math.random()*10)
console.log((Math.random()*10)+1)

const min =10
const max=20

console.log(Math.floor(Math.random() * (max-min+1))) 