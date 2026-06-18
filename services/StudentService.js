const Student = require('../models/Student');
const Major = require('../models/Major');
const sequelize = require('../config/db');

class StudentService {
    async createStudent(StudentID, FirstName, LastName, DateOfBirth, Email, EnrollmentDate, MajorID, Status, IsActive) {

        try {
            const student = await Student.create({
                StudentID,
                FirstName,
                LastName,
                DateOfBirth,
                Email,
                EnrollmentDate,
                MajorID,
                Status,
                IsActive
            });
            return student;
        } catch (error) {
            console.error('Error creating student:', error);
            throw error;
        }
    }
    async getAllStudents() {
        try {
            const students = await Student.findAll({
                include: [{
                    model: Major,
                    attributes: ['MajorName']
                }]
            });
            return students;
        } catch (error) {
            console.error('Error fetching students:', error);
            throw error;
        }
    }
    async updateStudentStatus(StudentID, MajorID, Status) {
        try {
            const student = await Student.findByPk(StudentID);
            if (!student) {
                throw new Error('Student not found');
            }
            student.MajorID = MajorID;
            student.Status = Status;
            await student.save();
            return student;
        } catch (error) {
            console.error('Error updating student status:', error);
            throw error;
        }
    }
    async deleteStudent(StudentID) {
        try {
            const student = await Student.findByPk(StudentID);
            if (!student) {
                throw new Error('Student not found');
            }
            await student.destroy();
            return { message: 'Student deleted successfully' };
        }   catch (error) {
            console.error('Error deleting student:', error);
            throw error;
        }
    }
}

module.exports = StudentService;
