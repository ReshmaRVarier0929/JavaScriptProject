// Access constructor using Super keyword

/*class Employee{
    constructor(name,salary){
        this.name = name;
        this.salary = salary;
    }
    displayEmployee(){
        console.log("Employee Name: " + this.name);
        console.log("Salary: " + this.salary);
    }
}
class Tester extends Employee{
    constructor(name,salary,tool){
        super(name,salary);//called the constructor from parent class using super keyword.
        this.tool = tool;
    }
    displayTester(){
        console.log("Tool: " + this.tool);
    }
}
const t1 = new Tester("Manu",25000,"Playwright");
t1.displayEmployee();
t1.displayTester();*/

// Access methods using Super keyword
//used to reuse the parent class methods.

class Login{
    loginDetails(){
        console.log("User Login Successful");
    }
}
class AdminLogin extends Login{
    loginDetails(){
        super.loginDetails();
        console.log("Admin Login Successful");
    }
}
const l1 = new AdminLogin();
l1.loginDetails();