/**
 * Payment Routes
 * API endpoints for payment operations
 */

import express from 'express';
import {
  initiatePayment,
  verifyPayment,
  manualVerifyPayment,
  getPaymentMethods
} from '../controllers/paymentController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

// Public routes
router.post('/initiate', initiatePayment);
router.get('/verify/:orderId', verifyPayment);
router.get('/methods', getPaymentMethods);

// Admin routes
router.post('/manual-verify/:orderId', protect, authorize('admin'), manualVerifyPayment);

export default router;
