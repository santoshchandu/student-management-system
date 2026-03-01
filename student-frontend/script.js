const BASE_URL = "http://localhost:8080/students";

// Load students when page loads
window.onload = function () {
    loadStudents();
};

// Fetch all students
function loadStudents() {
    fetch(BASE_URL)
        .then(response => response.json())
        .then(data => {
            let table = document.getElementById("studentTable");
            table.innerHTML = "";

            data.forEach(student => {
                table.innerHTML += `
                    <tr>
                        <td>${student.id}</td>
                        <td>${student.name}</td>
                        <td>${student.email}</td>
                        <td>${student.age}</td>
                        <td>${student.course}</td>
                        <td>
                            <button onclick="editStudent(${student.id}, '${student.name}', '${student.email}', ${student.age}, '${student.course}')">Edit</button>
                            <button onclick="deleteStudent(${student.id})">Delete</button>
                        </td>
                    </tr>
                `;
            });
        });
}

// Add Student
function addStudent() {

    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        age: parseInt(document.getElementById("age").value),
        course: document.getElementById("course").value
    };

    fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student)
    })
    .then(handleResponse)
    .then(() => {
        clearForm();
        loadStudents();
    })
    .catch(showError);
}

// Edit Student
function editStudent(id, name, email, age, course) {

    document.getElementById("studentId").value = id;
    document.getElementById("name").value = name;
    document.getElementById("email").value = email;
    document.getElementById("age").value = age;
    document.getElementById("course").value = course;

    document.getElementById("addBtn").classList.add("hidden");
    document.getElementById("updateBtn").classList.remove("hidden");
    document.getElementById("cancelBtn").classList.remove("hidden");
}

// Update Student
function updateStudent() {

    const id = document.getElementById("studentId").value;

    const updatedStudent = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        age: parseInt(document.getElementById("age").value),
        course: document.getElementById("course").value
    };

    fetch(BASE_URL + "/" + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedStudent)
    })
    .then(handleResponse)
    .then(() => {
        clearForm();
        loadStudents();
    })
    .catch(showError);
}

// Delete Student
function deleteStudent(id) {

    fetch(BASE_URL + "/" + id, {
        method: "DELETE"
    })
    .then(() => loadStudents())
    .catch(showError);
}

// Cancel Edit
function cancelEdit() {
    clearForm();
}

// Clear Form
function clearForm() {
    document.getElementById("studentId").value = "";
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("age").value = "";
    document.getElementById("course").value = "";

    document.getElementById("addBtn").classList.remove("hidden");
    document.getElementById("updateBtn").classList.add("hidden");
    document.getElementById("cancelBtn").classList.add("hidden");
}

// Handle Response
function handleResponse(response) {
    if (!response.ok) {
        return response.text().then(text => {
            throw new Error(text);
        });
    }
    return response.json();
}

// Show Error
function showError(error) {
    console.error("Error:", error.message);
    alert("Error: " + error.message);
}