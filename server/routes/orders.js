/**
 * Order Routes
 * API endpoints for order operations
 */

import express from 'express';
import {
  getOrders,
  getOrder,
  createOrder,
  updateOrder,
  deleteOrder
} from '../controllers/orderController.js';
import { protect, authorize } from '../middlewares/auth.js';
import validate from '../middlewares/validate.js';
import { createOrderSchema, updateOrderSchema, getOrderSchema } from '../validators/orderValidator.js';

const router = express.Router();

// Public route (anyone can create order)
router.post('/', validate(createOrderSchema), createOrder);

// Protected admin routes
router.get('/', protect, authorize('admin'), getOrders);
router.get('/:id', protect, authorize('admin'), validate(getOrderSchema), getOrder);
router.put('/:id', protect, authorize('admin'), validate(updateOrderSchema), updateOrder);
router.delete('/:id', protect, authorize('admin'), deleteOrder);

export default router;
