import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Grid,
  Stepper,
  Step,
  StepLabel,
  Card,
  CardContent,
  Chip,
  Divider,
  IconButton,
  InputAdornment,
  Alert,
  Fade,
  Slide,
  Avatar,
  CircularProgress,
} from '@mui/material';
import {
  ShoppingBag,
  Person,
  Email,
  Phone,
  LocationOn,
  Payment,
  CheckCircle,
  ArrowBack,
  ArrowForward,
  LocalShipping,
  Security,
  Add,
  Remove,
  Delete,
  CreditCard,
  AccountBalance,
  Celebration,
} from '@mui/icons-material';
import ParticlesBackground from '../components/ParticlesBackground';
import ScrollProgressBar from '../components/ScrollProgressBar';
import BackToTopButton from '../components/BackToTopButton';
import AnimatedCar from '../components/AnimatedCar';
import PaymentDialog from '../components/PaymentDialog';
import api from '../services/api';

const steps = ['Review Order', 'Shipping Info', 'Payment', 'Confirmation'];

const UltimateOrderPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cart: initialCart = [], currency = 'ETB', exchangeRate = 0.018, product } = location.state || {};

  const [activeStep, setActiveStep] = useState(0);
  const [cart, setCart] = useState(
    initialCart.length > 0 ? initialCart : product ? [{ ...product, quantity: 1 }] : []
  );
  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    phone: '',
    address: '',
    paymentMethod: 'cash',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [createdOrder, setCreatedOrder] = useState(null);
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);

  const updateQuantity = (index, change) => {
    setCart((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, quantity: Math.max(1, item.quantity + change) } : item
      )
    );
  };

  const removeItem = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 1000 ? 0 : 50;
  const tax = subtotal * 0.15;
  const discount = subtotal > 2000 ? subtotal * 0.1 : 0;
  const total = subtotal + shipping + tax - discount;

  const handleChange = (field) => (event) => {
    setFormData({ ...formData, [field]: event.target.value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const validateStep = () => {
    const newErrors = {};

    if (activeStep === 0 && cart.length === 0) {
      newErrors.cart = 'Your cart is empty';
    }

    if (activeStep === 1) {
      if (!formData.customerName) newErrors.customerName = 'Name is required';
      if (!formData.email) newErrors.email = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
      if (!formData.phone) newErrors.phone = 'Phone is required';
      if (!formData.address) newErrors.address = 'Address is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      if (activeStep === steps.length - 2) {
        handleSubmit();
      } else {
        setActiveStep((prev) => prev + 1);
      }
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const orderData = {
        customerName: formData.customerName,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        products: cart.map(item => ({
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.imageUrl,
        })),
        totalAmount: total,
        paymentMethod: formData.paymentMethod,
      };

      const response = await api.post('/orders', orderData);
      const order = response.data?.data;
      setCreatedOrder(order);
      setOrderNumber(order._id);
      
      // If payment method requires immediate payment, open payment dialog
      if (formData.paymentMethod !== 'cash') {
        setPaymentDialogOpen(true);
      } else {
        // For cash on delivery, go directly to confirmation
        setActiveStep(3);
        setTimeout(() => {
          localStorage.removeItem('cart');
        }, 3000);
      }
    } catch (error) {
      console.error('Order error:', error);
      setErrors({ submit: 'Failed to place order. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentComplete = () => {
    setPaymentDialogOpen(false);
    setActiveStep(3);
    setTimeout(() => {
      localStorage.removeItem('cart');
    }, 3000);
  };

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <Fade in={true} timeout={500}>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>
                📦 Review Your Order
              </Typography>
              {cart.length === 0 ? (
                <Paper sx={{ p: 6, textAlign: 'center', borderRadius: 4 }}>
                  <ShoppingBag sx={{ fontSize: 80, color: '#667eea', mb: 2, opacity: 0.5 }} />
                  <Typography variant="h6" sx={{ mb: 2 }}>
                    Your cart is empty
                  </Typography>
                  <Button
                    variant="contained"
                    onClick={() => navigate('/')}
                    sx={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      fontWeight: 700,
                    }}
                  >
                    Continue Shopping
                  </Button>
                </Paper>
              ) : (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {cart.map((item, index) => (
                    <Slide key={index} direction="right" in={true} timeout={300 + index * 100}>
                      <Card sx={{ borderRadius: 3, overflow: 'hidden' }}>
                        <CardContent sx={{ p: 3 }}>
                          <Grid container spacing={2} alignItems="center">
                            <Grid item xs={12} sm={3}>
                              <img
                                src={item.imageUrl || 'https://via.placeholder.com/150'}
                                alt={item.name}
                                style={{
                                  width: '100%',
                                  height: 120,
                                  objectFit: 'cover',
                                  borderRadius: 12,
                                }}
                              />
                            </Grid>
                            <Grid item xs={12} sm={5}>
                              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                                {item.name}
                              </Typography>
                              <Chip
                                label={item.category}
                                size="small"
                                sx={{
                                  mt: 1,
                                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                  color: 'white',
                                  fontWeight: 600,
                                }}
                              />
                              <Typography variant="h6" sx={{ mt: 1, color: '#667eea', fontWeight: 800 }}>
                                Br {item.price.toFixed(2)}
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={4}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                                <IconButton
                                  size="small"
                                  onClick={() => updateQuantity(index, -1)}
                                  sx={{
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    color: 'white',
                                  }}
                                >
                                  <Remove />
                                </IconButton>
                                <Typography variant="h6" sx={{ fontWeight: 800, minWidth: 40, textAlign: 'center' }}>
                                  {item.quantity}
                                </Typography>
                                <IconButton
                                  size="small"
                                  onClick={() => updateQuantity(index, 1)}
                                  sx={{
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    color: 'white',
                                  }}
                                >
                                  <Add />
                                </IconButton>
                                <IconButton size="small" onClick={() => removeItem(index)} sx={{ color: '#e53e3e' }}>
                                  <Delete />
                                </IconButton>
                              </Box>
                              <Typography variant="h6" sx={{ fontWeight: 800, color: '#667eea' }}>
                                Total: Br {(item.price * item.quantity).toFixed(2)}
                              </Typography>
                            </Grid>
                          </Grid>
                        </CardContent>
                      </Card>
                    </Slide>
                  ))}
                </Box>
              )}
            </Box>
          </Fade>
        );

      case 1:
        return (
          <Fade in={true} timeout={500}>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>
                📍 Shipping Information
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    value={formData.customerName}
                    onChange={handleChange('customerName')}
                    error={!!errors.customerName}
                    helperText={errors.customerName}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Person sx={{ color: '#667eea' }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 3,
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange('email')}
                    error={!!errors.email}
                    helperText={errors.email}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Email sx={{ color: '#667eea' }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 3,
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Phone"
                    value={formData.phone}
                    onChange={handleChange('phone')}
                    error={!!errors.phone}
                    helperText={errors.phone}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Phone sx={{ color: '#667eea' }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 3,
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Delivery Address"
                    multiline
                    rows={4}
                    value={formData.address}
                    onChange={handleChange('address')}
                    error={!!errors.address}
                    helperText={errors.address}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LocationOn sx={{ color: '#667eea' }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 3,
                      },
                    }}
                  />
                </Grid>
              </Grid>
            </Box>
          </Fade>
        );

      case 2:
        return (
          <Fade in={true} timeout={500}>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>
                💳 Choose Payment Method
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                Select your preferred payment method for a secure checkout
              </Typography>
              <Grid container spacing={3}>
                {[
                  {
                    value: 'telebirr',
                    label: 'TeleBirr',
                    description: 'Pay with TeleBirr mobile wallet',
                    icon: '📱',
                    color: '#FF6B00',
                    gradient: 'linear-gradient(135deg, #FF6B00 0%, #FF8C00 100%)',
                    popular: true,
                  },
                  {
                    value: 'cbebirr',
                    label: 'CBE Birr',
                    description: 'Commercial Bank of Ethiopia',
                    icon: '🏦',
                    color: '#006B3F',
                    gradient: 'linear-gradient(135deg, #006B3F 0%, #008C51 100%)',
                    popular: true,
                  },
                  {
                    value: 'amole',
                    label: 'Amole',
                    description: 'Pay with Amole wallet',
                    icon: '💰',
                    color: '#1E88E5',
                    gradient: 'linear-gradient(135deg, #1E88E5 0%, #42A5F5 100%)',
                  },
                  {
                    value: 'mpesa',
                    label: 'M-Pesa',
                    description: 'Mobile money payment',
                    icon: '📲',
                    color: '#00A651',
                    gradient: 'linear-gradient(135deg, #00A651 0%, #00C853 100%)',
                  },
                  {
                    value: 'hellocash',
                    label: 'HelloCash',
                    description: 'Pay with HelloCash',
                    icon: '💵',
                    color: '#FF5722',
                    gradient: 'linear-gradient(135deg, #FF5722 0%, #FF7043 100%)',
                  },
                  {
                    value: 'ebirr',
                    label: 'eBirr',
                    description: 'Ethio Telecom eBirr',
                    icon: '📞',
                    color: '#9C27B0',
                    gradient: 'linear-gradient(135deg, #9C27B0 0%, #BA68C8 100%)',
                  },
                  {
                    value: 'cash',
                    label: 'Cash on Delivery',
                    description: 'Pay when you receive',
                    icon: '💵',
                    color: '#11998e',
                    gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
                  },
                  {
                    value: 'bank',
                    label: 'Bank Transfer',
                    description: 'Direct bank transfer',
                    icon: '🏛️',
                    color: '#667eea',
                    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  },
                ].map((method) => (
                  <Grid item xs={12} sm={6} md={4} key={method.value}>
                    <Paper
                      onClick={() => setFormData({ ...formData, paymentMethod: method.value })}
                      sx={{
                        p: 3,
                        cursor: 'pointer',
                        borderRadius: 4,
                        border: formData.paymentMethod === method.value 
                          ? `3px solid ${method.color}` 
                          : '2px solid rgba(102, 126, 234, 0.2)',
                        background: formData.paymentMethod === method.value
                          ? method.gradient
                          : 'white',
                        color: formData.paymentMethod === method.value ? 'white' : 'text.primary',
                        position: 'relative',
                        overflow: 'hidden',
                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          top: 0,
                          left: '-100%',
                          width: '100%',
                          height: '100%',
                          background: `linear-gradient(90deg, transparent, ${method.color}30, transparent)`,
                          transition: 'left 0.6s',
                        },
                        '&:hover::before': {
                          left: '100%',
                        },
                        '&:hover': {
                          transform: 'translateY(-8px) scale(1.02)',
                          boxShadow: `0 12px 40px ${method.color}60`,
                          border: `3px solid ${method.color}`,
                        },
                      }}
                    >
                      {method.popular && (
                        <Chip
                          label="POPULAR"
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 10,
                            right: 10,
                            background: formData.paymentMethod === method.value 
                              ? 'rgba(255, 255, 255, 0.3)'
                              : method.gradient,
                            color: formData.paymentMethod === method.value ? 'white' : 'white',
                            fontWeight: 800,
                            fontSize: '0.7rem',
                            animation: 'pulse 2s ease-in-out infinite',
                          }}
                        />
                      )}
                      <Box
                        sx={{
                          fontSize: 60,
                          mb: 2,
                          textAlign: 'center',
                          animation: formData.paymentMethod === method.value ? 'bounce 0.5s ease-out' : 'none',
                          '@keyframes bounce': {
                            '0%, 100%': { transform: 'scale(1)' },
                            '50%': { transform: 'scale(1.2)' },
                          },
                        }}
                      >
                        {method.icon}
                      </Box>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 800,
                          mb: 1,
                          textAlign: 'center',
                        }}
                      >
                        {method.label}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          textAlign: 'center',
                          opacity: formData.paymentMethod === method.value ? 0.9 : 0.7,
                        }}
                      >
                        {method.description}
                      </Typography>
                      {formData.paymentMethod === method.value && (
                        <Box
                          sx={{
                            mt: 2,
                            display: 'flex',
                            justifyContent: 'center',
                          }}
                        >
                          <CheckCircle
                            sx={{
                              fontSize: 32,
                              animation: 'scaleIn 0.3s ease-out',
                              '@keyframes scaleIn': {
                                '0%': { transform: 'scale(0)' },
                                '100%': { transform: 'scale(1)' },
                              },
                            }}
                          />
                        </Box>
                      )}
                    </Paper>
                  </Grid>
                ))}
              </Grid>

              {/* Payment Instructions */}
              {formData.paymentMethod && formData.paymentMethod !== 'cash' && (
                <Fade in={true} timeout={500}>
                  <Paper
                    sx={{
                      mt: 4,
                      p: 3,
                      borderRadius: 4,
                      background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                      border: '2px solid rgba(102, 126, 234, 0.3)',
                    }}
                  >
                    <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
                      📋 Payment Instructions
                    </Typography>
                    {formData.paymentMethod === 'telebirr' && (
                      <Box>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          1. Open your TeleBirr app
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          2. Select "Send Money" or "Pay Merchant"
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          3. Enter merchant code: <Chip label="ASFAW001" sx={{ fontWeight: 800 }} />
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          4. Enter amount: <Chip label={`Br ${total.toFixed(2)}`} sx={{ fontWeight: 800, background: '#FF6B00', color: 'white' }} />
                        </Typography>
                        <Typography variant="body1">
                          5. Complete payment and save the transaction ID
                        </Typography>
                      </Box>
                    )}
                    {formData.paymentMethod === 'cbebirr' && (
                      <Box>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          1. Open CBE Birr app or dial *847#
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          2. Select "Send Money"
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          3. Enter account: <Chip label="1000123456789" sx={{ fontWeight: 800 }} />
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          4. Amount: <Chip label={`Br ${total.toFixed(2)}`} sx={{ fontWeight: 800, background: '#006B3F', color: 'white' }} />
                        </Typography>
                        <Typography variant="body1">
                          5. Confirm and save reference number
                        </Typography>
                      </Box>
                    )}
                    {formData.paymentMethod === 'amole' && (
                      <Box>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          1. Open Amole app
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          2. Select "Pay" or "Send Money"
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          3. Scan QR code or enter: <Chip label="0918000000" sx={{ fontWeight: 800 }} />
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          4. Amount: <Chip label={`Br ${total.toFixed(2)}`} sx={{ fontWeight: 800, background: '#1E88E5', color: 'white' }} />
                        </Typography>
                        <Typography variant="body1">
                          5. Complete and save transaction ID
                        </Typography>
                      </Box>
                    )}
                    {formData.paymentMethod === 'mpesa' && (
                      <Box>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          1. Dial *334# or open M-Pesa app
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          2. Select "Send Money"
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          3. Enter number: <Chip label="0918000000" sx={{ fontWeight: 800 }} />
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          4. Amount: <Chip label={`Br ${total.toFixed(2)}`} sx={{ fontWeight: 800, background: '#00A651', color: 'white' }} />
                        </Typography>
                        <Typography variant="body1">
                          5. Enter PIN and confirm
                        </Typography>
                      </Box>
                    )}
                    {formData.paymentMethod === 'hellocash' && (
                      <Box>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          1. Open HelloCash app
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          2. Select "Send Money"
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          3. Enter: <Chip label="0918000000" sx={{ fontWeight: 800 }} />
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          4. Amount: <Chip label={`Br ${total.toFixed(2)}`} sx={{ fontWeight: 800, background: '#FF5722', color: 'white' }} />
                        </Typography>
                        <Typography variant="body1">
                          5. Confirm payment
                        </Typography>
                      </Box>
                    )}
                    {formData.paymentMethod === 'ebirr' && (
                      <Box>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          1. Dial *127# or open eBirr app
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          2. Select "Send Money"
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          3. Enter: <Chip label="0918000000" sx={{ fontWeight: 800 }} />
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          4. Amount: <Chip label={`Br ${total.toFixed(2)}`} sx={{ fontWeight: 800, background: '#9C27B0', color: 'white' }} />
                        </Typography>
                        <Typography variant="body1">
                          5. Enter PIN and confirm
                        </Typography>
                      </Box>
                    )}
                    {formData.paymentMethod === 'bank' && (
                      <Box>
                        <Typography variant="body1" sx={{ mb: 2, fontWeight: 700 }}>
                          Bank Account Details:
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                            <Typography>Bank Name:</Typography>
                            <Chip label="Commercial Bank of Ethiopia" sx={{ fontWeight: 700 }} />
                          </Box>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                            <Typography>Account Number:</Typography>
                            <Chip label="1000123456789" sx={{ fontWeight: 800 }} />
                          </Box>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                            <Typography>Account Name:</Typography>
                            <Chip label="Asfaw Spare Parts" sx={{ fontWeight: 700 }} />
                          </Box>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                            <Typography>Amount:</Typography>
                            <Chip label={`Br ${total.toFixed(2)}`} sx={{ fontWeight: 800, background: '#667eea', color: 'white' }} />
                          </Box>
                        </Box>
                        <Alert severity="info" sx={{ mt: 2 }}>
                          Please include your order reference in the transfer description
                        </Alert>
                      </Box>
                    )}
                  </Paper>
                </Fade>
              )}
            </Box>
          </Fade>
        );

      case 3:
        return (
          <Fade in={true} timeout={500}>
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Celebration
                sx={{
                  fontSize: 120,
                  color: '#11998e',
                  mb: 3,
                  animation: 'celebrate 1s ease-out',
                  '@keyframes celebrate': {
                    '0%': { transform: 'scale(0) rotate(0deg)' },
                    '50%': { transform: 'scale(1.2) rotate(180deg)' },
                    '100%': { transform: 'scale(1) rotate(360deg)' },
                  },
                }}
              />
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 900,
                  background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  mb: 2,
                }}
              >
                Order Placed Successfully!
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
                Thank you for your order, {formData.customerName}!
              </Typography>
              <Paper
                sx={{
                  p: 3,
                  maxWidth: 400,
                  margin: '0 auto 24px',
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, rgba(17, 153, 142, 0.1) 0%, rgba(56, 239, 125, 0.1) 100%)',
                  border: '2px solid rgba(17, 153, 142, 0.3)',
                }}
              >
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Order Number
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#11998e' }}>
                  {orderNumber}
                </Typography>
              </Paper>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                We'll send you an email confirmation shortly.
              </Typography>
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/')}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  fontWeight: 700,
                  py: 2,
                  px: 6,
                  fontSize: '1.1rem',
                  borderRadius: 3,
                  textTransform: 'none',
                }}
              >
                Continue Shopping
              </Button>
            </Box>
          </Fade>
        );

      default:
        return null;
    }
  };

  if (cart.length === 0 && activeStep === 0) {
    return (
      <>
        <ParticlesBackground />
        <ScrollProgressBar />
        <Container maxWidth="md" sx={{ mt: 15, mb: 8, position: 'relative', zIndex: 1 }}>
          <Paper sx={{ p: 8, textAlign: 'center', borderRadius: 6 }}>
            <ShoppingBag sx={{ fontSize: 120, color: '#667eea', mb: 3, opacity: 0.5 }} />
            <Typography variant="h3" sx={{ fontWeight: 900, mb: 2 }}>
              Your cart is empty
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/')}
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                fontWeight: 700,
                py: 2,
                px: 6,
              }}
            >
              Start Shopping
            </Button>
          </Paper>
        </Container>
      </>
    );
  }

  return (
    <>
      <ParticlesBackground />
      <ScrollProgressBar />
      <BackToTopButton />
      <AnimatedCar />
      {createdOrder && (
        <PaymentDialog
          open={paymentDialogOpen}
          onClose={handlePaymentComplete}
          order={createdOrder}
          paymentMethod={formData.paymentMethod}
          totalAmount={total}
        />
      )}
      <Container maxWidth="lg" sx={{ mt: 12, mb: 8, position: 'relative', zIndex: 1 }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate(-1)}
          sx={{
            mb: 3,
            color: '#667eea',
            fontWeight: 700,
            '&:hover': {
              background: 'rgba(102, 126, 234, 0.1)',
            },
          }}
        >
          Back
        </Button>

        <Typography
          variant="h2"
          sx={{
            fontWeight: 900,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 4,
            fontSize: { xs: '2.5rem', md: '3.5rem' },
          }}
        >
          🛍️ Complete Your Order
        </Typography>

        <Grid container spacing={4}>
          <Grid item xs={12} lg={8}>
            <Paper
              sx={{
                p: 4,
                borderRadius: 4,
                boxShadow: '0 20px 60px rgba(102, 126, 234, 0.3)',
                border: '3px solid',
                borderImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%) 1',
              }}
            >
              <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
                {steps.map((label) => (
                  <Step key={label}>
                    <StepLabel
                      StepIconProps={{
                        sx: {
                          '&.Mui-active': {
                            color: '#667eea',
                          },
                          '&.Mui-completed': {
                            color: '#11998e',
                          },
                        },
                      }}
                    >
                      {label}
                    </StepLabel>
                  </Step>
                ))}
              </Stepper>

              {renderStepContent()}

              {errors.submit && (
                <Alert severity="error" sx={{ mt: 3 }}>
                  {errors.submit}
                </Alert>
              )}

              {activeStep < 3 && (
                <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
                  {activeStep > 0 && (
                    <Button
                      onClick={handleBack}
                      startIcon={<ArrowBack />}
                      sx={{
                        flex: 1,
                        py: 1.5,
                        fontSize: '1rem',
                        fontWeight: 700,
                        borderRadius: 3,
                        textTransform: 'none',
                        border: '2px solid #667eea',
                        color: '#667eea',
                      }}
                    >
                      Back
                    </Button>
                  )}
                  <Button
                    onClick={handleNext}
                    endIcon={loading ? <CircularProgress size={20} /> : <ArrowForward />}
                    disabled={loading || (activeStep === 0 && cart.length === 0)}
                    variant="contained"
                    sx={{
                      flex: 1,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      py: 1.5,
                      fontSize: '1rem',
                      fontWeight: 700,
                      borderRadius: 3,
                      textTransform: 'none',
                    }}
                  >
                    {activeStep === steps.length - 2 ? 'Place Order' : 'Next'}
                  </Button>
                </Box>
              )}
            </Paper>
          </Grid>

          {activeStep < 3 && (
            <Grid item xs={12} lg={4}>
              <Paper
                sx={{
                  p: 4,
                  borderRadius: 4,
                  background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(240, 147, 251, 0.05) 100%)',
                  boxShadow: '0 20px 60px rgba(102, 126, 234, 0.3)',
                  border: '3px solid',
                  borderImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%) 1',
                  position: 'sticky',
                  top: 100,
                }}
              >
                <Typography variant="h5" sx={{ fontWeight: 900, mb: 3 }}>
                  Order Summary
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography>Subtotal</Typography>
                    <Typography fontWeight={700}>Br {subtotal.toFixed(2)}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography>Shipping</Typography>
                    <Typography fontWeight={700} sx={{ color: shipping === 0 ? '#11998e' : 'inherit' }}>
                      {shipping === 0 ? 'FREE' : `Br ${shipping.toFixed(2)}`}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography>Tax (15%)</Typography>
                    <Typography fontWeight={700}>Br {tax.toFixed(2)}</Typography>
                  </Box>
                  {discount > 0 && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography sx={{ color: '#11998e' }}>Discount</Typography>
                      <Typography fontWeight={700} sx={{ color: '#11998e' }}>
                        -Br {discount.toFixed(2)}
                      </Typography>
                    </Box>
                  )}
                </Box>

                <Divider sx={{ my: 3 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                  <Typography variant="h6" fontWeight={900}>
                    Total
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 900,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Br {total.toFixed(2)}
                  </Typography>
                </Box>

                {[
                  { icon: <Security />, text: 'Secure Checkout', color: '#667eea' },
                  { icon: <LocalShipping />, text: 'Fast Delivery', color: '#4facfe' },
                  { icon: <CheckCircle />, text: 'Quality Guaranteed', color: '#11998e' },
                ].map((badge, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      p: 2,
                      mb: 2,
                      borderRadius: 2,
                      background: `linear-gradient(135deg, ${badge.color}10 0%, ${badge.color}20 100%)`,
                      border: `2px solid ${badge.color}30`,
                    }}
                  >
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        background: `linear-gradient(135deg, ${badge.color} 0%, ${badge.color}dd 100%)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                      }}
                    >
                      {badge.icon}
                    </Box>
                    <Typography fontWeight={700}>{badge.text}</Typography>
                  </Box>
                ))}
              </Paper>
            </Grid>
          )}
        </Grid>
      </Container>
    </>
  );
};

export default UltimateOrderPage;
