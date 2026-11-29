console.log("First");

console.log("Second");

console.log("Third");

console.log("First");

setTimeout(() => {
    console.log("Second");
}, 2000);

console.log("Third");

function add(a, b) {
    return a + b;
}
console.log("Addition Result: ",add(10,20));

function sub(a, b) {
    return a - b;
}
console.log("Subtraction Result: ",sub(20,30));

function div(a, b) {
    return a / b;
}
console.log("Division Result: ",div(10,20));

function Multiplication(a, b) {
    return a * b;
}
console.log("Division Result: ",Multiplication(10,20));

const add2 = (a, b) => {
    return a + b;
};

console.log(add2(10, 5));

const sub2 = (a, b) => {
    return a - b;
};

console.log(sub2(10, 5));

const Division = (a, b) => {
    return a / b;
};

console.log(Division(10, 5));

const ml = (a, b) => {
    return a * b;
};

console.log(ml(10, 5));

let student = {
    name: "Ali",
    age: 22,

     greet: () => {
        console.log("My name is " + this.name);
        console.log("My age is " + this.age);
    }
};
student.greet();


























