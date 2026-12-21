class TestResult{
    constructor(testName,status){
        this.testName = testName;
        this.status = status;
    }
    showResult(){
        console.log("Test Name: " + this.testName);
        console.log("Status: " + this.status);
    }
}
const r1 = new TestResult("Login Test","Passed");
const r2 = new TestResult("Checkout Test","Failed");
r1.showResult();
r2.showResult();