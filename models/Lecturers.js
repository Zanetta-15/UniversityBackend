const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Lecturers extends Model {}

Lecturers.init({
    LecID: {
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
    HireDate: {
        type: DataTypes.DATEONLY
    },
    DeptID: {
        type: DataTypes.INTEGER,
        foreignKey: true,
        allowNull: false
    }
}, {
    sequelize,
    modelName: 'Lecturer',
    tableName: 'Lecturer',
    timestamps: false
});

module.exports = Lecturers;