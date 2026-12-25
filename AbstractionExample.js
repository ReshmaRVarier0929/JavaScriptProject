//Abstraction: hiding the implementation details and just showing the functionality only to the user.
class ATM{
    #balance = 10000;
    withdraw(amount){
        if(amount > 0 && amount <= this.#balance){
            this.#processTransaction(amount);
            debugger;
            console.log("Please collect your cash.");             
            }else{
                console.log("Insufficient Balance.");
        }
    }
    #processTransaction(amount){
        this.#balance = this.#balance - amount;
        console.log("Transaction Successful.");
    }
    checkBalance(){
        console.log("Available Balance: " + this.#balance);
    }
}
const a1 = new ATM();
a1.withdraw(20000);
a1.checkBalance();