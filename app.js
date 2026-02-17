const express = require('express');
const app = express();

app.use(express.json());

// Middleware to log request method and URL
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Sample student data
const students = [
    { id: 1, name: "Goutham", department: "CSE" },
    { id: 2, name: "Rahul", department: "ECE" }
];

// Home Route
app.get("/", (req, res) => {
    res.json({ message: "Welcome to Student Information Management System" });
});

// Get all students
app.get("/students", (req, res) => {
    res.json(students);
});

// Get student by ID
app.get("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
