const express = require('express');
const router = express.Router();
const LecturerController = require('../controllers/LecturerController');

router.post('/', (req, res) => LecturerController.handleCreateLecturer(req, res));
router.get('/dept/:DeptID', (req, res) => LecturerController.handleGetLecturersByDepartment(req, res));
router.post('/assign', (req, res) => LecturerController.handleAssignLecturerToCourse(req, res));
router.put('/:lecturerId/department', (req, res) => LecturerController.handleUpdateLecturerDepartment(req, res));
router.delete('/:lecturerId', (req, res) => LecturerController.handleDeleteLecturer(req, res));

module.exports = router;
