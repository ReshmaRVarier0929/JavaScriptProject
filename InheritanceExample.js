//Single level Inheritance: 1 parent and 1 child

//Parent class
class Employee{
    constructor(name, empId){
        this.name=name;
        this.empId=empId;
    }
    login(){
        console.log(this.name + "Logged in Successfully");
    }
    employeeDetails(){
        console.log("Employee Name: " + this.name);
        console.log("Employee ID: " + this.empId);
    }
}
//Child class & inheritted Parent class
//Super keyword used to call constructor from parent class
//to inherit a parent class to child class, the "extends" keyword is used.
class Developer extends Employee{
    constructor(name, empId, technology){
        super(name,empId);
        this.technology = technology;
    }
    developerDetails(){
        console.log("Technology: " + this.technology);
    }

}
const d1 = new Developer("Anu",1234,"Java Script");
d1.login();
d1.employeeDetails();
d1.developerDetails();
