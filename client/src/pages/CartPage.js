import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Typography,
  Container,
  Box,
  Button,
  IconButton,
  CardMedia,
  Paper,
  Grid,
  Chip,
  Divider,
  Tooltip,
  Zoom,
  Fab,
} from '@mui/material';
import {
  Delete,
  Add,
  Remove,
  ShoppingCart,
  ArrowBack,
  LocalShipping,
  Security,
  Payment,
  Favorite,
  Share,
  ArrowUpward,
  DarkMode,
  LightMode,
} from '@mui/icons-material';
import { useTheme } from '../contexts/ThemeContext';
import Toast from '../components/Toast';
import ProductImage from '../components/ProductImage';

const CartPage = ({ cart, setCart }) => {
  const navigate = useNavigate();
  const { darkMode, toggleDarkMode } = useTheme();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [toast, setToast] = useState({ open: false, message: '', type: 'success' });

  React.useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item._id !== id));
  };

  const updateQuantity = (id, change) => {
    setCart((prev) =>
      prev.map((item) =>
        item._id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      setToast({ open: true, message: 'Your cart is empty!', type: 'warning' });
      return;
    }
    navigate('/order', { state: { cart, total } });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My Shopping Cart',
        text: `I have ${itemCount} items in my cart totaling ${total.toFixed(2)} ETB`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      setToast({ open: true, message: 'Cart link copied!', type: 'success' });
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 10, mb: 8, position: 'relative', zIndex: 1 }}>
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
      {/* Header */}
      <Box mb={4}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate('/')}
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
          Continue Shopping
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
            mb: 1,
          }}
        >
          🛍️ Your Shopping Cart
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {itemCount} {itemCount === 1 ? 'item' : 'items'} in your cart
        </Typography>
      </Box>

      {cart.length === 0 ? (
        <Paper
          sx={{
            p: 8,
            textAlign: 'center',
            borderRadius: 4,
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          }}
        >
          <ShoppingCart sx={{ fontSize: 80, color: '#667eea', mb: 2, opacity: 0.5 }} />
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 700, color: '#2d3748' }}>
            Your cart is empty
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Start adding products to your cart to see them here
          </Typography>
          <Button
            variant="contained"
            onClick={() => navigate('/')}
            size="large"
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              px: 5,
              py: 1.5,
              borderRadius: 3,
              fontWeight: 700,
              fontSize: '1.1rem',
              textTransform: 'none',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            Browse Products
          </Button>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {/* Cart Items */}
          <Grid item xs={12} md={8}>
            <Box display="flex" flexDirection="column" gap={2}>
              {cart.map((item) => (
                <Paper
                  key={item._id}
                  sx={{
                    p: 3,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 3,
                    borderRadius: 4,
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(20px)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 12px 40px rgba(102, 126, 234, 0.3)',
                    },
                  }}
                >
                  <Box sx={{ width: 120, height: 120, borderRadius: 3, overflow: 'hidden' }}>
                    <ProductImage
                      imageUrl={item.imageUrl}
                      productName={item.name}
                      category={item.category}
                      height={120}
                      width={120}
                      viewMode="list"
                    />
                  </Box>

                  <Box flex={1}>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        fontSize: '1.3rem',
                        mb: 1,
                        color: '#2d3748',
                      }}
                    >
                      {item.name}
                    </Typography>
                    <Chip
                      label={item.category}
                      size="small"
                      sx={{
                        mb: 1,
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        fontWeight: 600,
                      }}
                    />
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        color: '#667eea',
                        mt: 1,
                      }}
                    >
                      Br {item.price.toFixed(2)}
                    </Typography>
                  </Box>

                  <Box
                    display="flex"
                    flexDirection="column"
                    alignItems="center"
                    gap={1}
                    sx={{ minWidth: 120 }}
                  >
                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                      Quantity
                    </Typography>
                    <Box display="flex" alignItems="center" gap={1}>
                      <IconButton
                        onClick={() => updateQuantity(item._id, -1)}
                        sx={{
                          background: 'rgba(102, 126, 234, 0.1)',
                          color: '#667eea',
                          '&:hover': {
                            background: 'rgba(102, 126, 234, 0.2)',
                            transform: 'scale(1.1)',
                          },
                          transition: 'all 0.3s ease',
                        }}
                      >
                        <Remove />
                      </IconButton>
                      <Typography
                        sx={{
                          minWidth: 40,
                          textAlign: 'center',
                          fontWeight: 700,
                          fontSize: '1.2rem',
                        }}
                      >
                        {item.quantity}
                      </Typography>
                      <IconButton
                        onClick={() => updateQuantity(item._id, 1)}
                        sx={{
                          background: 'rgba(102, 126, 234, 0.1)',
                          color: '#667eea',
                          '&:hover': {
                            background: 'rgba(102, 126, 234, 0.2)',
                            transform: 'scale(1.1)',
                          },
                          transition: 'all 0.3s ease',
                        }}
                      >
                        <Add />
                      </IconButton>
                    </Box>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 600,
                        color: '#667eea',
                        mt: 1,
                      }}
                    >
                      Subtotal: Br {(item.price * item.quantity).toFixed(2)}
                    </Typography>
                  </Box>

                  <IconButton
                    onClick={() => removeItem(item._id)}
                    sx={{
                      color: '#e53e3e',
                      background: 'rgba(229, 62, 62, 0.1)',
                      '&:hover': {
                        background: 'rgba(229, 62, 62, 0.2)',
                        transform: 'scale(1.1) rotate(90deg)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <Delete />
                  </IconButton>
                </Paper>
              ))}
            </Box>
          </Grid>

          {/* Order Summary */}
          <Grid item xs={12} md={4}>
            <Paper
              sx={{
                p: 4,
                borderRadius: 4,
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                position: 'sticky',
                top: 100,
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  mb: 3,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Order Summary
              </Typography>

              <Box mb={3}>
                <Box display="flex" justifyContent="space-between" mb={2}>
                  <Typography variant="body1" color="text.secondary">
                    Subtotal ({itemCount} items)
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    Br {total.toFixed(2)}
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={2}>
                  <Typography variant="body1" color="text.secondary">
                    Shipping
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600, color: '#667eea' }}>
                    Free
                  </Typography>
                </Box>
                <Divider sx={{ my: 2 }} />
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
                    Br {total.toFixed(2)}
                  </Typography>
                </Box>
              </Box>

              <Button
                fullWidth
                variant="contained"
                size="large"
                onClick={handleCheckout}
                startIcon={<Payment />}
                sx={{
                  py: 1.75,
                  mb: 2,
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  textTransform: 'none',
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.5)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Proceed to Checkout
              </Button>

              <Box
                sx={{
                  mt: 3,
                  p: 2,
                  borderRadius: 2,
                  background: 'rgba(102, 126, 234, 0.05)',
                }}
              >
                <Box display="flex" alignItems="center" gap={1} mb={1}>
                  <Security sx={{ color: '#667eea', fontSize: 20 }} />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Secure Checkout
                  </Typography>
                </Box>
                <Box display="flex" alignItems="center" gap={1}>
                  <LocalShipping sx={{ color: '#667eea', fontSize: 20 }} />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Free Shipping
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      )}

      {/* Toast Notifications */}
      <Toast
        open={toast.open}
        onClose={() => setToast({ ...toast, open: false })}
        message={toast.message}
        type={toast.type}
      />
    </Container>
  );
};

export default CartPage;
