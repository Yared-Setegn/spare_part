/**
 * Auth Controller
 * Handles HTTP requests for authentication
 */

import authService from '../services/authService.js';
import asyncHandler from '../middlewares/asyncHandler.js';
import upload from '../utils/multerConfig.js';
import path from 'path';

/**
 * @desc    Register user
 * @route   POST /api/auth/register
 * @access  Public
 */
export const register = asyncHandler(async (req, res) => {
  const result = await authService.register(req.body);
  res.status(201).json({
    success: true,
    data: result
  });
});

/**
 * @desc    Login user
 * @route   POST /api/auth/login
 * @access  Public
 */
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const result = await authService.login(email, password);
  res.json({
    success: true,
    data: result
  });
});

/**
 * @desc    Get current user
 * @route   GET /api/auth/me
 * @access  Private
 */
export const getMe = asyncHandler(async (req, res) => {
  const user = await authService.getCurrentUser(req.user.id);
  res.json({
    success: true,
    data: user
  });
});


/**
 * @desc Update current user's profile (admin or user)
 * @route PUT /api/auth/profile
 * @access Private
 */
export const updateProfile = asyncHandler(async (req, res) => {
  // multer will have populated req.file if an image was uploaded
  const updates = {};
  if (req.body.name) updates.name = req.body.name;
  if (req.body.phone) updates.phone = req.body.phone;
  if (req.body.address) updates.address = req.body.address;
  if (req.body.bio) updates.bio = req.body.bio;

  if (req.file) {
    // store accessible path relative to /uploads
    const filename = path.basename(req.file.path);
    updates.profileImage = `/uploads/${filename}`;
  }

  const updated = await authService.updateProfile(req.user.id, updates);

  res.json({ success: true, data: updated });
});


