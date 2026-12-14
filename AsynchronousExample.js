//Asynchronous Javascript: to execute next line of code, without waiting for the previous line of code.

console.log("task 1");
setTimeout(()=>{
    console.log("task 2");
},2000);
console.log("task3");

//using multiple timer to execute multiple tasks asynchronously.
/*console.log("start");
setTimeout(()=>{
    console.log("First");
},2000);
setTimeout(()=>{
    console.log("Second");
},1000);
console.log("End");*/

