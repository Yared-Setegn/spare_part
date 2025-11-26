/**
 * Admin Auth Service
 * Business logic for admin authentication
 */

import Admin from '../models/Admin.js';
import jwt from 'jsonwebtoken';

class AdminAuthService {
  /**
   * Initialize default admin if not exists
   */
  async initializeDefaultAdmin() {
    try {
      const adminCount = await Admin.countDocuments();
      
      if (adminCount === 0) {
        const defaultAdmin = await Admin.create({
          email: 'aa@gmail.com',
          password: 'qwer1234',
          name: 'Admin',
          isDefaultPassword: true
        });
        console.log('✅ Default admin created: aa@gmail.com / qwer1234');
        return defaultAdmin;
      }
      
      return null;
    } catch (error) {
      console.error('Error initializing default admin:', error);
      throw error;
    }
  }

  /**
   * Admin login
   */
  async login(email, password) {
    // Find admin with password field
    const admin = await Admin.findOne({ email }).select('+password');
    
    if (!admin) {
      throw new Error('Invalid credentials');
    }

    // Check password
    const isMatch = await admin.matchPassword(password);
    
    if (!isMatch) {
      throw new Error('Invalid credentials');
    }

    // Generate token
    const token = jwt.sign(
      { id: admin._id, role: 'admin' },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    return {
      token,
      admin: {
        id: admin._id,
        email: admin.email,
        name: admin.name,
        isDefaultPassword: admin.isDefaultPassword
      }
    };
  }

  /**
   * Get admin profile
   */
  async getProfile(adminId) {
    const admin = await Admin.findById(adminId);
    
    if (!admin) {
      throw new Error('Admin not found');
    }

    return {
      id: admin._id,
      email: admin.email,
      name: admin.name,
      isDefaultPassword: admin.isDefaultPassword
    };
  }

  /**
   * Update admin credentials
   */
  async updateCredentials(adminId, updates) {
    const admin = await Admin.findById(adminId);
    
    if (!admin) {
      throw new Error('Admin not found');
    }

    // Update email if provided
    if (updates.email) {
      // Check if email already exists
      const existingAdmin = await Admin.findOne({ 
        email: updates.email,
        _id: { $ne: adminId }
      });
      
      if (existingAdmin) {
        throw new Error('Email already in use');
      }
      
      admin.email = updates.email;
    }

    // Update password if provided
    if (updates.password) {
      if (updates.password.length < 6) {
        throw new Error('Password must be at least 6 characters');
      }
      admin.password = updates.password;
      admin.isDefaultPassword = false;
    }

    // Update name if provided
    if (updates.name) {
      admin.name = updates.name;
    }

    await admin.save();

    return {
      id: admin._id,
      email: admin.email,
      name: admin.name,
      isDefaultPassword: admin.isDefaultPassword
    };
  }
}

export default new AdminAuthService();
