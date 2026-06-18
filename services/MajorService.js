const Major = require('../models/Major');
const sequelize = require('../config/db');


class MajorService {
    async createMajor(MajorName, Description, DeptID) {
        try {
            const major = await Major.create({
                MajorName,
                Description,
                DeptID
            });
            return major;
        }catch(error){
            console.error('Error creating major:', error);
            throw error;
        }
    }
    async getAllMajorsbyDept(DeptID) {
        try{
            const majors = await Major.findAll({
                where: { DeptID }
            });
            return majors;  
        }catch(error){
            console.error('Error fetching majors:', error);
            throw error;
        }
    }
    async updateMajor(MajorID, MajorName, Description, DeptID) {
        try {
            const major = await Major.findByPk(MajorID);
            if (!major) {
                throw new Error('Major not found');
            }
            major.MajorName = MajorName;
            major.Description = Description;
            major.DeptID = DeptID;
            await major.save();
            return major;
        } catch (error) {
            console.error('Error updating major:', error);
            throw error;
        }
    }
    async deleteMajor(MajorID) {
        try {
            const major = await Major.findByPk(MajorID);
            if (!major) {
                throw new Error('Major not found');
            }
            await major.destroy();
            return { message: 'Major deleted successfully' };
        } catch (error) {
            console.error('Error deleting major:', error);
            throw error;
        }
    }
}

module.exports = MajorService;