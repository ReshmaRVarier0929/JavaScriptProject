class Employee{
    #salary;
    constructor(name,department,salary){
        this.name=name;
        this.department=department;
        this.#salary=salary;
    }
    displayEmployeeDetails(){
        console.log("Employee Name: " + this.name);
        console.log("Department: " + this.department);
    }
    displaySalary(){
        console.log("Salary: " + this.#salary);
    }
}
const e1 = new Employee("Arun","Automation",45000);
e1.displayEmployeeDetails();
e1.displaySalary();