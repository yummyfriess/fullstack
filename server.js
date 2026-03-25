const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware to read form data
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files (HTML, CSS, images)
app.use(express.static(path.join(__dirname, "public")));

// Fake users (for testing)
const users = [
    { username: "admin", password: "1234" },
    { username: "user", password: "pass" }
];

// Handle login
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    const user = users.find(
        u => u.username === username && u.password === password
    );

    if (user) {
        res.send("<h1>✅ Login successful!</h1>");
    } else {
        res.send("<h1>❌ Wrong username or password</h1>");
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});