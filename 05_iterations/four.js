//for in loop
//objects and for others also
const myObject={
    js:'javascript',
    cpp:'C++',
    rb:"ruby",
    swift:"swift by apple"
}
for (const key  in myObject) {
  // console.log(key)//this is for keys only
  // console.log(myObject[key])
  //another method to write this
  // console.log(`${key} shortcut is for ${myObject[key]}`)
}

//array pr for in loop lga skte hai aese:
const programming = ["js","rb","py","java","cpp"]
for(const key in programming){
    // console.log(key)//array ki keys aayengi output which are 0,1,2,3,4,....
  // console.log(programming[key])
}

//
const map= new Map()//maps iterable nhi hai
map.set('IN',"India")
map.set('USA',"United States Of America")
map.set('Fr',"France")
map.set('IN',"India")
for(const key in map){
    console.log(key)
}

