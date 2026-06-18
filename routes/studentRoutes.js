const express = require('express');
const router = express.Router();
const StudentController = require('../controllers/StudentController');

router.post('/', (req, res) => StudentController.handleCreateStudent(req, res));
router.get('/', (req, res) => StudentController.handleGetAllStudents(req, res));
router.put('/:StudentID/status', (req, res) => StudentController.handleUpdateStudentStatus(req, res));
router.delete('/:StudentID', (req, res) => StudentController.handleDeleteStudent(req, res));

module.exports = router;
