//Premitive Data Types

let name = "Reshma";
console.log(name);
let age = 25;
console.log(age);
let isstudent = true;
console.log(isstudent);
let city;
console.log(city);
let salary = null;
console.log(salary);
let bigint = 1234567890;
console.log(bigint);
let id = Symbol("employeeId");
console.log(id);

//Non-premitive data types

//object

let employee = {
    name:"Anu",
    age:25,
    role:"Software Testing Student"
};
console.log(employee);

//array

let skills = ["javascript","api","manual","ai"];
console.log(skills);

//functions

function greet(){
    console.log("hello javascript");
}
greet();