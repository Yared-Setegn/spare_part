import React, { useState } from 'react';
import {
  Paper,
  Typography,
  Box,
  Chip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Divider,
  Grid,
} from '@mui/material';
import {
  CheckCircle,
  Cancel,
  Pending,
  Payment,
  Verified,
} from '@mui/icons-material';
import api from '../services/api';

const PaymentManagementPanel = ({ order, onUpdate }) => {
  const [verifyDialogOpen, setVerifyDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getPaymentStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return '#11998e';
      case 'processing':
        return '#FF6B00';
      case 'pending':
        return '#667eea';
      case 'failed':
        return '#e53e3e';
      default:
        return '#666';
    }
  };

  const getPaymentStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle />;
      case 'processing':
        return <Pending />;
      case 'pending':
        return <Payment />;
      case 'failed':
        return <Cancel />;
      default:
        return <Payment />;
    }
  };

  const handleVerifyPayment = async (verified) => {
    setLoading(true);
    setError('');

    try {
      const response = await api.post(`/payments/manual-verify/${order._id}`, {
        verified,
      });

      if (response.data.success) {
        setVerifyDialogOpen(false);
        if (onUpdate) {
          onUpdate(response.data.data.order);
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Verification failed');
    } finally {
      setLoading(false);
    }
  };

  const paymentMethodNames = {
    telebirr: 'TeleBirr',
    cbebirr: 'CBE Birr',
    amole: 'Amole',
    mpesa: 'M-Pesa',
    hellocash: 'HelloCash',
    ebirr: 'eBirr',
    cash: 'Cash on Delivery',
    bank: 'Bank Transfer',
  };

  return (
    <>
      <Paper
        sx={{
          p: 3,
          borderRadius: 3,
          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(240, 147, 251, 0.05) 100%)',
          border: '2px solid rgba(102, 126, 234, 0.2)',
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>
          💳 Payment Information
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                Payment Method
              </Typography>
              <Chip
                label={paymentMethodNames[order.paymentMethod] || order.paymentMethod}
                sx={{
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                }}
              />
            </Box>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                Payment Status
              </Typography>
              <Chip
                icon={getPaymentStatusIcon(order.paymentStatus)}
                label={order.paymentStatus?.toUpperCase() || 'PENDING'}
                sx={{
                  fontWeight: 700,
                  background: getPaymentStatusColor(order.paymentStatus),
                  color: 'white',
                }}
              />
            </Box>
          </Grid>

          {order.paymentDetails?.verificationStatus && (
            <Grid item xs={12} sm={6}>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                  Verification Status
                </Typography>
                <Chip
                  icon={order.paymentDetails.verificationStatus === 'verified' ? <Verified /> : <Pending />}
                  label={order.paymentDetails.verificationStatus?.toUpperCase()}
                  sx={{
                    fontWeight: 700,
                    background:
                      order.paymentDetails.verificationStatus === 'verified'
                        ? '#11998e'
                        : order.paymentDetails.verificationStatus === 'failed'
                        ? '#e53e3e'
                        : '#FF6B00',
                    color: 'white',
                  }}
                />
              </Box>
            </Grid>
          )}

          <Grid item xs={12} sm={6}>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                Total Amount
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#667eea' }}>
                Br {order.totalAmount?.toFixed(2) || '0.00'}
              </Typography>
            </Box>
          </Grid>
        </Grid>

        {order.paymentDetails && (
          <>
            <Divider sx={{ my: 2 }} />
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
              Payment Details
            </Typography>

            {order.paymentDetails.transactionId && (
              <Box sx={{ mb: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Transaction ID:
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  {order.paymentDetails.transactionId}
                </Typography>
              </Box>
            )}

            {order.paymentDetails.referenceNumber && (
              <Box sx={{ mb: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Reference Number:
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  {order.paymentDetails.referenceNumber}
                </Typography>
              </Box>
            )}

            {order.paymentDetails.paymentPhone && (
              <Box sx={{ mb: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Payment Phone:
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  {order.paymentDetails.paymentPhone}
                </Typography>
              </Box>
            )}

            {order.paymentDetails.paymentDate && (
              <Box sx={{ mb: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Payment Date:
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  {new Date(order.paymentDetails.paymentDate).toLocaleString()}
                </Typography>
              </Box>
            )}
          </>
        )}

        {order.paymentStatus !== 'completed' &&
          order.paymentDetails?.verificationStatus !== 'verified' && (
            <>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  variant="contained"
                  startIcon={<CheckCircle />}
                  onClick={() => setVerifyDialogOpen(true)}
                  sx={{
                    flex: 1,
                    background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
                    fontWeight: 700,
                  }}
                >
                  Verify Payment
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<Cancel />}
                  onClick={() => handleVerifyPayment(false)}
                  disabled={loading}
                  sx={{
                    flex: 1,
                    borderColor: '#e53e3e',
                    color: '#e53e3e',
                    fontWeight: 700,
                    '&:hover': {
                      borderColor: '#e53e3e',
                      background: 'rgba(229, 62, 62, 0.1)',
                    },
                  }}
                >
                  Reject Payment
                </Button>
              </Box>
            </>
          )}

        {order.paymentDetails?.verificationStatus === 'verified' && (
          <Alert severity="success" sx={{ mt: 2 }}>
            Payment has been verified and completed
          </Alert>
        )}
      </Paper>

      <Dialog open={verifyDialogOpen} onClose={() => setVerifyDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>
            Verify Payment
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Alert severity="warning" sx={{ mb: 2 }}>
            Please confirm that you have verified the payment details before approving.
          </Alert>

          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Order ID:
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 700 }}>
              {order._id}
            </Typography>
          </Box>

          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Amount:
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#667eea' }}>
              Br {order.totalAmount?.toFixed(2)}
            </Typography>
          </Box>

          {order.paymentDetails?.transactionId && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Transaction ID:
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                {order.paymentDetails.transactionId}
              </Typography>
            </Box>
          )}

          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {error}
            </Alert>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setVerifyDialogOpen(false)} disabled={loading}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={() => handleVerifyPayment(true)}
            disabled={loading}
            sx={{
              background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
              fontWeight: 700,
            }}
          >
            {loading ? 'Verifying...' : 'Confirm Verification'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default PaymentManagementPanel;
