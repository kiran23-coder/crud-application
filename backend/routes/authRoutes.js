const express = require('express');
const { check } = require('express-validator');
const { registerUser, loginUser, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Register user route
router.post(
  '/register',
  [
    check('name')
      .trim()
      .notEmpty()
      .withMessage('Name is required')
      .matches(/^[a-zA-Z]+(?:\s+[a-zA-Z]+)*$/)
      .withMessage('Name must contain only alphabets and spaces, and cannot start or end with a space'),
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 }),
  ],
  registerUser
);

// Login user route
router.post(
  '/login',
  [
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password is required').exists(),
  ],
  loginUser
);

// Get current user route (protected)
router.get('/me', protect, getMe);

module.exports = router;
