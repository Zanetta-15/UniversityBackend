const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Admin extends Model {}

Admin.init({
    AdminID: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    FirstName: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    LastName: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    Email: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true
    },
    Password: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    AccessLevel: {
        type: DataTypes.ENUM('Junior', 'Senior', 'Super'),
        allowNull: false
    }
}, {
    sequelize,
    modelName: 'Admin',
    tableName: 'Admin',
    timestamps: false
});

module.exports = Admin;