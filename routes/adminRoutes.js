const express = require('express');
const router = express.Router();
const AdminController = require('../controllers/AdminController');

router.post('/', (req, res) => AdminController.handleCreateAdmin(req, res));
router.get('/', (req, res) => AdminController.handleGetAllAdmins(req, res));
router.put('/:AdminID/access', (req, res) => AdminController.handleUpdateAdminLevel(req, res));
router.delete('/:AdminID', (req, res) => AdminController.handleDeleteAdmin(req, res));

module.exports = router;
