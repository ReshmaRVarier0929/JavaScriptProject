class Student{
#studentName;
#mark;
constructor(name,mark){
    this.#studentName = name;
    this.#mark = mark;
}
getDetails(){
    console.log("Student Name: " + this.#studentName);
    console.log("Mark: " + this.#mark);
}
updateMark(newMark){
    if(newMark >= 0 & newMark <= 100){
        this.#mark = newMark;
    }else{
        console.log("Invalid Mark");
    }
}
}
const s1 = new Student("Anu",120);
//s1.updateMark(98);
s1.updateMark(-12);
s1.getDetails();