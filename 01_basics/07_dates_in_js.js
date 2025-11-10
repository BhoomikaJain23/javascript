//date objects represent a single moment in time
//it represents milliseconds

let myDate = new Date()
console.log(myDate.toString())
console.log(myDate.toDateString())//only shows the day and date
console.log(myDate.toISOString())//shows year and time
console.log(myDate.toLocaleDateString())//only shows date
console.log(myDate.toLocaleString())//only shows date and time
console.log(myDate.toTimeString())
console.log(myDate.toUTCString())//shows day , date , and stnd. time
console.log(typeof myDate)//date is an object

// let myCreatedDate = new Date(2023, 0, 23)
// console.log(myCreatedDate.toDateString())//that means month 0 se start hote hai javascript kr andr

// let myCreatedDate = new Date(2023, 0, 23,5,3)
// console.log(myCreatedDate.toLocaleString())

let myCreatedDate = new Date("2023-01-14")//yy-mm-dd
console.log(myCreatedDate.toLocaleString())

let myTimeStamp = Date.now()
console.log(myTimeStamp)//give in milliseconds
console.log(myCreatedDate.getTime())
console.log(Math.floor(Date.now()/1000))//to convert it in seconds from milliseconds-divide it by 1000 and we are using floor to remove the values after decimal

let newDate=new Date()
console.log(newDate)
console.log(newDate.getDate())
console.log(newDate.getMonth())
console.log(newDate.getMonth()+1)

console.log(newDate.toLocaleString('default',{
    weekday:"long",
    
}
)
)