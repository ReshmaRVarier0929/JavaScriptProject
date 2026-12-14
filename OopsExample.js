//Class:
//Functions used inside a class is called methods.
/*class Student{
    
    

    display(){//method
        console.log("Hello JavaScript");
    }
}
//object creation
let student = new Student();
student.display();//object.method calling
let student1 = new Student();
student1.display();//object.method calling
*/

/*class Employee{



    display(name,role,age){
        console.log(name);
        console.log(role);
        console.log(age);
    }
}
let employee = new Employee();
employee.display("Reshma","Tester",32);
let employee1 = new Employee();
employee1.display("Manu","Developer",25);*/

//the object added in one class can be used in another class using inheritance concept. The class which is inherited is called parent class and the class which inherits is called child class. The child class can access the properties and methods of the parent class.

//Constructor used to initialize the object properties. It is a special method which is called when the object is created. It is used to assign values to the object properties. It is called automatically when the object is created. It is defined using constructor keyword.

/*class Student{

    constructor(){
        console.log("Object created");
    }
}
let student = new Student();
let student1 = new Student();*/

//parameterized constructor: used to initialize the object properties with the values passed as parameters. It is called automatically when the object is created. It is defined using constructor keyword.
/*class Employee{


    constructor(name,salary){//name and salary are the properties here.
        this.name = name;//this keyword is used to refer the currently used object.
        this.salary = salary;
    }
    display(){
        console.log("name" + this.name);
        console.log("salary" + this.salary);
    }
}
let employee = new Employee("Reshma",25000);
let employee1 = new Employee("Anu", 20000);
let employee2 = new Employee("Manu", 10000);
employee.display();
employee1.display();
employee2.display();*/


//parameterized method

class Login{

    Login(username,password){
        console.log("Username: " + username + " Password: " + password);
    }
}
let login1 = new Login();
login1.Login("Reshma","Reshma1234");
let login2 = new Login();
login2.Login("Akhil","Akhil1234");

//Reuseable class