/**
 * Auth Routes
 * API endpoints for authentication
 */

import express from 'express';
import { register, login, getMe, updateProfile } from '../controllers/authController.js';
import { protect } from '../middlewares/auth.js';
import upload from '../utils/multerConfig.js';
import validate from '../middlewares/validate.js';
import { registerSchema, loginSchema } from '../validators/authValidator.js';

const router = express.Router();

// Debug route
router.get('/test', (req, res) => {
  res.json({ 
    message: "Auth routes are accessible",
    timestamp: new Date().toISOString(),
    routes: ["/register", "/login", "/me"]
  });
});

// Public routes
console.log('📝 Setting up /register route...');
router.post('/register', validate(registerSchema), register);
console.log('📝 Setting up /login route...');
router.post('/login', validate(loginSchema), login);

// Protected routes
router.get('/me', protect, getMe);
// Update profile (including optional profileImage upload)
router.put('/profile', protect, upload.single('profileImage'), updateProfile);

export default router;

