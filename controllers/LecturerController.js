const lecturerService = require('../services/LecturerService');

class LecturerController {
  async handleCreateLecturer(req, res) {
    try {
      const { FirstName, LastName, Email, HireDate, DeptID } = req.body;
      const lecturer = await lecturerService.createLecturer({ FirstName, LastName, Email, HireDate, DeptID });
      return res.status(201).json({
        success: true,
        message: 'Lecturer created successfully',
        lecturer
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async handleGetLecturersByDepartment(req, res) {
    try {
      const { DeptID } = req.params;
      const lecturers = await lecturerService.getLecturersByDepartment(DeptID);
      return res.status(200).json({
        success: true,
        lecturers
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async handleAssignLecturerToCourse(req, res) {
    try {
      const { lecturerId, courseId } = req.body;
      const lecturer = await lecturerService.assignLecturerToCourse(lecturerId, courseId);
      return res.status(200).json({
        success: true,
        message: 'Lecturer assigned to course successfully',
        lecturer
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async handleUpdateLecturerDepartment(req, res) {
    try {
      const { lecturerId } = req.params;
      const { DeptID } = req.body;
      const lecturer = await lecturerService.updateLecturerDepartment(lecturerId, DeptID);
      return res.status(200).json({
        success: true,
        message: 'Lecturer department updated successfully',
        lecturer
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async handleDeleteLecturer(req, res) {
    try {
      const { lecturerId } = req.params;
      await lecturerService.deleteLecturer(lecturerId);
      return res.status(200).json({
        success: true,
        message: 'Lecturer deleted successfully'
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = new LecturerController();
