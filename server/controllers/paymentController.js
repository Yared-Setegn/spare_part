/**
 * Payment Controller
 * Handles HTTP requests for payment operations
 */

import paymentService from '../services/paymentService.js';
import asyncHandler from '../middlewares/asyncHandler.js';

/**
 * @desc    Initiate payment
 * @route   POST /api/payments/initiate
 * @access  Public
 */
export const initiatePayment = asyncHandler(async (req, res) => {
  const { orderId, paymentMethod, transactionId, referenceNumber, paymentPhone } = req.body;

  const result = await paymentService.initiatePayment(orderId, {
    paymentMethod,
    transactionId,
    referenceNumber,
    paymentPhone
  });

  res.status(200).json({
    success: true,
    data: result
  });
});

/**
 * @desc    Verify payment status
 * @route   GET /api/payments/verify/:orderId
 * @access  Public
 */
export const verifyPayment = asyncHandler(async (req, res) => {
  const result = await paymentService.verifyPayment(req.params.orderId);

  res.status(200).json({
    success: true,
    data: result
  });
});

/**
 * @desc    Manual payment verification (Admin only)
 * @route   POST /api/payments/manual-verify/:orderId
 * @access  Private/Admin
 */
export const manualVerifyPayment = asyncHandler(async (req, res) => {
  const { verified } = req.body;
  const result = await paymentService.manualVerifyPayment(req.params.orderId, verified);

  res.status(200).json({
    success: true,
    data: result
  });
});

/**
 * @desc    Get payment methods configuration
 * @route   GET /api/payments/methods
 * @access  Public
 */
export const getPaymentMethods = asyncHandler(async (req, res) => {
  const paymentMethods = [
    {
      id: 'telebirr',
      name: 'TeleBirr',
      description: 'Pay with TeleBirr mobile wallet',
      icon: '📱',
      enabled: true,
      merchantCode: process.env.TELEBIRR_MERCHANT_CODE || 'ASFAW001',
      instructions: [
        'Open your TeleBirr app',
        'Select "Send Money" or "Pay Merchant"',
        'Enter merchant code',
        'Enter amount and confirm',
        'Save transaction ID'
      ]
    },
    {
      id: 'cbebirr',
      name: 'CBE Birr',
      description: 'Commercial Bank of Ethiopia',
      icon: '🏦',
      enabled: true,
      accountNumber: process.env.CBE_ACCOUNT_NUMBER || '1000123456789',
      instructions: [
        'Open CBE Birr app or dial *847#',
        'Select "Send Money"',
        'Enter account number',
        'Enter amount and confirm',
        'Save reference number'
      ]
    },
    {
      id: 'amole',
      name: 'Amole',
      description: 'Pay with Amole wallet',
      icon: '💰',
      enabled: true,
      phoneNumber: process.env.AMOLE_PHONE || '0918000000',
      instructions: [
        'Open Amole app',
        'Select "Pay" or "Send Money"',
        'Scan QR code or enter phone number',
        'Enter amount and confirm',
        'Save transaction ID'
      ]
    },
    {
      id: 'mpesa',
      name: 'M-Pesa',
      description: 'Mobile money payment',
      icon: '📲',
      enabled: true,
      phoneNumber: process.env.MPESA_PHONE || '0918000000',
      instructions: [
        'Dial *334# or open M-Pesa app',
        'Select "Send Money"',
        'Enter phone number',
        'Enter amount and PIN',
        'Confirm payment'
      ]
    },
    {
      id: 'hellocash',
      name: 'HelloCash',
      description: 'Pay with HelloCash',
      icon: '💵',
      enabled: true,
      phoneNumber: process.env.HELLOCASH_PHONE || '0918000000',
      instructions: [
        'Open HelloCash app',
        'Select "Send Money"',
        'Enter phone number',
        'Enter amount and confirm',
        'Save transaction ID'
      ]
    },
    {
      id: 'ebirr',
      name: 'eBirr',
      description: 'Ethio Telecom eBirr',
      icon: '📞',
      enabled: true,
      phoneNumber: process.env.EBIRR_PHONE || '0918000000',
      instructions: [
        'Dial *127# or open eBirr app',
        'Select "Send Money"',
        'Enter phone number',
        'Enter amount and PIN',
        'Confirm payment'
      ]
    },
    {
      id: 'cash',
      name: 'Cash on Delivery',
      description: 'Pay when you receive',
      icon: '💵',
      enabled: true,
      instructions: [
        'Place your order',
        'Prepare exact amount',
        'Pay when delivery arrives',
        'Get receipt from delivery person'
      ]
    },
    {
      id: 'bank',
      name: 'Bank Transfer',
      description: 'Direct bank transfer',
      icon: '🏛️',
      enabled: true,
      bankName: 'Commercial Bank of Ethiopia',
      accountNumber: process.env.BANK_ACCOUNT_NUMBER || '1000123456789',
      accountName: 'Asfaw Spare Parts',
      instructions: [
        'Visit your bank or use mobile banking',
        'Transfer to provided account',
        'Include order reference',
        'Save transfer receipt',
        'Upload receipt or send reference number'
      ]
    }
  ];

  res.status(200).json({
    success: true,
    data: paymentMethods
  });
});
