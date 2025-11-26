import axios from 'axios';
import React, { useState, useEffect } from 'react';
import {
  Typography,
  Container,
  TextField,
  Button,
  Grid,
  Paper,
  Box,
  CardMedia,
  Divider,
  IconButton,
  CircularProgress,
  Stepper,
  Step,
  StepLabel,
  Alert,
  Snackbar,
  Tooltip,
  Zoom,
  Fab,
} from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Add,
  Remove,
  ShoppingBag,
  Person,
  Email,
  Home,
  Payment,
  CheckCircle,
  ArrowBack,
  ArrowUpward,
  DarkMode,
  LightMode,
} from '@mui/icons-material';
import api from '../services/api';
import { useTheme } from '../contexts/ThemeContext';
import Toast from '../components/Toast';
import ProductImage from '../components/ProductImage';

const steps = ['Review Order', 'Shipping Details', 'Place Order'];

const OrderPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { darkMode, toggleDarkMode } = useTheme();
  const [showScrollTop, setShowScrollTop] = useState(false);

  const { cart: initialCart = [], currency = 'ETB', exchangeRate = 0.018, product } =
    location.state || {};

  const [cart, setCart] = useState(
    initialCart.length > 0
      ? initialCart
      : product
      ? [{ ...product, quantity: 1 }]
      : []
  );

  const [activeStep, setActiveStep] = useState(0);
  const [form, setForm] = useState({
    customerName: '',
    email: '',
    address: '',
    phone: '',
  });
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const sum = cart.reduce(
      (acc, item) =>
        acc + (currency === 'USD' ? item.price * exchangeRate : item.price) * item.quantity,
      0
    );
    setTotal(sum.toFixed(2));
  }, [cart, currency, exchangeRate]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateQuantity = (index, change) => {
    setCart((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, quantity: Math.max(1, item.quantity + change) } : item
      )
    );
  };

  const handleNext = () => {
    if (activeStep === 0) {
      setActiveStep(1);
    } else if (activeStep === 1) {
      if (!form.customerName || !form.email || !form.address) {
        setError('Please fill in all required fields');
        return;
      }
      setActiveStep(2);
    }
  };

  const handleBack = () => {
    setActiveStep(activeStep - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      setError('No products selected!');
      return;
    }

    setLoading(true);
    setError(null);

    const products = cart.map((item) => {
      const imageUrl = item.imageUrl?.startsWith('http')
        ? item.imageUrl
        : `${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/${item.imageUrl?.replace(/^\/+/, '')}`;

      return {
        name: item.name,
        quantity: item.quantity || 1,
        price: Number(item.price),
        image: imageUrl,
      };
    });

    const orderData = {
      customerName: form.customerName,
      email: form.email,
      products,
      address: form.address,
    };

    try {
      await api.post('/orders', orderData);
      setSuccess(true);
      setForm({ customerName: '', email: '', address: '', phone: '' });
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (err) {
      console.error('Failed to submit order:', err);
      setError(err.response?.data?.error || 'Failed to submit order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!cart.length) {
    return (
      <Container sx={{ mt: 10, mb: 8, textAlign: 'center' }}>
        <Paper
          sx={{
            p: 6,
            borderRadius: 4,
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          }}
        >
          <ShoppingBag sx={{ fontSize: 80, color: '#667eea', mb: 2, opacity: 0.5 }} />
          <Typography variant="h5" color="error" gutterBottom sx={{ fontWeight: 700 }}>
          ⚠️ No products selected for ordering.
        </Typography>
        <Button
          variant="contained"
            onClick={() => navigate('/')}
            startIcon={<ArrowBack />}
          sx={{
              mt: 3,
            px: 4,
              py: 1.5,
              fontSize: '1rem',
            fontWeight: 600,
              textTransform: 'none',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: 3,
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
              },
              transition: 'all 0.3s ease',
          }}
        >
          Go Back to Products
        </Button>
        </Paper>
      </Container>
    );
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: 6,
        position: 'relative',
        background: darkMode
          ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 50%, rgba(240, 147, 251, 0.1) 100%)'
          : 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 50%, rgba(240, 147, 251, 0.05) 100%)',
      }}
    >
      {/* Floating Action Buttons */}
      <Box
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          zIndex: 1000,
        }}
      >
        <Zoom in={showScrollTop}>
          <Tooltip title="Scroll to top">
            <Fab
              onClick={scrollToTop}
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                '&:hover': {
                  transform: 'scale(1.1)',
                  boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              <ArrowUpward />
            </Fab>
          </Tooltip>
        </Zoom>
        <Tooltip title={darkMode ? 'Light Mode' : 'Dark Mode'}>
          <Fab
            onClick={toggleDarkMode}
            sx={{
              background: darkMode
                ? 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)'
                : 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
              color: 'white',
              '&:hover': {
                transform: 'scale(1.1) rotate(180deg)',
                boxShadow: '0 8px 25px rgba(0,0,0,0.3)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            {darkMode ? <LightMode /> : <DarkMode />}
          </Fab>
        </Tooltip>
      </Box>
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <Box mb={4} textAlign="center">
          <Button
            startIcon={<ArrowBack />}
            onClick={() => navigate('/cart')}
            sx={{
              mb: 2,
              color: '#667eea',
              textTransform: 'none',
              fontWeight: 600,
              '&:hover': {
                background: 'rgba(102, 126, 234, 0.1)',
              },
            }}
          >
            Back to Cart
          </Button>
        <Typography
          variant="h3"
            sx={{
              fontWeight: 900,
              fontSize: { xs: '2rem', md: '3rem' },
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              mb: 2,
            }}
          >
            <ShoppingBag sx={{ mr: 1, fontSize: 48, verticalAlign: 'middle' }} />
            Checkout
          </Typography>
        </Box>

        {/* Stepper */}
        <Paper
          sx={{
            p: 3,
            mb: 4,
            borderRadius: 4,
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          }}
        >
          <Stepper activeStep={activeStep} alternativeLabel>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Paper>

        {/* Main Content */}
        <Paper
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 5,
            backdropFilter: 'blur(20px) saturate(180%)',
            background: 'rgba(255, 255, 255, 0.95)',
            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
          }}
        >
          <Grid container spacing={4}>
            {/* Order Summary - Always Visible */}
            <Grid item xs={12} md={5}>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  mb: 3,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontSize: '1.75rem',
                }}
              >
                🛍️ Order Summary
              </Typography>

              <Box display="flex" flexDirection="column" gap={2} mb={3}>
              {cart.map((item, index) => {
                  const imageUrl = item.imageUrl?.startsWith('http')
                  ? item.imageUrl
                    : `${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/${item.imageUrl?.replace(/^\/+/, '')}`;

                return (
                  <Paper
                    key={index}
                    sx={{
                      p: 2,
                        borderRadius: 3,
                        display: 'flex',
                        alignItems: 'center',
                      gap: 2,
                        background: 'rgba(255, 255, 255, 0.9)',
                        border: '1px solid rgba(102, 126, 234, 0.2)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateX(4px)',
                          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.2)',
                      },
                    }}
                  >
                    <CardMedia
                      component="img"
                      image={imageUrl}
                      alt={item.name}
                      sx={{
                        width: 80,
                        height: 80,
                          borderRadius: 2,
                          objectFit: 'cover',
                          border: '2px solid #667eea',
                      }}
                    />
                    <Box flex={1}>
                        <Typography fontWeight={700} sx={{ fontSize: '1rem' }}>
                        {item.name}
                      </Typography>
                      <Typography color="text.secondary" fontSize={14}>
                        {item.category}
                      </Typography>
                        <Box display="flex" alignItems="center" gap={1} mt={0.5}>
                      <IconButton
                            size="small"
                        onClick={() => updateQuantity(index, -1)}
                        sx={{
                              background: 'rgba(102, 126, 234, 0.1)',
                              color: '#667eea',
                              '&:hover': {
                                background: 'rgba(102, 126, 234, 0.2)',
                              },
                            }}
                          >
                            <Remove fontSize="small" />
                      </IconButton>
                          <Typography sx={{ minWidth: 30, textAlign: 'center', fontWeight: 700 }}>
                        {item.quantity}
                      </Typography>
                      <IconButton
                            size="small"
                        onClick={() => updateQuantity(index, 1)}
                        sx={{
                              background: 'rgba(102, 126, 234, 0.1)',
                              color: '#667eea',
                              '&:hover': {
                                background: 'rgba(102, 126, 234, 0.2)',
                              },
                            }}
                          >
                            <Add fontSize="small" />
                      </IconButton>
                    </Box>
                      </Box>
                      <Typography fontWeight={700} color="#667eea" sx={{ fontSize: '1.1rem' }}>
                        {currency === 'ETB' ? 'Br ' : '$'}
                        {(
                          (currency === 'USD' ? item.price * exchangeRate : item.price) *
                          item.quantity
                        ).toFixed(2)}
                      </Typography>
                  </Paper>
                );
              })}
              </Box>

              <Divider sx={{ my: 2 }} />

              <Paper
                sx={{
                  p: 3,
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                }}
              >
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body1" color="text.secondary">
                    Subtotal
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    {currency === 'ETB' ? 'Br ' : '$'}
                    {total}
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body1" color="text.secondary">
                    Shipping
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600, color: '#667eea' }}>
                    Free
                  </Typography>
                </Box>
                <Divider sx={{ my: 1.5 }} />
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Total
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 800,
                      color: '#667eea',
                    }}
                  >
                    {currency === 'ETB' ? 'Br ' : '$'}
                    {total}
              </Typography>
                </Box>
              </Paper>
            </Grid>

            {/* Form Section */}
            <Grid item xs={12} md={7}>
              {activeStep === 0 && (
                <Box>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 800,
                      mb: 3,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      fontSize: '1.75rem',
                    }}
                  >
                    Review Your Order
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                    Please review your order items and quantities. Click "Continue" to proceed with
                    shipping details.
                  </Typography>
                </Box>
              )}

              {activeStep === 1 && (
                <Box>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 800,
                      mb: 3,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      fontSize: '1.75rem',
                    }}
                  >
                    <Person sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Shipping Information
              </Typography>

                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Full Name"
                      fullWidth
                        required
                      value={form.customerName}
                        onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                        InputProps={{
                          startAdornment: <Person sx={{ mr: 1, color: '#667eea' }} />,
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            '&:hover fieldset': {
                              borderColor: '#667eea',
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: '#667eea',
                              borderWidth: 2,
                            },
                          },
                        }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Email Address"
                      type="email"
                      fullWidth
                        required
                      value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        InputProps={{
                          startAdornment: <Email sx={{ mr: 1, color: '#667eea' }} />,
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            '&:hover fieldset': {
                              borderColor: '#667eea',
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: '#667eea',
                              borderWidth: 2,
                            },
                          },
                        }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      label="Shipping Address"
                      fullWidth
                      multiline
                      minRows={3}
                        required
                      value={form.address}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                        InputProps={{
                          startAdornment: <Home sx={{ mr: 1, color: '#667eea', mt: 1 }} />,
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            '&:hover fieldset': {
                              borderColor: '#667eea',
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: '#667eea',
                              borderWidth: 2,
                            },
                          },
                        }}
                      />
                    </Grid>
                  </Grid>
                </Box>
              )}

              {activeStep === 2 && (
                <Box textAlign="center">
                  <CheckCircle sx={{ fontSize: 80, color: '#667eea', mb: 2 }} />
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                    Ready to Place Order
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                    Review your information and click "Place Order" to complete your purchase.
                  </Typography>
                </Box>
              )}

              {/* Navigation Buttons */}
              <Box display="flex" justifyContent="space-between" mt={4}>
                <Button
                  disabled={activeStep === 0}
                  onClick={handleBack}
                  sx={{
                    textTransform: 'none',
                    fontWeight: 600,
                    color: '#667eea',
                  }}
                >
                  Back
                </Button>
                {activeStep < 2 ? (
                  <Button
                    variant="contained"
                    onClick={handleNext}
                    sx={{
                      px: 4,
                      py: 1.5,
                      textTransform: 'none',
                      fontWeight: 700,
                      borderRadius: 3,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    Continue
                  </Button>
                ) : (
                    <Button
                      variant="contained"
                    onClick={handleSubmit}
                      disabled={loading}
                    startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <Payment />}
                      sx={{
                      px: 5,
                      py: 1.5,
                      textTransform: 'none',
                        fontWeight: 700,
                      fontSize: '1.1rem',
                      borderRadius: 3,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                      '&:hover': {
                        transform: 'translateY(-3px)',
                        boxShadow: '0 8px 25px rgba(102, 126, 234, 0.5)',
                      },
                      transition: 'all 0.3s ease',
                      '&:disabled': {
                        background: 'rgba(102, 126, 234, 0.5)',
                        },
                      }}
                    >
                    {loading ? 'Placing Order...' : 'Place Order'}
                  </Button>
                )}
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>

      {/* Toast Notifications */}
      <Toast
        open={success}
        onClose={() => setSuccess(false)}
        message="✅ Order placed successfully! Redirecting..."
        type="success"
      />

      <Toast
        open={!!error}
        onClose={() => setError(null)}
        message={error}
        type="error"
        duration={5000}
      />
    </Box>
  );
};

export default OrderPage;
