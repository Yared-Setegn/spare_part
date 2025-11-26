/**
 * Order Controller
 * Handles HTTP requests for order operations
 */

import orderService from '../services/orderService.js';
import asyncHandler from '../middlewares/asyncHandler.js';

/**
 * @desc    Get all orders
 * @route   GET /api/orders
 * @access  Private/Admin
 */
export const getOrders = asyncHandler(async (req, res) => {
  const result = await orderService.getAllOrders(req.query);
  res.json({
    success: true,
    data: result.orders,
    pagination: result.pagination
  });
});

/**
 * @desc    Get single order
 * @route   GET /api/orders/:id
 * @access  Private/Admin
 */
export const getOrder = asyncHandler(async (req, res) => {
  const order = await orderService.getOrderById(req.params.id);
  res.json({
    success: true,
    data: order
  });
});

/**
 * @desc    Create new order
 * @route   POST /api/orders
 * @access  Public
 */
export const createOrder = asyncHandler(async (req, res) => {
  // Ensure payment method is included
  const orderData = {
    ...req.body,
    paymentMethod: req.body.paymentMethod || 'cash',
    paymentStatus: 'pending'
  };
  
  const order = await orderService.createOrder(orderData);
  res.status(201).json({
    success: true,
    data: order
  });
});

/**
 * @desc    Update order status
 * @route   PUT /api/orders/:id
 * @access  Private/Admin
 */
export const updateOrder = asyncHandler(async (req, res) => {
  const order = await orderService.updateOrderStatus(
    req.params.id,
    req.body.status
  );
  res.json({
    success: true,
    data: order
  });
});

/**
 * @desc    Delete order
 * @route   DELETE /api/orders/:id
 * @access  Private/Admin
 */
export const deleteOrder = asyncHandler(async (req, res) => {
  await orderService.deleteOrder(req.params.id);
  res.json({
    success: true,
    message: 'Order deleted successfully'
  });
});


