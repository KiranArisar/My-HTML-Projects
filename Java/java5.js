const timer= setTimeout(() => {
  console.log("Runs after 2 seconds");
}, 2000);

clearTimeout(timer);

const interval = setInterval(() => {
   console.log("Hello world") 
}, 1000);

setTimeout(() =>{
    clearInterval(interval);
    console.log("Stop");

},3000)
 
const hello = () => {
    console.log("Hello")
}
function greet(name,callback) {
    console.log("Hello",name);
}
greet("Ayesha",hello);

function calculateSalary(basicSalary, callback) {
    let bonus = 5000;
    let totalSalary = basicSalary + bonus;
    console.log("Total salary: ", totalSalary);
    callback(totalSalary);
}

function calculateTax(salary) {
    let tax = salary * 0.10;
    let finalSalary = salary - tax;
    console.log("Salary After Tax: " + finalSalary);
}

calculateSalary(50000, calculateTax);

function getStudent(callback) {

        console.log("Student data received");

        callback();

}
function getMarks(callback) {

    
        console.log("Student marks received");

        callback();

}
function calculateResult(callback) {

        console.log("Result calculated");

        callback();
}
function displayResult() {

        console.log("Displaying final result");
}
getStudent(function() {

    getMarks(function() {

        calculateResult(function() {

            displayResult();

        });

    });

});