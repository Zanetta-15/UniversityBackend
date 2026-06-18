const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Course extends Model {}

Course.init({
    CourseID: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    CourseCode: {
        type: DataTypes.STRING(20),
        allowNull: false
    },
    CourseName: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    Credits: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    MajorID: {
        type: DataTypes.INTEGER,
        foreignKey: true,
        allowNull: false
    }
}, {
    sequelize,
    modelName: 'Course',
    tableName: 'Course',
    timestamps: false
});

module.exports = Course;