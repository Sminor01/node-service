const User = require('../models/User');

const getUserById = async (req, res, next) => {
    try {
        const userId = parseInt(req.params.id);
        const user = await User.findByPk(userId, {
            attributes: { exclude: ['password'] },
        });

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json(user);
    } catch (error) {
        next(error);
    }
};

const getAllUsers = async (req, res, next) => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ['password'] },
            order: [['createdAt', 'DESC']],
        });

        res.json(users);
    } catch (error) {
        next(error);
    }
};

const blockUser = async (req, res, next) => {
    try {
        const userId = parseInt(req.params.id);
        const user = await User.findByPk(userId);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        user.status = 'not active';
        await user.save();

        const userResponse = {
            id: user.id,
            fullName: user.fullName,
            dateOfBirth: user.dateOfBirth,
            email: user.email,
            role: user.role,
            status: user.status,
            updatedAt: user.updatedAt,
        };

        res.json({
            message: 'User blocked successfully',
            user: userResponse,
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getUserById,
    getAllUsers,
    blockUser,
};