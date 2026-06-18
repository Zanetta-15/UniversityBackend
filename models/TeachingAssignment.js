const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class TeachingAssignment extends Model {}

TeachingAssignment.init({
    AssignmentID: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    LecID: {
        type: DataTypes.INTEGER,
        foreignKey: true,
        allowNull: false
    },
    CourseID: {
        type: DataTypes.INTEGER,
        foreignKey: true,
        allowNull: false
    },
    Semester: {
        type: DataTypes.STRING(10),
        allowNull: false
    },
    Year: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    sequelize,
    modelName: 'TeachingAssignment',
    tableName: 'TeachingAssignments',
    timestamps: false
});
                   
module.exports = TeachingAssignment;