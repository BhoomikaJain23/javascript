class  User{
    constructor(username){
        this.username=username;
    }
    logMe(){
        console.log(`Username :${this.username}`);
        
    }
    static createId(){
        return `123`
    }
}

const bhoomi = new User("bhoomi")
// console.log(bhoomi.createId());

class Teacher extends User {
    constructor(username,email){
   super(username)     
   this.email=email;
    }
}

const iphone = new Teacher("iphone","i@phone.com")
iphone.logMe();
console.log(iphone.createId());


