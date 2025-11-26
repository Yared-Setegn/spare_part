/**
 * Chat Controller
 * Handles HTTP requests for chat messages
 */

import Chat from '../models/Chat.js';
import asyncHandler from '../middlewares/asyncHandler.js';

/**
 * @desc    Create a new chat message
 * @route   POST /api/chats
 * @access  Public (but requires customer info)
 */
export const createChat = asyncHandler(async (req, res) => {
  const { customerId, customerName, customerEmail, customerPhone, message } = req.body;

  if (!customerName || !customerEmail || !message) {
    return res.status(400).json({
      success: false,
      message: 'Please provide customer name, email, and message',
    });
  }

  const chat = await Chat.create({
    customerId: customerId || null,
    customerName,
    customerEmail,
    customerPhone: customerPhone || '',
    messages: [
      {
        sender: 'customer',
        message,
        timestamp: new Date(),
        read: false,
      },
    ],
    message, // Keep for backward compatibility
    status: 'active',
  });

  // Emit real-time event for admins and clients
  try {
    const io = req.app.get('io');
    if (io) {
      io.emit('new_chat', chat);
      // also emit to a room keyed by customer email so that that specific customer can receive updates
      if (chat.customerEmail) {
        io.to(`customer:${chat.customerEmail}`).emit('chat_created', chat);
      }
    }
  } catch (err) {
    console.error('Socket emit error on createChat:', err.message || err);
  }

  res.status(201).json({
    success: true,
    data: chat,
  });
});

/**
 * @desc    Get all chat messages (Admin only)
 * @route   GET /api/chats
 * @access  Admin
 */
export const getAllChats = asyncHandler(async (req, res) => {
  const { status, customerEmail, page = 1, limit = 50 } = req.query;

  const query = {};
  if (status) query.status = status;
  if (customerEmail) query.customerEmail = new RegExp(customerEmail, 'i');

  const chats = await Chat.find(query)
    .sort({ createdAt: -1 })
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .populate('customerId', 'name email')
    .populate('adminId', 'name email');

  const total = await Chat.countDocuments(query);

  res.json({
    success: true,
    data: chats,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      pages: Math.ceil(total / limit),
    },
  });
});

/**
 * @desc    Get chat by ID
 * @route   GET /api/chats/:id
 * @access  Admin
 */
export const getChatById = asyncHandler(async (req, res) => {
  const chat = await Chat.findById(req.params.id)
    .populate('customerId', 'name email')
    .populate('adminId', 'name email');

  if (!chat) {
    return res.status(404).json({
      success: false,
      message: 'Chat not found',
    });
  }

  res.json({
    success: true,
    data: chat,
  });
});

/**
 * @desc    Respond to a chat (Admin only)
 * @route   PUT /api/chats/:id/respond
 * @access  Admin
 */
export const respondToChat = asyncHandler(async (req, res) => {
  const { adminResponse, status, priority } = req.body;
  const adminId = req.user?.id || req.user?._id;

  const chat = await Chat.findById(req.params.id);

  if (!chat) {
    return res.status(404).json({
      success: false,
      message: 'Chat not found',
    });
  }

  // Add admin response to messages array if provided
  if (adminResponse) {
    chat.messages.push({
      sender: 'admin',
      message: adminResponse,
      timestamp: new Date(),
      read: true,
    });
    chat.adminResponse = adminResponse; // Keep for backward compatibility
  }

  chat.adminId = adminId;
  
  // Update status if provided
  if (status) {
    chat.status = status;
  }
  
  if (priority) {
    chat.priority = priority;
  }

  // Mark all customer messages as read
  chat.messages.forEach(msg => {
    if (msg.sender === 'customer') {
      msg.read = true;
    }
  });

  await chat.save();

  // Emit real-time chat update
  try {
    const io = req.app.get('io');
    if (io) {
      io.emit('chat_update', chat);
      if (chat.customerEmail) {
        io.to(`customer:${chat.customerEmail}`).emit('chat_response', chat);
      }
    }
  } catch (err) {
    console.error('Socket emit error on respondToChat:', err.message || err);
  }

  res.json({
    success: true,
    data: chat,
  });
});

/**
 * @desc    Add feedback to chat
 * @route   PUT /api/chats/:id/feedback
 * @access  Admin
 */
export const addFeedback = asyncHandler(async (req, res) => {
  const { feedback, rating } = req.body;

  const chat = await Chat.findById(req.params.id);

  if (!chat) {
    return res.status(404).json({
      success: false,
      message: 'Chat not found',
    });
  }

  chat.feedback = feedback || chat.feedback;
  if (rating) chat.rating = rating;

  await chat.save();

  res.json({
    success: true,
    data: chat,
  });
});

/**
 * @desc    Get chats by customer email
 * @route   GET /api/chats/customer/:email
 * @access  Public
 */
export const getChatsByCustomer = asyncHandler(async (req, res) => {
  const chats = await Chat.find({ customerEmail: req.params.email })
    .sort({ createdAt: -1 })
    .populate('adminId', 'name email');

  res.json({
    success: true,
    data: chats,
  });
});

/**
 * @desc    Get chat statistics (Admin only)
 * @route   GET /api/chats/stats
 * @access  Admin
 */
export const getChatStats = asyncHandler(async (req, res) => {
  const total = await Chat.countDocuments();
  const pending = await Chat.countDocuments({ status: 'pending' });
  const responded = await Chat.countDocuments({ status: 'responded' });
  const resolved = await Chat.countDocuments({ status: 'resolved' });
  const today = await Chat.countDocuments({
    createdAt: {
      $gte: new Date(new Date().setHours(0, 0, 0, 0)),
    },
  });

  res.json({
    success: true,
    data: {
      total,
      pending,
      responded,
      resolved,
      today,
    },
  });
});
