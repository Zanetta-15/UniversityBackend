const CourseService = require('../services/CourseService');
const courseService = new CourseService();

class CourseController {
  async handleCreateCourse(req, res) {
    try {
      const { CourseCode, CourseName, Credits, MajorID } = req.body;
      const course = await courseService.createCourse(CourseCode, CourseName, Credits, MajorID);
      return res.status(201).json({
        success: true,
        message: 'Course created successfully',
        course
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async handleGetCoursesByMajor(req, res) {
    try {
      const { MajorID } = req.params;
      const courses = await courseService.getAllCoursebyMajor(MajorID);
      return res.status(200).json({
        success: true,
        courses
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async handleUpdateCourse(req, res) {
    try {
      const { CourseID } = req.params;
      const { CourseCode, CourseName, Credits, MajorID } = req.body;
      const course = await courseService.updateCourse(CourseID, CourseCode, CourseName, Credits, MajorID);
      return res.status(200).json({
        success: true,
        message: 'Course updated successfully',
        course
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async handleDeleteCourse(req, res) {
    try {
      const { CourseID } = req.params;
      const result = await courseService.deleteCourse(CourseID);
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

module.exports = new CourseController();
