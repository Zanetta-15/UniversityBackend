const express = require('express');
const router = express.Router();
const DepartmentController = require('../controllers/DepartmentController');

router.post('/', (req, res) => DepartmentController.handleCreateDepartment(req, res));
router.get('/', (req, res) => DepartmentController.handleGetAllDepartments(req, res));
router.put('/:DeptID', (req, res) => DepartmentController.handleUpdateDepartment(req, res));
router.delete('/:DeptID', (req, res) => DepartmentController.handleDeleteDepartment(req, res));

module.exports = router;
