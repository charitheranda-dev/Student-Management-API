const Student = require('../models/studentModel');

// @desc    Create a new student
// @route   POST /api/students
// @access  Public
const createStudent = async (req, res) => {
    try {
        const { name, email, age, course } = req.body;

        if (!name || !email || !age || !course) {
            return res.status(400).json({ success: false, message: 'Please provide all required fields' });
        }

        const studentExists = await Student.findOne({ email });
        if (studentExists) {
            return res.status(400).json({ success: false, message: 'Student with this email already exists' });
        }

        const student = await Student.create({ name, email, age, course });

        res.status(201).json({ success: true, message: 'Student created successfully', data: student });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

// @desc    Get all students
// @route   GET /api/students
// @access  Public
const getStudents = async (req, res) => {
    try {
        const students = await Student.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, count: students.length, data: students });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

// @desc    Get a single student by ID
// @route   GET /api/students/:id
// @access  Public
const getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }

        res.status(200).json({ success: true, data: student });
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(404).json({ success: false, message: 'Student not found (Invalid ID format)' });
        }
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

// @desc    Update a student
// @route   PUT /api/students/:id
// @access  Public
const updateStudent = async (req, res) => {
    try {
        let student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }

        // Update the student with the new data from req.body
        student = await Student.findByIdAndUpdate(req.params.id, req.body, {
            new: true, // This returns the newly updated document
            runValidators: true // This ensures the updated data follows the model rules
        });

        res.status(200).json({ success: true, message: 'Student updated successfully', data: student });
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(404).json({ success: false, message: 'Student not found (Invalid ID format)' });
        }
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

// @desc    Delete a student
// @route   DELETE /api/students/:id
// @access  Public
const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }

        // Delete the student from the database
        await student.deleteOne();

        res.status(200).json({ success: true, message: 'Student deleted successfully', data: {} });
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(404).json({ success: false, message: 'Student not found (Invalid ID format)' });
        }
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

// Export all five functions
module.exports = {
    createStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
};