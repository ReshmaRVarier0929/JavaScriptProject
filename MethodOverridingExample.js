// Method Overriding

class Payment{
    makePayment(){
        console.log("Processing general payment");
    }
}
class CreditCard extends Payment{
    makePayment(){
        console.log("Processing Payment with credit card");
    }
}
class UPI extends Payment{
    makePayment(){
        console.log("Processing Payment with UPI");
    }

}
const c1 = new CreditCard();
c1.makePayment();
const u1 = new UPI();
u1.makePayment();