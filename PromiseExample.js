//Promise: used to handle asynchronous operations and promise the result will be delivered in the future(whatever may be the result).

//Promise has three states: pending, fulfilled, rejected

/*let promise = new Promise((resolve,reject) =>{
    let success=true;
    if(success){
        resolve("Task Completed");
    }else{
        reject("Task Failed");
    }
});*/

//.then() method: used to handle the fulfilled state of the promise.
//.catch() method: used to handle the rejected state of the promise.
//.finally() method: used to handle the final state of the promise.

//error handling using promise
/*let promise = new Promise((resolve,reject)=>{
    resolve("Login Successful");
});
promise.then((result)=>{
console.log(result);
})
.catch((error)=>{
console.log(error);
})
.finally(()=>{
console.log("Process Completed");
});*/

/*let promise = new Promise((resolve,reject)=>{
    reject("Login Failed");
});
promise.then((result)=>{
console.log(result);
})
.catch((error)=>{
console.log(error);
})
.finally(()=>{
console.log("Process Completed");
});*/

//Async Await: used to handle asynchronous operations in a synchronous manner. It can only be used inside an async function. It waits for the promise to resolve or reject before moving to the next line of code.

function getData(){
  return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("Data Received");
        },2000);
    });
}

async function display(){
    let result = await getData();
    console.log(result);
    console.log("END");
}
display();  

