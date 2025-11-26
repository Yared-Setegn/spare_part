/**
 * Auth Service
 * Business logic for authentication
 */

import User from '../models/User.js';
import { generateToken, generateRefreshToken } from '../utils/generateToken.js';

class AuthService {
  /**
   * Register new user
   */
  async register(userData) {
    const { name, email, password, role } = userData;
    
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      const error = new Error('User already exists with this email');
      error.statusCode = 409;
      throw error;
    }
    
    // Create user
    const user = await User.create({
      name,
      email,
      password,
      role: role || 'user'
    });
    
    // Generate tokens
    const token = generateToken(user._id);
    const refreshToken = generateRefreshToken(user._id);
    
    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      token,
      refreshToken
    };
  }

  /**
   * Login user
   */
  async login(email, password) {
    // Find user and include password
    const user = await User.findOne({ email }).select('+password');
    
    if (!user) {
      throw new Error('Invalid credentials');
    }
    
    if (!user.isActive) {
      throw new Error('Account is deactivated');
    }
    
    // Check password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      throw new Error('Invalid credentials');
    }
    
    // Generate tokens
    const token = generateToken(user._id);
    const refreshToken = generateRefreshToken(user._id);
    
    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      token,
      refreshToken
    };
  }

  /**
   * Get current user
   */
  async getCurrentUser(userId) {
    const user = await User.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }
    return {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      profileImage: user.profileImage || '',
      phone: user.phone || '',
      address: user.address || '',
      bio: user.bio || '',
      isActive: user.isActive
    };
  }

  /**
   * Update user profile (partial)
   */
  async updateProfile(userId, updates = {}) {
    const user = await User.findById(userId);
    if (!user) throw new Error('User not found');

    const allowed = ['name', 'phone', 'address', 'bio', 'profileImage'];
    allowed.forEach((key) => {
      if (typeof updates[key] !== 'undefined') user[key] = updates[key];
    });

    await user.save();

    return {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      profileImage: user.profileImage || '',
      phone: user.phone || '',
      address: user.address || '',
      bio: user.bio || ''
    };
  }
}

export default new AuthService();
