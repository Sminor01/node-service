const { verifyToken } = require('../utils/jwt');
const User = require('../models/User');

const authenticate = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ error: 'Token not provided' });
        }

        const token = authHeader.split(' ')[1];
        const decoded = verifyToken(token);

        if (!decoded) {
            return res.status(401).json({ message: 'Invalid or expired token' });
        }

        const user = await User.findByPk(decoded.id, {
            attributes: {exclude: ['password']}
        });

        if (!user) {
            return res.status(401).json({ error: 'User not found' });
        }

        if (user.status !== 'active') {
            return res.status(403).json({ error: 'User is not active' });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({ error: 'Authentication failed' });
    }
};

const requireAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Access denied. Admin role required.' });
    }
    next();
};

const requireOwnerOrAdmin = (req, res, next) => {
    const requestedUserId = parseInt(req.params.id);
    const currentUserId = req.user.id;
    
    if (req.user.role !== 'admin' && currentUserId !== requestedUserId) {
        return res.status(403).json({ error: 'Access denied. You can only access your own data.' });
    }
    
    next();
};

module.exports = {
    authenticate,
    requireAdmin,
    requireOwnerOrAdmin,
};