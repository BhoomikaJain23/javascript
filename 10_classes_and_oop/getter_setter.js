class User{
    constructor(email,password){
        this.email=email;
        this.password=password;
    }
    get password(){
      // return this._password.toUpperCase()
       return ` ${this._password}hitesh `//this will return 123hitesh
    }
    set password(value){
 //this.password=value;//show error as max call stack size exceeded
    this._password = value.toUpperCase()
    }
}

const hitesh =new User("h@hitesh.ai","123");
console.log(hitesh.password);
