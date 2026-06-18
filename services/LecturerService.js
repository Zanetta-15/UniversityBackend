const { Lecturer, Department, Course } = require('../models');

class LecturerService {

  async createLecturer({
    FirstName,
    LastName,
    Email,
    HireDate,
    DeptID
  }) {
    const department = await Department.findByPk(DeptID);

    if (!department) {
      throw new Error('Department not found');
    }

    const lecturer = await Lecturer.create({
      FirstName,
      LastName,
      Email,
      HireDate,
      DeptID
    });

    return lecturer;
  }

  async getLecturersByDepartment(DeptID) {
    const department = await Department.findByPk(DeptID);

    if (!department) {
      throw new Error('Department not found');
    }

    return Lecturer.findAll({
      where: { DeptID }
    });
  }

  async assignLecturerToCourse(lecturerId, courseId) {
    const lecturer = await Lecturer.findByPk(lecturerId);

    if (!lecturer) {
      throw new Error('Lecturer not found');
    }

    const course = await Course.findByPk(courseId);

    if (!course) {
      throw new Error('Course not found');
    }

    await lecturer.addCourse(course);

    return lecturer;
  }

  async updateLecturerDepartment(lecturerId, DeptID) {
    const lecturer = await Lecturer.findByPk(lecturerId);

    if (!lecturer) {
      throw new Error('Lecturer not found');
    }

    const department = await Department.findByPk(DeptID);

    if (!department) {
      throw new Error('Department not found');
    }

    lecturer.DeptID = DeptID;
    await lecturer.save();

    return lecturer;
  }

  async deleteLecturer(lecturerId) {
    const lecturer = await Lecturer.findByPk(lecturerId);

    if (!lecturer) {
      throw new Error('Lecturer not found');
    }

    const courses = await lecturer.getCourses();

    if (courses.length > 0) {
      throw new Error('Cannot delete lecturer assigned to courses');
    }

    await lecturer.destroy();

    return true;
  }
}

module.exports = new LecturerService();