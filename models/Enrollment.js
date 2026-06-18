const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Enrollment extends Model {}

Enrollment.init({
    EnrollmentID: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    StudentID: {
        type: DataTypes.INTEGER,
        foreignKey: true,
        allowNull: false
    },
    CourseID: {
        type: DataTypes.INTEGER,
        foreignKey: true,
        allowNull: false
    },
    EnrollmentDate: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    Grade: {
        type: DataTypes.STRING(2)
    }

}, {
    sequelize,
    modelName: 'Enrollment',
    tableName: 'Enrollment',
    timestamps: false
});

module.exports = Enrollment;
