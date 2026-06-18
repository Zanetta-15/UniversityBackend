const DepartmentService = require('../services/DepartmentService');
const departmentService = new DepartmentService();

class DepartmentController {
  async handleCreateDepartment(req, res) {
    try {
      const { DeptName, Building, Budget } = req.body;
      const department = await departmentService.createDepartment(DeptName, Building, Budget);
      return res.status(201).json({
        success: true,
        message: 'Department created successfully',
        department
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async handleGetAllDepartments(req, res) {
    try {
      const departments = await departmentService.getAllDepartments();
      return res.status(200).json({
        success: true,
        departments
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async handleUpdateDepartment(req, res) {
    try {
      const { DeptID } = req.params;
      const { DeptName, Building, Budget } = req.body;
      const department = await departmentService.updateDepartment(DeptID, DeptName, Building, Budget);
      return res.status(200).json({
        success: true,
        message: 'Department updated successfully',
        department
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async handleDeleteDepartment(req, res) {
    try {
      const { DeptID } = req.params;
      const result = await departmentService.deleteDepartment(DeptID);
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

module.exports = new DepartmentController();
