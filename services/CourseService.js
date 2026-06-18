const Course = require('../models/Course');
const sequelize = require('../config/db');

class CourseService {
    async createCourse(CourseCode,CourseName, Credits, MajorID) {
        try {
            const course = await Course.create({
                CourseCode,
                CourseName,
                Credits,
                MajorID
            });
            return course;
        } catch (error) {
            console.error('Error creating course:', error);
            throw error;
        }
    }
    async getAllCoursebyMajor(MajorID) {
        try {
            const courses = await Course.findAll({
                where: { MajorID }
            });
            return courses;
        } catch (error) {
            console.error('Error fetching courses:', error);
            throw error;
        }
    }
    async updateCourse(CourseID, CourseCode, CourseName, Credits, MajorID) {
        try {
            const course = await Course.findByPk(CourseID);
            if (!course) {
                throw new Error('Course not found');
            }
            course.CourseCode = CourseCode;
            course.CourseName = CourseName;
            course.Credits = Credits;
            course.MajorID = MajorID;
            await course.save();
            return course;
        } catch (error) {
            console.error('Error updating course:', error);
            throw error;
        }
    }
    async deleteCourse(CourseID) {
        try {
            const course = await Course.findByPk(CourseID);
            if (!course) {
                throw new Error('Course not found');
            }
            if (course) {
                await course.destroy();
                return { message: 'Course deleted successfully' };
            }
        } catch (error) {
            console.error('Error deleting course:', error);
            throw error;
        }
    }
}


module.exports = CourseService;