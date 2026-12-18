//Access Modifiers
//3 types of Access modifiers : Public, Private and Protected
//For Java script, the properties and methods are public
//Public Access Modifier

/*class Employee{
    constructor(name,age){
        this.name = name;
        this.age = age;
    }
    displayDetails(){
        console.log("Name: " + this.name);
        console.log("Age: " s+ this.age);
    }
}
const emp = new Employee("Anu", 25);
emp.displayDetails();*/

//Private Access Modifier
//mostly used in JavaScript

/*class Login{
    #password;
    constructor(username,password){
        this.username = username;
        this.#password = password;//stored in private property.
    }
    validatePassword(inputPassword){
        if(this.#password === inputPassword){
            console.log("Login Successful");
        }else{
            console.log("Invalid Password");
        }
    }
}
const p1 = new Login("Reshma","Reshma@123");
p1.validatePassword("Reshma@123");
//console.log(p1.#password);//cannot access outside the class.
*/

//Protected Access Modifier
//cannot access the properties and methods from one class to another class directly.
//mostly used in Java.

class Employee{
    constructor(name){
        this._id = 123;
        this.name = name;
    }
    displayID(){
        console.log("Display ID: " + this._id);
    }
}
class Tester extends Employee{
    showEmployeeDetails(){
        console.log("Employee Name: " +this.name);
        console.log("Employee ID: " +this._id);
    }
}
const t1 = new Tester("Anu");
t1.displayID();
t1.showEmployeeDetails();
console.log(t1._id);
