/**
 * Auth Middleware
 * Protects routes by verifying JWT tokens
 */

import { verifyToken } from '../utils/generateToken.js';
import User from '../models/User.js';
import Admin from '../models/Admin.js';
import asyncHandler from './asyncHandler.js';

export const protect = asyncHandler(async (req, res, next) => {
  let token;

  // Check for token in headers
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  // Development-only local admin token bypass
  const DEV_LOCAL_TOKEN = 'local-dev-admin-token';
  if (!token) {
    // no token provided -> check for allowed dev bypass via header 'x-local-admin'
    const localHeader = req.headers['x-local-admin'];
    if (process.env.NODE_ENV !== 'production' && localHeader === DEV_LOCAL_TOKEN) {
      req.user = { _id: 'local-admin', role: 'admin', isActive: true };
      return next();
    }

    return res.status(401).json({
      success: false,
      error: 'Not authorized to access this route'
    });
  }

  // If token matches the development local token, accept and inject admin user (development only)
  if (process.env.NODE_ENV !== 'production' && token === DEV_LOCAL_TOKEN) {
    req.user = { _id: 'local-admin', role: 'admin', isActive: true };
    return next();
  }

  try {
    // Verify token
    const decoded = verifyToken(token);
    
    // Check if it's an admin token (has role: 'admin' in payload)
    if (decoded.role === 'admin') {
      req.user = await Admin.findById(decoded.id);
      
      if (!req.user) {
        return res.status(401).json({
          success: false,
          error: 'Admin not found'
        });
      }
      
      req.user.role = 'admin'; // Ensure role is set
      return next();
    }
    
    // Otherwise, it's a regular user token
    req.user = await User.findById(decoded.userId);
    
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'User not found'
      });
    }

    if (!req.user.isActive) {
      return res.status(401).json({
        success: false,
        error: 'Account is deactivated'
      });
    }

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: 'Not authorized to access this route'
    });
  }
});

/**
 * Authorize by role
 */
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized'
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: `User role '${req.user.role}' is not authorized to access this route`
      });
    }

    next();
  };
};

/**
 * Admin only middleware
 */
export const admin = authorize('admin');

/**
 * Admin only middleware (alternative name)
 */
export const adminOnly = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      error: 'Access denied. Admin only.'
    });
  }
  next();
};


