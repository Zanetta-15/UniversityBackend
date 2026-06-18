const StudentService = require('../services/StudentService');
const studentService = new StudentService();

class StudentController {
  async handleCreateStudent(req, res) {
    try {
      const {
        StudentID,
        FirstName,
        LastName,
        DateOfBirth,
        Email,
        EnrollmentDate,
        MajorID,
        Status,
        IsActive
      } = req.body;

      const student = await studentService.createStudent(
        StudentID,
        FirstName,
        LastName,
        DateOfBirth,
        Email,
        EnrollmentDate,
        MajorID,
        Status,
        IsActive
      );

      return res.status(201).json({
        success: true,
        message: 'Student created successfully',
        student
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async handleGetAllStudents(req, res) {
    try {
      const students = await studentService.getAllStudents();
      return res.status(200).json({
        success: true,
        students
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async handleUpdateStudentStatus(req, res) {
    try {
      const { StudentID } = req.params;
      const { MajorID, Status } = req.body;

      const student = await studentService.updateStudentStatus(StudentID, MajorID, Status);
      return res.status(200).json({
        success: true,
        message: 'Student status updated successfully',
        student
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async handleDeleteStudent(req, res) {
    try {
      const { StudentID } = req.params;
      const result = await studentService.deleteStudent(StudentID);
      return res.status(200).json({
        success: true,
        message: result.message
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = new StudentController();
