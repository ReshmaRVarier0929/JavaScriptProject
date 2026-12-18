//Hierarchial Inheritance: can access the properties and methods from parent class, not from any other sibling class.
class Employee{
    constructor(name, empId){
        this.name=name;
        this.empId=empId;
    }
    employeeDetails(){
        console.log("Name: " + this.name);
        console.log("Employee ID: " + this.empId);
    }
}
class Developer extends Employee{
    writeCode(){
        console.log("Writing JavaScript Code.");
    }
}
class Tester extends Employee{
    executeTest(){
        console.log("Executing Test Cases.");
    }
}
class Designer extends Employee{
    designUI(){
        console.log("Designing UI.");
    }
}
const d1 = new Developer("Anu", 1234);
d1.employeeDetails();
d1.writeCode();
const t1 = new Tester("Manu",5678);
t1.executeTest();
t1.employeeDetails();
const d2 = new Designer("Sonu", 9876);
d2.designUI();
d2.employeeDetails();