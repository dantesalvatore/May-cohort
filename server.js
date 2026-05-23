// Load environment variables from .env file
require('dotenv').config();

const express = require('express');
const app = express();
const PORT = process.env.PORT;

// -------------------------------------------------------------
// CUSTOM MIDDLEWARE
// -------------------------------------------------------------

// 1. Custom Request Logger Middleware
// Logs the HTTP method, URL path, and timestamp for every incoming request
app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} request to ${req.url}`);
    next(); // Pass control to the next middleware/route handler
});

// 2. Built-in JSON parsing middleware
app.use(express.json());

// 3. Custom JSON Syntax Error Handling Middleware
// Catches malformed JSON payloads before they hit route handlers
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        console.error(`[Malformed JSON Error]: ${err.message}`);
        return res.status(400).json({ 
            status: "error",
            message: "Invalid JSON format payload provided." 
        });
    }
    next();
});

// -------------------------------------------------------------
// ROUTE HANDLERS
// -------------------------------------------------------------

// GET / -> Responds with a simple string
app.get('/', (req, res) => {
    res.send("my week 2 API");
});

// POST /user -> Accepts name and email, responds with a greeting
app.post('/user', (req, res) => {
    const { name, email } = req.body;

    // Simple validation to ensure required fields are present
    if (!name || !email) {
        return res.status(400).json({
            status: "error",
            message: "Both 'name' and 'email' fields are required in the request body."
        });
    }

    res.send(`hello ${name}`);
});

// GET /user/:id -> Dynamic route returning the provided ID parameter
app.get('/user/:id', (req, res) => {
    const userId = req.params.id;
    
    res.json({
        status: "success",
        userId: userId,
        message: `Fetched details for user ID ${userId}`
    });
});

// -------------------------------------------------------------
// SERVER START
// -------------------------------------------------------------
app.listen(PORT, () => {
    console.log(`Server successfully running on port ${PORT}`);
});