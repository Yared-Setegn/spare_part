/**
 * Payment Service
 * Handles payment processing for Ethiopian payment methods
 */

import Order from '../models/Order.js';

class PaymentService {
  /**
   * Initialize payment based on payment method
   */
  async initiatePayment(orderId, paymentData) {
    const order = await Order.findById(orderId);
    if (!order) {
      throw new Error('Order not found');
    }

    const { paymentMethod, transactionId, referenceNumber, paymentPhone } = paymentData;

    // Update order with payment details
    order.paymentDetails = {
      transactionId,
      referenceNumber,
      paymentPhone,
      paymentDate: new Date(),
      verificationStatus: 'pending'
    };
    order.paymentStatus = 'processing';

    await order.save();

    // Process payment based on method
    switch (paymentMethod) {
      case 'telebirr':
        return await this.processTeleBirr(order, paymentData);
      case 'cbebirr':
        return await this.processCBEBirr(order, paymentData);
      case 'amole':
        return await this.processAmole(order, paymentData);
      case 'mpesa':
        return await this.processMPesa(order, paymentData);
      case 'hellocash':
        return await this.processHelloCash(order, paymentData);
      case 'ebirr':
        return await this.processEBirr(order, paymentData);
      case 'bank':
        return await this.processBankTransfer(order, paymentData);
      case 'cash':
        return await this.processCashOnDelivery(order);
      default:
        throw new Error('Invalid payment method');
    }
  }

  /**
   * Process TeleBirr payment
   */
  async processTeleBirr(order, paymentData) {
    // In production, integrate with TeleBirr API
    // For now, we'll simulate the process
    
    try {
      // Simulate API call to TeleBirr
      // const response = await teleBirrAPI.verifyPayment({
      //   merchantCode: process.env.TELEBIRR_MERCHANT_CODE,
      //   transactionId: paymentData.transactionId,
      //   amount: order.totalAmount
      // });

      // For demo purposes, auto-verify after 2 seconds
      setTimeout(async () => {
        order.paymentDetails.verificationStatus = 'verified';
        order.paymentStatus = 'completed';
        await order.save();
      }, 2000);

      return {
        success: true,
        message: 'TeleBirr payment initiated. Verification in progress.',
        orderId: order._id,
        paymentMethod: 'telebirr',
        status: 'processing'
      };
    } catch (error) {
      order.paymentStatus = 'failed';
      await order.save();
      throw new Error('TeleBirr payment failed: ' + error.message);
    }
  }

  /**
   * Process CBE Birr payment
   */
  async processCBEBirr(order, paymentData) {
    try {
      // In production, integrate with CBE Birr API
      // const response = await cbeBirrAPI.verifyPayment({
      //   accountNumber: process.env.CBE_ACCOUNT_NUMBER,
      //   referenceNumber: paymentData.referenceNumber,
      //   amount: order.totalAmount
      // });

      setTimeout(async () => {
        order.paymentDetails.verificationStatus = 'verified';
        order.paymentStatus = 'completed';
        await order.save();
      }, 2000);

      return {
        success: true,
        message: 'CBE Birr payment initiated. Verification in progress.',
        orderId: order._id,
        paymentMethod: 'cbebirr',
        status: 'processing'
      };
    } catch (error) {
      order.paymentStatus = 'failed';
      await order.save();
      throw new Error('CBE Birr payment failed: ' + error.message);
    }
  }

  /**
   * Process Amole payment
   */
  async processAmole(order, paymentData) {
    try {
      setTimeout(async () => {
        order.paymentDetails.verificationStatus = 'verified';
        order.paymentStatus = 'completed';
        await order.save();
      }, 2000);

      return {
        success: true,
        message: 'Amole payment initiated. Verification in progress.',
        orderId: order._id,
        paymentMethod: 'amole',
        status: 'processing'
      };
    } catch (error) {
      order.paymentStatus = 'failed';
      await order.save();
      throw new Error('Amole payment failed: ' + error.message);
    }
  }

  /**
   * Process M-Pesa payment
   */
  async processMPesa(order, paymentData) {
    try {
      setTimeout(async () => {
        order.paymentDetails.verificationStatus = 'verified';
        order.paymentStatus = 'completed';
        await order.save();
      }, 2000);

      return {
        success: true,
        message: 'M-Pesa payment initiated. Verification in progress.',
        orderId: order._id,
        paymentMethod: 'mpesa',
        status: 'processing'
      };
    } catch (error) {
      order.paymentStatus = 'failed';
      await order.save();
      throw new Error('M-Pesa payment failed: ' + error.message);
    }
  }

  /**
   * Process HelloCash payment
   */
  async processHelloCash(order, paymentData) {
    try {
      setTimeout(async () => {
        order.paymentDetails.verificationStatus = 'verified';
        order.paymentStatus = 'completed';
        await order.save();
      }, 2000);

      return {
        success: true,
        message: 'HelloCash payment initiated. Verification in progress.',
        orderId: order._id,
        paymentMethod: 'hellocash',
        status: 'processing'
      };
    } catch (error) {
      order.paymentStatus = 'failed';
      await order.save();
      throw new Error('HelloCash payment failed: ' + error.message);
    }
  }

  /**
   * Process eBirr payment
   */
  async processEBirr(order, paymentData) {
    try {
      setTimeout(async () => {
        order.paymentDetails.verificationStatus = 'verified';
        order.paymentStatus = 'completed';
        await order.save();
      }, 2000);

      return {
        success: true,
        message: 'eBirr payment initiated. Verification in progress.',
        orderId: order._id,
        paymentMethod: 'ebirr',
        status: 'processing'
      };
    } catch (error) {
      order.paymentStatus = 'failed';
      await order.save();
      throw new Error('eBirr payment failed: ' + error.message);
    }
  }

  /**
   * Process Bank Transfer
   */
  async processBankTransfer(order, paymentData) {
    // Bank transfers require manual verification
    order.paymentStatus = 'processing';
    order.paymentDetails.verificationStatus = 'pending';
    await order.save();

    return {
      success: true,
      message: 'Bank transfer recorded. Awaiting manual verification.',
      orderId: order._id,
      paymentMethod: 'bank',
      status: 'processing',
      note: 'Your payment will be verified within 24 hours'
    };
  }

  /**
   * Process Cash on Delivery
   */
  async processCashOnDelivery(order) {
    order.paymentStatus = 'pending';
    order.paymentDetails.verificationStatus = 'pending';
    await order.save();

    return {
      success: true,
      message: 'Order placed. Payment will be collected on delivery.',
      orderId: order._id,
      paymentMethod: 'cash',
      status: 'pending'
    };
  }

  /**
   * Verify payment status
   */
  async verifyPayment(orderId) {
    const order = await Order.findById(orderId);
    if (!order) {
      throw new Error('Order not found');
    }

    return {
      orderId: order._id,
      paymentStatus: order.paymentStatus,
      verificationStatus: order.paymentDetails?.verificationStatus || 'pending',
      paymentMethod: order.paymentMethod,
      transactionId: order.paymentDetails?.transactionId,
      referenceNumber: order.paymentDetails?.referenceNumber
    };
  }

  /**
   * Manual payment verification (for admin)
   */
  async manualVerifyPayment(orderId, verified = true) {
    const order = await Order.findById(orderId);
    if (!order) {
      throw new Error('Order not found');
    }

    if (verified) {
      order.paymentDetails.verificationStatus = 'verified';
      order.paymentStatus = 'completed';
    } else {
      order.paymentDetails.verificationStatus = 'failed';
      order.paymentStatus = 'failed';
    }

    await order.save();

    return {
      success: true,
      message: verified ? 'Payment verified successfully' : 'Payment verification failed',
      order
    };
  }
}

export default new PaymentService();
