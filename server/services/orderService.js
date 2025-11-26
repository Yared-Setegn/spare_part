/**
 * Order Service
 * Business logic for order operations
 */

import Order from '../models/Order.js';

class OrderService {
  /**
   * Get all orders with optional filters
   */
  async getAllOrders(filters = {}) {
    const { status, page = 1, limit = 10 } = filters;
    
    const query = {};
    if (status) {
      query.status = status;
    }
    
    const skip = (page - 1) * limit;
    
    const orders = await Order.find(query)
      .sort({ date: -1 })
      .skip(skip)
      .limit(Number(limit));
    
    const total = await Order.countDocuments(query);
    
    return {
      orders,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }

  /**
   * Get order by ID
   */
  async getOrderById(id) {
    const order = await Order.findById(id);
    if (!order) {
      throw new Error('Order not found');
    }
    return order;
  }

  /**
   * Create new order
   */
  async createOrder(orderData) {
    const order = new Order(orderData);
    return await order.save();
  }

  /**
   * Update order status
   */
  async updateOrderStatus(id, status) {
    const validStatuses = ['Pending', 'Shipped', 'Completed', 'Cancelled'];
    if (!validStatuses.includes(status)) {
      throw new Error(`Invalid status. Must be one of: ${validStatuses.join(', ')}`);
    }
    
    const order = await this.getOrderById(id);
    order.status = status;
    return await order.save();
  }

  /**
   * Delete order
   */
  async deleteOrder(id) {
    const order = await this.getOrderById(id);
    await Order.findByIdAndDelete(id);
    return { message: 'Order deleted successfully' };
  }
}

export default new OrderService();


