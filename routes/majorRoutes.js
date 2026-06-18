const express = require('express');
const router = express.Router();
const MajorController = require('../controllers/MajorController');

router.post('/', (req, res) => MajorController.handleCreateMajor(req, res));
router.get('/dept/:DeptID', (req, res) => MajorController.handleGetMajorsByDept(req, res));
router.put('/:MajorID', (req, res) => MajorController.handleUpdateMajor(req, res));
router.delete('/:MajorID', (req, res) => MajorController.handleDeleteMajor(req, res));

module.exports = router;
