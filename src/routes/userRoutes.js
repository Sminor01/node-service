const express = require('express');
const router = express.Router();
const { getUserById, getAllUsers, blockUser } = require('../controllers/userController');
const { authenticate, requireAdmin, requireOwnerOrAdmin } = require('../middlewares/auth');

router.get('/:id', authenticate, requireOwnerOrAdmin, getUserById);
router.get('/', authenticate, requireAdmin, getAllUsers);
router.patch('/:id/block', authenticate, requireOwnerOrAdmin, blockUser);

module.exports = router;