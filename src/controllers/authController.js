const bcrypt = require('bcrypt');
const { validationResult } = require('express-validator');
const User = require('../models/User');
const { generateToken } = require('../utils/jwt');

const register = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { fullName, dateOfBirth, email, password } = req.body;

        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(409).json({ error: 'User with this email already exists' });
        }

        const user = await User.create({
            fullName,
            dateOfBirth,
            email,
            password,
            role: 'user',
            status: 'active',
        });

        const userResponse = {
            id: user.id,
            fullName: user.fullName,
            dateOfBirth: user.dateOfBirth,
            email: user.email,
            role: user.role,
            status: user.status,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        };

        res.status(201).json({
            message: 'User registered successfully',
            user: userResponse,
        });
    } catch (error) {
        next(error);
    }
};

const login = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { email, password } = req.body;

        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        if (user.status !== 'active') {
            return res.status(403).json({ error: 'User account is not active' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        const token = generateToken({ id: user.id, email: user.email, role: user.role });

        const userResponse = {
            id: user.id,
            fullName: user.fullName,
            dateOfBirth: user.dateOfBirth,
            email: user.email,
            role: user.role,
            status: user.status,
        };

        res.json({
            message: 'Login successful',
            token,
            user: userResponse,
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    register,
    login,
};