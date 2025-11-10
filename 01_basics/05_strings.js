const name ="bhoomika"
const repoCount = 50
console.log(name+repoCount+" Value")//old syntax 
//or
console.log(`Hello my name is ${name} and my repo count is ${repoCount}`)

//const gameName = new String('hitesh')
const gameName = new String('hitesh-hc')


console.log(gameName[0]);
console.log(gameName,__proto__); 

console.log(gameName.length)
console.log(gameName.toUpperCase())
console.log(gameName.charAt(2))//it will give t, as it starts with 0
console.log(gameName.indexOf('t'))//this will give the position of 't'

const newString = gameName.substring(0,4)//substring will ignore negative value
console.log(newString)

const anotherString = gameName.slice(-8,4)//slice will accept negative values
console.log(anotherString)

const newStringOne = "  hitesh  "
console.log(newStringOne)
console.log(newStringOne.trim())

const url = "https://hitesh.com/hitesh%20choudhary"
console.log(url.replace('%20','-'))//this will replace %20 to -
console.log(url)
console.log(url.includes('hitesh'))//this will tell me if it includes hitesh or not

console.log(gameName.split('-'))

