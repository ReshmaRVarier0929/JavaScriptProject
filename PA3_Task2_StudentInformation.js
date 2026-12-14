let students = [ { name: "John", marks: 85, grade: "A" },
{ name: "David", marks: 72, grade: "B" },
{ name: "Peter", marks: 90, grade: "A+" },
{ name: "Sarah", marks: 65, grade: "C" }];

console.log("All STUDENTS");

students.forEach((student)=>{
   console.log(student.name + "-" + student.marks + "-" + student.grade);
});

console.log("STUDENT NAMES");

let studentNames = students.map((student)=>{
    return student.name;
});
console.log(studentNames);

console.log("STUDENTS WHO SCORED 80 OR ABOVE:");

let studentMarks = students.filter((student)=>{
    return student.marks>=80;
});
console.log(studentMarks);