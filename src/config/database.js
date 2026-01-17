const { Sequelize } = require('sequelize');
require('dotenv').config();

const dbPassword = process.env.DB_PASSWORD && process.env.DB_PASSWORD.trim() !== '' 
    ? process.env.DB_PASSWORD 
    : undefined;

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    dbPassword,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: 'postgres',
        logging: process.env.NODE_ENV === 'development' ? console.log : false,
    }
);

const testConnection = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Database connection established successfully.');
    } catch (error) {
        console.error('❌ Unable to connect to the database:', error);
    }
};

module.exports = { sequelize, testConnection };