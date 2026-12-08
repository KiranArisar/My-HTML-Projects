
let students = [];

// Add Student
function addStudent() {

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let marks = Number(document.getElementById("marks").value);

    if (name === "" || roll === "" ||
        document.getElementById("marks").value === "" ||
        marks < 0 || marks > 100) {
        alert("Please enter valid student details!");
        return;
    }

    let student = {
        name: name,
        roll: roll,
        marks: marks
    };

    students.push(student);

    displayStudents();

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("marks").value = "";
}


// Calculate Grade
function calculateGrade(marks) {

    if (marks >= 80) return "A";
    else if (marks >= 70) return "B";
    else if (marks >= 60) return "C";
    else if (marks >= 50) return "D";
    else return "Fail";
}


// Calculate Percentage
function calculatePercentage(marks, callback) {

    let percentage = (marks / 100) * 100;

    callback(percentage);
}


// Display Students
function displayStudents() {

    let list = document.getElementById("studentList");

    list.innerHTML = "";

    students.forEach(function(student, index) {

        let row = document.createElement("tr");

        calculatePercentage(student.marks, function(percentage) {

            row.innerHTML = `
                <td>${student.name}</td>
                <td>${student.roll}</td>
                <td>${student.marks}</td>
                <td>${percentage}%</td>
                <td>${calculateGrade(student.marks)}</td>

                <td>
                    <button class="edit"
                    onclick="editStudent(${index})">Edit</button>

                    <button class="delete"
                    onclick="deleteStudent(${index})">Delete</button>
                </td>
            `;

        });

        list.appendChild(row);
    });

    document.getElementById("totalStudents").innerText =
        "Total Students: " + students.length;
}


// Delete Student
function deleteStudent(index) {

    students.splice(index, 1);

    displayStudents();
}


// Edit Student
function editStudent(index) {

    let student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("roll").value = student.roll;
    document.getElementById("marks").value = student.marks;

    students.splice(index, 1);

    displayStudents();
}


// Search Student
function searchStudent() {

    let search = document.getElementById("search").value.toLowerCase();

    let filteredStudents = students.filter(function(student) {

        return student.name.toLowerCase().includes(search);

    });

    let list = document.getElementById("studentList");

    list.innerHTML = "";

    filteredStudents.forEach(function(student) {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.roll}</td>
            <td>${student.marks}</td>
            <td>${student.marks}%</td>
            <td>${calculateGrade(student.marks)}</td>
            <td>Search Result</td>
        `;

        list.appendChild(row);

    });
}
