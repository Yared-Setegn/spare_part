/**
 * Admin Auth Routes
 * API endpoints for admin authentication
 */

import express from 'express';
import { adminLogin, getAdminProfile, updateAdminCredentials } from '../controllers/adminAuthController.js';
import { protect, adminOnly } from '../middlewares/auth.js';

const router = express.Router();

// Public routes
router.post('/login', adminLogin);

// Protected admin routes
router.get('/profile', protect, adminOnly, getAdminProfile);
router.put('/credentials', protect, adminOnly, updateAdminCredentials);

export default router;
