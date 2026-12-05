let name = "Ali";
let age = 20;
let passed = true;
let empty = null;
let notDefined;

console.log(name, typeof name);
console.log(age, typeof age);
console.log(passed, typeof passed);
console.log(empty, typeof empty);
console.log(notDefined, typeof notDefined);

let students = [
  { id: 1, name: "Ali", marks: 85, city: "Lahore" },
  { id: 2, name: "Sara", marks: 42, city: "Karachi" },
  { id: 3, name: "Ahmed", marks: 67, city: "Lahore" },
  { id: 4, name: "Hina", marks: 91, city: "Islamabad" },
  { id: 5, name: "Usman", marks: 38, city: "Karachi" }
];

students.push({ id: 6, name: "Zara", marks: 73, city: "Multan" });
students.splice(1, 1);
console.log("Student count:", students.length);
console.log("Names:", students.map(s => s.name));
console.log("50+ marks:", students.filter(s => s.marks >= 50));
console.log("ID 3:", students.find(s => s.id === 3));
console.log("Any fail:", students.some(s => s.marks < 50));
console.log("All pass:", students.every(s => s.marks >= 50));
students.sort((a, b) => b.marks - a.marks);
console.log("Sorted:", students);

let total = students.reduce((sum, s) => sum + s.marks, 0);
let average = total / students.length;
let topStudent = students[0];
console.log("Total:", total);
console.log("Average:", average);
console.log("Top student:", topStudent);

let cityCount = {};
students.forEach(s => {
  cityCount[s.city] = (cityCount[s.city] || 0) + 1;
});
console.log("Students per city:", cityCount);
let student = students[0];
console.log(student.name);
console.log(student["marks"]);

student.phone = "03001234567";       
student.marks = 95;                  
delete student.phone;               
console.log("Keys:", Object.keys(student));
console.log("Values:", Object.values(student));

Object.freeze(student);          
console.log("Locked student:", student);

const grade = marks =>
  marks >= 80 ? "A" :
  marks >= 60 ? "B" :
  marks >= 50 ? "C" : "F";
 const createStudent = (id, name, marks, city = "Lahore") =>
  ({ id, name, marks, city, grade: grade(marks) });
console.log(createStudent(7, "Bilal", 76));
console.log(createStudent(8, "Maha", 88, "Karachi"));

const calculator = (a, b, operation) => {
  if (operation === "+") return a + b;
  if (operation === "-") return a - b;
  if (operation === "*") return a * b;
  if (operation === "/") return b === 0 ? "Error" : a / b;
  return "Invalid";
};
console.log(calculator(10, 2, "/"));
console.log(calculator(10, 0, "/"));
console.log(calculator(10, 2, "%"));

setTimeout(() => {
  console.log("Students loaded");
  let count = 3;
  let timer = setInterval(() => {
    console.log(count);
    count--;
    if (count < 0) {
      clearInterval(timer);
      console.log("\nStudent Report");
      students.forEach(s =>
        console.log(`${s.name} - ${s.marks} - Grade: ${grade(s.marks)}`)
      );
      console.log("Total:", total);
      console.log("Average:", average);
      console.log("Highest:", topStudent.name);
    }
  }, 1000);
}, 2000);
