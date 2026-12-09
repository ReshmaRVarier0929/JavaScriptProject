//arrow functions

/*let greet = () =>{
    console.log("Hello JavaScript");
}
greet();

let addition = ()=>{
    let a=10;
    if(a%2==0){
        console.log("Even");
    }
    else{
        console.log("Odd");
    }
}
addition();*/

//Call back function

/*function greet(name){
    console.log("Daksha");
}
function display(callback){
   callback("Akhil");
}
display(greet);*/

//Parameters and arguments
//parameterised functions

/*function add(a,b){//parameters
    console.log(a+b);
}
add(10,5);//arguments*/

//Default parameters

/*function info(name = "trainer"){
    console.log(name);
} 
info("Reshma");
info();*/

//multiple parameters

function studentDetails(name, age, course){
    console.log(name);
    console.log(age);
    console.log(course);
}
studentDetails("Daksha", 22, "JavaScript");