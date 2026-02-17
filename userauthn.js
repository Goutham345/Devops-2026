const express = require('express');
const app = express();

app.use(express.json());

let users = [];
let loggedInUser = null;

// Register
app.post("/register", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "All fields required" });
    }

    users.push({ username, password }); // In real app, hash password
    res.status(201).json({ message: "User registered successfully" });
});

// Login
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    loggedInUser = user;
    res.json({ message: "Login successful" });
});

// Authentication Middleware
function authMiddleware(req, res, next) {
    if (!loggedInUser) {
        return res.status(403).json({ message: "Access denied. Please login." });
    }
    next();
}

// Protected Route
app.get("/dashboard", authMiddleware, (req, res) => {
    res.json({ message: "Welcome to Dashboard" });
});

app.listen(3000, () => console.log("Server running on port 3000"));
