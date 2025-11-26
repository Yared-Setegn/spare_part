/**
 * Admin Auth Controller
 * Handles HTTP requests for admin authentication
 */

import adminAuthService from '../services/adminAuthService.js';
import asyncHandler from '../middlewares/asyncHandler.js';

/**
 * @desc    Admin login
 * @route   POST /api/admin/login
 * @access  Public
 */
export const adminLogin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Please provide email and password'
    });
  }

  const result = await adminAuthService.login(email, password);
  
  res.json({
    success: true,
    data: result
  });
});

/**
 * @desc    Get admin profile
 * @route   GET /api/admin/profile
 * @access  Private (Admin)
 */
export const getAdminProfile = asyncHandler(async (req, res) => {
  const admin = await adminAuthService.getProfile(req.user.id);
  
  res.json({
    success: true,
    data: admin
  });
});

/**
 * @desc    Update admin credentials
 * @route   PUT /api/admin/credentials
 * @access  Private (Admin)
 */
export const updateAdminCredentials = asyncHandler(async (req, res) => {
  const { email, password, name, currentPassword } = req.body;
  
  // Verify current password before allowing changes
  if (!currentPassword) {
    return res.status(400).json({
      success: false,
      message: 'Current password is required'
    });
  }

  // Verify current password
  const Admin = (await import('../models/Admin.js')).default;
  const admin = await Admin.findById(req.user.id).select('+password');
  
  if (!admin) {
    return res.status(404).json({
      success: false,
      message: 'Admin not found'
    });
  }

  const isMatch = await admin.matchPassword(currentPassword);
  
  if (!isMatch) {
    return res.status(401).json({
      success: false,
      message: 'Current password is incorrect'
    });
  }

  // Update credentials
  const updates = {};
  if (email) updates.email = email;
  if (password) updates.password = password;
  if (name) updates.name = name;

  const updatedAdmin = await adminAuthService.updateCredentials(req.user.id, updates);
  
  res.json({
    success: true,
    message: 'Credentials updated successfully',
    data: updatedAdmin
  });
});
