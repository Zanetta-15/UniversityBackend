const express = require('express');
const router = express.Router();

const studentRoutes = require('./studentRoutes');
const courseRoutes = require('./courseRoutes');
const departmentRoutes = require('./departmentRoutes');
const majorRoutes = require('./majorRoutes');
const adminRoutes = require('./adminRoutes');
const lecturerRoutes = require('./lecturerRoutes');

router.use('/students', studentRoutes);
router.use('/courses', courseRoutes);
router.use('/departments', departmentRoutes);
router.use('/majors', majorRoutes);
router.use('/admins', adminRoutes);
router.use('/lecturers', lecturerRoutes);

module.exports = router;
