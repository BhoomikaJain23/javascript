const marvel_heros = ["thor","Ironman","spiderman"]
const dc_heros = ["superman","flash","batman"]

// marvel_heros.push(dc_heros)
console.log(marvel_heros)//aese me array ke andr array aa jayega

const newHeros = marvel_heros.concat(dc_heros)//isme values ad ho jayengi
console.log(newHeros)

const all_new_heros = [...marvel_heros,...dc_heros]//aese krne se ab array nhi bachega ab vo alg alg elements bachenge jinko hum ek me add on kr skte hai
console.log(all_new_heros)

const another_array = [1,2,3,[4,5,6],7,[6,7,[4,5]]]
const real_another_array = another_array.flat(Infinity)//flat use krne se jo hmne array ke andr array bnayi hai vo sb fer bss ek array me aa jayengi//infinity likhenge ya depth likhenge jaha tk hum ye krna chate hai
console.log(real_another_array)

console.log(Array.isArray("Hitesh"))
console.log(Array.from("Hitesh"))//from isko array bna dega

console.log(Array.from({name:"Hitesh"}))//from isko array nhi bna payega toh empty return krega

let score1 = 100
let score2 = 200
let score3 = 300
console.log(Array.of(score1,score2,score3))//aese bhi array me bna kste hai
