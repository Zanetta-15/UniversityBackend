const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Major extends Model {}

Major.init({
    MajorID: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    MajorName: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    Description: {
        type: DataTypes.TEXT
    },
    DeptID: {
        type: DataTypes.INTEGER,
        foreignKey: true,
        allowNull: false
    }
}, {
    sequelize,
    modelName: 'Major',
    tableName: 'Major',
    timestamps: false
});

module.exports = Major;