const express = require('express');
const router = express.Router();
const {
  getSystemStats,
  getAllUsers,
  toggleLockUser,
  changeUserRole,
  deleteUser,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect, authorize('admin'));

router.get('/stats', getSystemStats);
router.get('/users', getAllUsers);
router.put('/users/:id/toggle-lock', toggleLockUser);
router.put('/users/:id/role', changeUserRole);
router.delete('/users/:id', deleteUser);

module.exports = router;
