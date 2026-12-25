class LoginTest {
constructor(username) {
this.userName = username;
}
displayUser() {
console.log("Login User:", this.userName);
}
}
let test = new LoginTest("admin");
test.displayUser(); 