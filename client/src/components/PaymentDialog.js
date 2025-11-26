import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  Stepper,
  Step,
  StepLabel,
  Alert,
  CircularProgress,
  Chip,
  Paper,
  Divider,
} from '@mui/material';
import {
  CheckCircle,
  Payment,
  Receipt,
  Verified,
  Error as ErrorIcon,
} from '@mui/icons-material';
import api from '../services/api';

const PaymentDialog = ({ open, onClose, order, paymentMethod, totalAmount }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [paymentData, setPaymentData] = useState({
    transactionId: '',
    referenceNumber: '',
    paymentPhone: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [paymentResult, setPaymentResult] = useState(null);
  const [verifying, setVerifying] = useState(false);

  const steps = ['Enter Details', 'Confirm Payment', 'Verification'];

  const paymentMethodInfo = {
    telebirr: {
      name: 'TeleBirr',
      color: '#FF6B00',
      fields: ['transactionId', 'paymentPhone'],
      merchantCode: 'ASFAW001',
    },
    cbebirr: {
      name: 'CBE Birr',
      color: '#006B3F',
      fields: ['referenceNumber', 'paymentPhone'],
      accountNumber: '1000123456789',
    },
    amole: {
      name: 'Amole',
      color: '#1E88E5',
      fields: ['transactionId', 'paymentPhone'],
      phoneNumber: '0918000000',
    },
    mpesa: {
      name: 'M-Pesa',
      color: '#00A651',
      fields: ['transactionId', 'paymentPhone'],
      phoneNumber: '0918000000',
    },
    hellocash: {
      name: 'HelloCash',
      color: '#FF5722',
      fields: ['transactionId', 'paymentPhone'],
      phoneNumber: '0918000000',
    },
    ebirr: {
      name: 'eBirr',
      color: '#9C27B0',
      fields: ['transactionId', 'paymentPhone'],
      phoneNumber: '0918000000',
    },
    bank: {
      name: 'Bank Transfer',
      color: '#667eea',
      fields: ['referenceNumber'],
      accountNumber: '1000123456789',
    },
  };

  const currentMethod = paymentMethodInfo[paymentMethod] || {};

  const handleChange = (field) => (event) => {
    setPaymentData({ ...paymentData, [field]: event.target.value });
    setError('');
  };

  const handleNext = () => {
    if (activeStep === 0) {
      // Validate required fields
      const requiredFields = currentMethod.fields || [];
      const missingFields = requiredFields.filter(field => !paymentData[field]);
      
      if (missingFields.length > 0) {
        setError('Please fill in all required fields');
        return;
      }
    }
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await api.post('/payments/initiate', {
        orderId: order._id,
        paymentMethod,
        ...paymentData,
      });

      setPaymentResult(response.data.data);
      setActiveStep(2);

      // Start verification polling
      if (paymentMethod !== 'cash' && paymentMethod !== 'bank') {
        startVerificationPolling();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Payment initiation failed');
    } finally {
      setLoading(false);
    }
  };

  const startVerificationPolling = () => {
    setVerifying(true);
    let attempts = 0;
    const maxAttempts = 10;

    const pollInterval = setInterval(async () => {
      attempts++;

      try {
        const response = await api.get(`/payments/verify/${order._id}`);
        const { verificationStatus } = response.data.data;

        if (verificationStatus === 'verified') {
          clearInterval(pollInterval);
          setVerifying(false);
          setPaymentResult((prev) => ({
            ...prev,
            verificationStatus: 'verified',
          }));
        } else if (verificationStatus === 'failed' || attempts >= maxAttempts) {
          clearInterval(pollInterval);
          setVerifying(false);
          if (verificationStatus === 'failed') {
            setError('Payment verification failed');
          }
        }
      } catch (err) {
        console.error('Verification polling error:', err);
      }
    }, 3000); // Poll every 3 seconds
  };

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <Box sx={{ mt: 2 }}>
            <Paper
              sx={{
                p: 3,
                mb: 3,
                background: `linear-gradient(135deg, ${currentMethod.color}10 0%, ${currentMethod.color}20 100%)`,
                border: `2px solid ${currentMethod.color}30`,
                borderRadius: 3,
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
                Payment Details
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography>Method:</Typography>
                  <Chip
                    label={currentMethod.name}
                    sx={{
                      background: currentMethod.color,
                      color: 'white',
                      fontWeight: 700,
                    }}
                  />
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography>Amount:</Typography>
                  <Typography sx={{ fontWeight: 800, color: currentMethod.color }}>
                    Br {totalAmount.toFixed(2)}
                  </Typography>
                </Box>
                {currentMethod.merchantCode && (
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography>Merchant Code:</Typography>
                    <Chip label={currentMethod.merchantCode} sx={{ fontWeight: 700 }} />
                  </Box>
                )}
                {currentMethod.accountNumber && (
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography>Account Number:</Typography>
                    <Chip label={currentMethod.accountNumber} sx={{ fontWeight: 700 }} />
                  </Box>
                )}
                {currentMethod.phoneNumber && (
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography>Phone Number:</Typography>
                    <Chip label={currentMethod.phoneNumber} sx={{ fontWeight: 700 }} />
                  </Box>
                )}
              </Box>
            </Paper>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Complete the payment using your {currentMethod.name} app, then enter the details below:
            </Typography>

            {currentMethod.fields?.includes('transactionId') && (
              <TextField
                fullWidth
                label="Transaction ID"
                value={paymentData.transactionId}
                onChange={handleChange('transactionId')}
                placeholder="Enter transaction ID from your payment app"
                sx={{ mb: 2 }}
                required
              />
            )}

            {currentMethod.fields?.includes('referenceNumber') && (
              <TextField
                fullWidth
                label="Reference Number"
                value={paymentData.referenceNumber}
                onChange={handleChange('referenceNumber')}
                placeholder="Enter reference number"
                sx={{ mb: 2 }}
                required
              />
            )}

            {currentMethod.fields?.includes('paymentPhone') && (
              <TextField
                fullWidth
                label="Payment Phone Number"
                value={paymentData.paymentPhone}
                onChange={handleChange('paymentPhone')}
                placeholder="Phone number used for payment"
                sx={{ mb: 2 }}
                required
              />
            )}

            {error && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {error}
              </Alert>
            )}
          </Box>
        );

      case 1:
        return (
          <Box sx={{ mt: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>
              Confirm Payment Details
            </Typography>
            <Paper
              sx={{
                p: 3,
                background: `linear-gradient(135deg, ${currentMethod.color}10 0%, ${currentMethod.color}20 100%)`,
                border: `2px solid ${currentMethod.color}30`,
                borderRadius: 3,
              }}
            >
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Payment Method
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {currentMethod.name}
                  </Typography>
                </Box>
                <Divider />
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Amount
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: currentMethod.color }}>
                    Br {totalAmount.toFixed(2)}
                  </Typography>
                </Box>
                {paymentData.transactionId && (
                  <>
                    <Divider />
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Transaction ID
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 700 }}>
                        {paymentData.transactionId}
                      </Typography>
                    </Box>
                  </>
                )}
                {paymentData.referenceNumber && (
                  <>
                    <Divider />
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Reference Number
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 700 }}>
                        {paymentData.referenceNumber}
                      </Typography>
                    </Box>
                  </>
                )}
                {paymentData.paymentPhone && (
                  <>
                    <Divider />
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Payment Phone
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 700 }}>
                        {paymentData.paymentPhone}
                      </Typography>
                    </Box>
                  </>
                )}
              </Box>
            </Paper>
            <Alert severity="info" sx={{ mt: 2 }}>
              Please verify all details are correct before confirming
            </Alert>
          </Box>
        );

      case 2:
        return (
          <Box sx={{ mt: 2, textAlign: 'center' }}>
            {verifying ? (
              <>
                <CircularProgress size={80} sx={{ color: currentMethod.color, mb: 3 }} />
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  Verifying Payment...
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Please wait while we verify your payment
                </Typography>
              </>
            ) : paymentResult?.verificationStatus === 'verified' ? (
              <>
                <CheckCircle
                  sx={{
                    fontSize: 100,
                    color: '#11998e',
                    mb: 3,
                    animation: 'scaleIn 0.5s ease-out',
                    '@keyframes scaleIn': {
                      '0%': { transform: 'scale(0)' },
                      '100%': { transform: 'scale(1)' },
                    },
                  }}
                />
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#11998e', mb: 2 }}>
                  Payment Verified!
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                  Your payment has been successfully verified and your order is being processed.
                </Typography>
                <Paper
                  sx={{
                    p: 2,
                    background: 'linear-gradient(135deg, rgba(17, 153, 142, 0.1) 0%, rgba(56, 239, 125, 0.1) 100%)',
                    border: '2px solid rgba(17, 153, 142, 0.3)',
                    borderRadius: 3,
                  }}
                >
                  <Typography variant="body2" color="text.secondary">
                    Order ID
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>
                    {order._id}
                  </Typography>
                </Paper>
              </>
            ) : (
              <>
                <Payment sx={{ fontSize: 80, color: currentMethod.color, mb: 3 }} />
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  Payment Submitted
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  {paymentMethod === 'bank'
                    ? 'Your payment will be verified within 24 hours'
                    : 'Your payment is being processed'}
                </Typography>
                {paymentResult && (
                  <Alert severity="info">
                    {paymentResult.message}
                  </Alert>
                )}
              </>
            )}
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Typography variant="h5" sx={{ fontWeight: 800 }}>
          Complete Payment
        </Typography>
      </DialogTitle>
      <DialogContent>
        <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        {renderStepContent()}
      </DialogContent>
      <DialogActions sx={{ p: 3 }}>
        {activeStep < 2 && (
          <>
            {activeStep > 0 && (
              <Button onClick={handleBack} disabled={loading}>
                Back
              </Button>
            )}
            <Button onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={activeStep === 1 ? handleSubmit : handleNext}
              disabled={loading}
              sx={{
                background: `linear-gradient(135deg, ${currentMethod.color} 0%, ${currentMethod.color}dd 100%)`,
              }}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : activeStep === 1 ? (
                'Confirm Payment'
              ) : (
                'Next'
              )}
            </Button>
          </>
        )}
        {activeStep === 2 && !verifying && (
          <Button
            variant="contained"
            onClick={onClose}
            sx={{
              background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
            }}
          >
            Done
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default PaymentDialog;
