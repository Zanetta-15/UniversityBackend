const express = require('express');
const router = express.Router();
const CourseController = require('../controllers/CourseController');

router.post('/', (req, res) => CourseController.handleCreateCourse(req, res));
router.get('/major/:MajorID', (req, res) => CourseController.handleGetCoursesByMajor(req, res));
router.put('/:CourseID', (req, res) => CourseController.handleUpdateCourse(req, res));
router.delete('/:CourseID', (req, res) => CourseController.handleDeleteCourse(req, res));

module.exports = router;
