//callback

/*function greet(name) {
    console.log("Hello " + name);
}

setTimeout(function() {
    greet("John");
}, 2000);*/

//Promise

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

//Async/Await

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