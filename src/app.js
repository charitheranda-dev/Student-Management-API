require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoSanitize = require('express-mongo-sanitize');
const connectDB = require('./config/db');

// Import Custom Middlewares
const { errorHandler } = require('./middleware/errorMiddleware');
const { logger } = require('./middleware/loggerMiddleware');

// Initialize express app
const app = express();

// Connect to MongoDB
connectDB();

// --- Middleware Requirements ---
app.use(cors()); // CORS support 
app.use(express.json()); // Body parser
app.use(mongoSanitize()); // Input sanitization against NoSQL Injection 
app.use(logger); // Logging middleware [cite: 57]

// Default route
app.get('/', (req, res) => {
    res.send('Student Management System API is fully operational!');
});

// --- API Endpoints ---
app.use('/api/students', require('./routes/studentRoutes')); // [cite: 39]

// --- Centralized Error Handling ---
app.use(errorHandler); // Global error handler [cite: 55, 62]

// Define the port
const PORT = process.env.PORT || 5000;

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});