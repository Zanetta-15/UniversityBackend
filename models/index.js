const Lecturer = require('./Lecturers');
const Department = require('./Departments');
const Course = require('./Course');
const Student = require('./Student');
const Admin = require('./Admin');
const Major = require('./Major');
const Enrollment = require('./Enrollment');
const TeachingAssignment = require('./TeachingAssignment');

Department.hasMany(Major, { foreignKey: 'DeptID' });
Major.belongsTo(Department, { foreignKey: 'DeptID' });

Major.hasMany(Student, { foreignKey: 'MajorID' });
Student.belongsTo(Major, { foreignKey: 'MajorID' });

Major.hasMany(Course, { foreignKey: 'MajorID' });
Course.belongsTo(Major, { foreignKey: 'MajorID' });

Department.hasMany(Lecturer, { foreignKey: 'DeptID' });
Lecturer.belongsTo(Department, { foreignKey: 'DeptID' });

Lecturer.belongsToMany(Course, {
  through: TeachingAssignment,
  foreignKey: 'LecID',
  otherKey: 'CourseID'
});

Course.belongsToMany(Lecturer, {
  through: TeachingAssignment,
  foreignKey: 'CourseID',
  otherKey: 'LecID'
});

Student.belongsToMany(Course, {
  through: Enrollment,
  foreignKey: 'StudentID',
  otherKey: 'CourseID'
});

Course.belongsToMany(Student, {
  through: Enrollment,
  foreignKey: 'CourseID',
  otherKey: 'StudentID'
});

module.exports = {
  Lecturer,
  Department,
  Course,
  Student,
  Admin,
  Major,
  Enrollment,
  TeachingAssignment
};
