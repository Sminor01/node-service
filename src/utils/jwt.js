const jwt = require('jsonwebtoken');
require('dotenv').config();

const generateToken = (payload) => {
    return jwt.sign(payload, process.env.JWT_SECRET, 
        { expiresIn: process.env.JWT_EXPIRES_IN || '24h' });
};

const verifyToken = (toker) => {
    try {
        return jwt.verify(toker, process.env.JWT_SECRET); 
    } catch (error) {
        return null;
    }
};

module.exports = {
    generateToken,
    verifyToken,
}