const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Departments extends Model {}

Departments.init({
    DeptID: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    DeptName: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    Building: {
        type: DataTypes.STRING(100)
    },
    Budget: {
        type: DataTypes.DECIMAL(12, 2)
    }
},
{
    sequelize,
    modelName: 'Department',
    tableName: 'Departments',
    timestamps: false
});

module.exports = Departments;