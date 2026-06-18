const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Student extends Model {}

Student.init({
    StudentID: {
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
    DateOfBirth: {
        type: DataTypes.DATEONLY
    },
    Email: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true
    },
    EnrollmentDate: {
        type: DataTypes.DATEONLY
    },
    MajorID: {
        type: DataTypes.INTEGER,
        foreignKey: true,
        allowNull: false
    },
    Status: {
        type: DataTypes.ENUM('Active', 'Graduated', 'Suspended', 'Withdrawn')
    },
    IsActive: {
        type: DataTypes.BOOLEAN
    }
}, {
    sequelize,
    modelName: 'Student',
    tableName: 'student',
    timestamps: false
});

module.exports = Student;
