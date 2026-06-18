const Department = require('../models/Departments');
const sequelize = require('../config/db');

class DepartmentService {
    async createDepartment(DeptName, Building, Budget) {
        try {
            const department = await Department.create({
                DeptName,
                Building,
                Budget
            });
            return department;
        } catch (error) {
            console.error('Error creating department:', error);
            throw error;
        }
    }
    async getAllDepartments() {
        try {
            const departments = await Department.findAll();
            return departments;
        } catch (error) {
            console.error('Error fetching departments:', error);
            throw error;
        }
    }
    async updateDepartment(DeptID, DeptName, Building, Budget) {
        try {
            const department = await Department.findByPk(DeptID);
            if (!department) {
                throw new Error('Department not found');
            }
            department.DeptName = DeptName;
            department.Building = Building;
            department.Budget = Budget;
            await department.save();
            return department;
        }catch(error){
            console.error('Error updating department:', error);
            throw error;
        }
    }
    async deleteDepartment(DeptID) {
        try {
            const department = await Department.findByPk(DeptID);
            if (!department) {
                throw new Error('Department not found');
            }
            await department.destroy();
            return { message: 'Department deleted successfully' };
        } catch (error) {
            console.error('Error deleting department:', error);
            throw error;
        }
    }
}

module.exports = DepartmentService;
