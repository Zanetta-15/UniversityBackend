const Admin = require('../models/Admin');
const sequelize = require('../config/db');

class AdminService {
    async createAdmin(AdminID, FirstName, LastName, Email, Password, AccessLevel) {
        try {
            const admin = await Admin.create({
                AdminID,
                FirstName,
                LastName,
                Email,
                Password,
                AccessLevel
            });
            return admin;
        } catch (error) {
            console.error('Error creating admin:', error);
            throw error;
        }    
        
    }
    async getAllAdmins() {
        try {
            const admins = await Admin.findAll();
            return admins;
        } catch (error) {
            console.error('Error fetching admins:', error);
            throw error;
        }
    }
    async updateAdminLevel(AdminID, AccessLevel) {
        try {
            const admin = await Admin.findByPk(AdminID);
            if (!admin) {
                throw new Error('Admin not found');
            }
            admin.AccessLevel = AccessLevel;
            await admin.save();
            return admin;
        } catch (error) {
            console.error('Error updating admin level:', error);
            throw error;
        }
    }
    async deleteAdmin(AdminID) {
        try {
            const admin = await Admin.findByPk(AdminID);
            if (!admin) {
                throw new Error('Admin not found');
            }
            await admin.destroy();
            return { message: 'Admin deleted successfully' };
        } catch (error) {
            console.error('Error deleting admin:', error);
            throw error;
        }
    }
}

module.exports = AdminService;