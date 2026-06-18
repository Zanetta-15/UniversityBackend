const MajorService = require('../services/MajorService');
const majorService = new MajorService();

class MajorController {
  async handleCreateMajor(req, res) {
    try {
      const { MajorName, Description, DeptID } = req.body;
      const major = await majorService.createMajor(MajorName, Description, DeptID);
      return res.status(201).json({
        success: true,
        message: 'Major created successfully',
        major
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async handleGetMajorsByDept(req, res) {
    try {
      const { DeptID } = req.params;
      const majors = await majorService.getAllMajorsbyDept(DeptID);
      return res.status(200).json({
        success: true,
        majors
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async handleUpdateMajor(req, res) {
    try {
      const { MajorID } = req.params;
      const { MajorName, Description, DeptID } = req.body;
      const major = await majorService.updateMajor(MajorID, MajorName, Description, DeptID);
      return res.status(200).json({
        success: true,
        message: 'Major updated successfully',
        major
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async handleDeleteMajor(req, res) {
    try {
      const { MajorID } = req.params;
      const result = await majorService.deleteMajor(MajorID);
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

module.exports = new MajorController();
