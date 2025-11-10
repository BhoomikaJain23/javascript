 
 const accountId=14453
//  variables ko declare krne ke do tarike hai - ek hai 'let' or ek hai 'var'
// js me var mt use kro sirf let use kro beacuse of use in block scope or functional scope
let accountEmail="bhoomika01@google.com"
var accountPassword="12345"
//next way accha nhi hai pr use kr skte hai
accountCity="Jaipur"
//next wale me value nhi likhi toh usme undefined aayega
let accountState;

// accountId=2// not allowed

accountEmail="hc@hc.com"
accountPassword="212121"
accountCity="bengaluru"

console.log(accountId);
console.log(accountEmail);
console.log(accountPassword);
// or 
console.table([accountId,accountEmail,accountCity,accountState]);

