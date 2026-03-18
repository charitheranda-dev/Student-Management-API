const express = require('express');
const router = express.Router();

// Import all controller functions
const { 
    createStudent, 
    getStudents, 
    getStudentById,
    updateStudent,
    deleteStudent
} = require('../controllers/studentController');

// Define the routes
router.post('/', createStudent);
router.get('/', getStudents);
router.get('/:id', getStudentById);
router.put('/:id', updateStudent);    // Route for updating
router.delete('/:id', deleteStudent); // Route for deleting

module.exports = router;