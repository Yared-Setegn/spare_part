/**
 * Dashboard Controller
 * Handles dashboard statistics
 */

import Product from '../models/Product.js';
import Order from '../models/Order.js';
import asyncHandler from '../middlewares/asyncHandler.js';

/**
 * @desc    Get dashboard statistics
 * @route   GET /api/dashboard/stats
 * @access  Public (for demo purposes)
 */
export const getDashboardStats = asyncHandler(async (req, res) => {
  try {
    // Get all products and orders
    const [products, orders] = await Promise.all([
      Product.find({}),
      Order.find({})
    ]);

    // Calculate statistics
    const totalProducts = products.length;
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => {
      return sum + (order.totalAmount || 0);
    }, 0);
    
    const pendingOrders = orders.filter(o => o.status === 'Pending').length;
    const completedOrders = orders.filter(o => o.status === 'Completed').length;
    const shippedOrders = orders.filter(o => o.status === 'Shipped').length;

    // Recent orders (last 5)
    const recentOrders = orders
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5)
      .map(order => ({
        _id: order._id,
        customerName: order.customerName,
        totalAmount: order.totalAmount,
        status: order.status,
        createdAt: order.createdAt
      }));

    // Orders by status
    const ordersByStatus = {
      Pending: orders.filter(o => o.status === 'Pending').length,
      Shipped: orders.filter(o => o.status === 'Shipped').length,
      Completed: orders.filter(o => o.status === 'Completed').length,
      Cancelled: orders.filter(o => o.status === 'Cancelled').length,
    };

    // Products by category
    const categories = {};
    products.forEach(p => {
      categories[p.category] = (categories[p.category] || 0) + 1;
    });

    res.json({
      success: true,
      data: {
        totalProducts,
        totalOrders,
        totalRevenue,
        pendingOrders,
        completedOrders,
        shippedOrders,
        recentOrders,
        ordersByStatus,
        categories,
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
});