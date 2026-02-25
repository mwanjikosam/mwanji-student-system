// Load data kutoka localStorage kama ipo
let students = JSON.parse(localStorage.getItem("students")) || [];

// Display students wakishaload page
displayStudents();

document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const id = document.getElementById("id").value;

    // Check unique ID
    if (students.some(student => student.id === id)) {
        alert("Student ID must be unique!");
        return;
    }

    const student = {
        id: id,
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        gender: document.getElementById("gender").value,
        form: document.getElementById("form").value,
        performance: []
    };

    students.push(student);

    saveToStorage();   // Save record
    displayStudents();
    this.reset();
});

function saveToStorage() {
    localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents() {
    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach((student, index) => {
        let avg = calculateAverage(student);

        table.innerHTML += `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>Form ${student.form}</td>
            <td>${avg}</td>
            <td>
                <button onclick="addPerformance(${index})">Add Results</button>
                <button onclick="deleteStudent(${index})">Delete</button>
            </td>
        </tr>
        `;
    });
}

function deleteStudent(index) {
    students.splice(index, 1);
    saveToStorage();   // Update storage
    displayStudents();
}

function addPerformance(index) {
    const math = parseInt(prompt("Math score:"));
    const english = parseInt(prompt("English score:"));
    const science = parseInt(prompt("Science score:"));
    const social = parseInt(prompt("Social Studies score:"));

    const record = {
        form: students[index].form,
        subjects: {
            math,
            english,
            science,
            social
        }
    };

    students[index].performance.push(record);

    saveToStorage();   // Save results
    displayStudents();
}

function calculateAverage(student) {
    if (student.performance.length === 0) return 0;

    let total = 0;
    let count = 0;

    student.performance.forEach(record => {
        total += record.subjects.math +
                 record.subjects.english +
                 record.subjects.science +
                 record.subjects.social;
        count += 4;
    });

    return (total / count).toFixed(2);
}