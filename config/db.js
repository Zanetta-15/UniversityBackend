const { Sequelize } = require('sequelize');
const sequelize = new Sequelize(
    {
        database:'UniversityDB',
        username:'root',
        password:'party123Z',

        host: 'localhost',
        port: '3306',
        dialect: 'mysql',
        define:{
            timestamps:false,
            underscored: false,
            freezeTableName: true
    }}
);

module.exports = sequelize;