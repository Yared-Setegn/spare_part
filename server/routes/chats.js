/**
 * Chat Routes
 * API endpoints for chat messages
 */

import express from 'express';
import {
  createChat,
  getAllChats,
  getChatById,
  respondToChat,
  addFeedback,
  getChatsByCustomer,
  getChatStats,
} from '../controllers/chatController.js';
import { protect, admin } from '../middlewares/auth.js';

const router = express.Router();

// Public routes
router.post('/', createChat);
router.get('/customer/:email', getChatsByCustomer);

// Admin routes (auth temporarily disabled for development)
router.get('/stats', getChatStats);
router.get('/', getAllChats);
router.get('/:id', getChatById);
router.put('/:id/respond', respondToChat);
router.put('/:id/status', respondToChat); // Reuse respondToChat for status updates
router.put('/:id/read', respondToChat); // Reuse respondToChat for marking as read
router.put('/:id/feedback', addFeedback);
router.delete('/:id', async (req, res) => {
  try {
    const Chat = (await import('../models/Chat.js')).default;
    await Chat.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Chat deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
