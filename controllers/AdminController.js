const AdminService = require('../services/AdminService');
const adminService = new AdminService();

class AdminController {
  async handleCreateAdmin(req, res) {
    try {
      const { AdminID, FirstName, LastName, Email, Password, AccessLevel } = req.body;
      const admin = await adminService.createAdmin(AdminID, FirstName, LastName, Email, Password, AccessLevel);
      return res.status(201).json({
        success: true,
        message: 'Admin created successfully',
        admin
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async handleGetAllAdmins(req, res) {
    try {
      const admins = await adminService.getAllAdmins();
      return res.status(200).json({
        success: true,
        admins
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async handleUpdateAdminLevel(req, res) {
    try {
      const { AdminID } = req.params;
      const { AccessLevel } = req.body;
      const admin = await adminService.updateAdminLevel(AdminID, AccessLevel);
      return res.status(200).json({
        success: true,
        message: 'Admin access level updated successfully',
        admin
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  async handleDeleteAdmin(req, res) {
    try {
      const { AdminID } = req.params;
      const result = await adminService.deleteAdmin(AdminID);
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

module.exports = new AdminController();
