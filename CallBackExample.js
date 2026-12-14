//Asynchronous callback

function login(callback) {
setTimeout(() => {
    console.log("Login Successful");
    callback();
}, 2000);
}
function dashboard(){
    console.log("Welcome Dashboard");
}
login(dashboard);





