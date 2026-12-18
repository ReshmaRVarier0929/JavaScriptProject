//multi level inheritance: can access the properties and methods from child and parent class.
class User{
    constructor(name, email){
        this.name = name;
        this.email = email;
    }
    login(){
        console.log(this.name + " " + "Logged into shopping app")
    }
    userDetails(){
        console.log("Name: " + this.name);
        console.log("Email ID: " + this.email);
    }
}
class Customer extends User{
    placeOrder(product){
        console.log("Order Placed for " + product);
    }
}
class PremiumCustomer extends Customer{
    applyDiscount(){
        console.log("20% Premium Discount Applied");
    }
}
const p1 = new PremiumCustomer("Anu","anu1234@gmail.com");
p1.login();
p1.userDetails();
p1.placeOrder("Laptop");
p1.applyDiscount();