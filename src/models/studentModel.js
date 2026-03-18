const mongoose = require('mongoose');

// Define the Student Schema
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a student name'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Please add an email'],
        unique: true, // Email must be unique for each student
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Please add a valid email'
        ]
    },
    age: {
        type: Number,
        required: [true, 'Please add the student age']
    },
    course: {
        type: String,
        required: [true, 'Please add a course name'],
        trim: true
    },
    createdAt: {
        type: Date,
        default: Date.now // Automatically sets the current date and time
    }
});

// Export the model
module.exports = mongoose.model('Student', studentSchema);