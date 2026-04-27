const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: 'postgres',
    }
);

const testConnection = async () => {
    try {
        await sequelize.authenticate();
        console.log('Подключение к PostgreSQL установлено');
    } catch (error) {
        console.error('Ошибка подключения:', error.message);
        process.exit(1);
    }
};

module.exports = { sequelize, testConnection };