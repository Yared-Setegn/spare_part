import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Typography,
  Container,
  Box,
  Button,
  IconButton,
  Paper,
  Grid,
  Chip,
  Divider,
  Tooltip,
  Zoom,
  Card,
  CardContent,
  Avatar,
  Badge,
  Fade,
  Slide,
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
  CheckCircle,
  LocalOffer,
  TrendingUp,
} from '@mui/icons-material';
import ParticlesBackground from '../components/ParticlesBackground';
import ScrollProgressBar from '../components/ScrollProgressBar';
import BackToTopButton from '../components/BackToTopButton';
import SectionDivider from '../components/SectionDivider';

const EnhancedCartPage = ({ cart, setCart }) => {
  const navigate = useNavigate();
  const [animateItems, setAnimateItems] = useState(false);

  useEffect(() => {
    setAnimateItems(true);
  }, []);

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

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = total > 1000 ? 0 : 50;
  const tax = total * 0.15;
  const discount = total > 2000 ? total * 0.1 : 0;
  const finalTotal = total + shipping + tax - discount;

  if (cart.length === 0) {
    return (
      <>
        <ParticlesBackground />
        <ScrollProgressBar />
        <Container maxWidth="lg" sx={{ mt: 15, mb: 8, position: 'relative', zIndex: 1 }}>
          <Paper
            sx={{
              p: 8,
              textAlign: 'center',
              borderRadius: 6,
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 20px 60px rgba(102, 126, 234, 0.3)',
              border: '3px solid',
              borderImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%) 1',
            }}
          >
            <ShoppingCart
              sx={{
                fontSize: 120,
                color: '#667eea',
                mb: 3,
                opacity: 0.5,
                animation: 'float 3s ease-in-out infinite',
                '@keyframes float': {
                  '0%, 100%': { transform: 'translateY(0)' },
                  '50%': { transform: 'translateY(-20px)' },
                },
              }}
            />
            <Typography
              variant="h3"
              sx={{
                fontWeight: 900,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 2,
              }}
            >
              Your Cart is Empty
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
              Start shopping and add items to your cart!
            </Typography>
            <Button
              variant="contained"
              size="large"
              startIcon={<ArrowBack />}
              onClick={() => navigate('/')}
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                py: 2,
                px: 6,
                fontSize: '1.1rem',
                fontWeight: 700,
                borderRadius: 3,
                textTransform: 'none',
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
                '&:hover': {
                  transform: 'translateY(-3px)',
                  boxShadow: '0 12px 35px rgba(102, 126, 234, 0.6)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              Continue Shopping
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
      <Container maxWidth="xl" sx={{ mt: 12, mb: 8, position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <Box sx={{ mb: 6 }}>
          <Button
            startIcon={<ArrowBack />}
            onClick={() => navigate('/')}
            sx={{
              mb: 3,
              color: '#667eea',
              fontWeight: 700,
              fontSize: '1rem',
              '&:hover': {
                background: 'rgba(102, 126, 234, 0.1)',
                transform: 'translateX(-5px)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            Continue Shopping
          </Button>

          <Typography
            variant="h2"
            sx={{
              fontWeight: 900,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 2,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
            }}
          >
            🛒 Shopping Cart
          </Typography>
          <Typography variant="h6" color="text.secondary">
            {cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {/* Cart Items */}
          <Grid item xs={12} lg={8}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {cart.map((item, index) => (
                <Slide
                  key={item._id}
                  direction="right"
                  in={animateItems}
                  timeout={300 + index * 100}
                >
                  <Card
                    sx={{
                      borderRadius: 4,
                      overflow: 'hidden',
                      background: 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(20px)',
                      boxShadow: '0 8px 32px rgba(102, 126, 234, 0.2)',
                      border: '2px solid rgba(102, 126, 234, 0.1)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-5px)',
                        boxShadow: '0 12px 40px rgba(102, 126, 234, 0.3)',
                        border: '2px solid rgba(102, 126, 234, 0.3)',
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Grid container spacing={3} alignItems="center">
                        {/* Product Image */}
                        <Grid item xs={12} sm={3}>
                          <Box
                            sx={{
                              position: 'relative',
                              borderRadius: 3,
                              overflow: 'hidden',
                              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                            }}
                          >
                            <img
                              src={item.imageUrl || 'https://via.placeholder.com/150'}
                              alt={item.name}
                              style={{
                                width: '100%',
                                height: 150,
                                objectFit: 'cover',
                              }}
                            />
                            {item.discount && (
                              <Chip
                                icon={<LocalOffer />}
                                label={`-${item.discount}%`}
                                size="small"
                                sx={{
                                  position: 'absolute',
                                  top: 10,
                                  right: 10,
                                  background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
                                  color: 'white',
                                  fontWeight: 800,
                                }}
                              />
                            )}
                          </Box>
                        </Grid>

                        {/* Product Info */}
                        <Grid item xs={12} sm={5}>
                          <Typography
                            variant="h6"
                            sx={{
                              fontWeight: 800,
                              mb: 1,
                              fontSize: { xs: '1.1rem', md: '1.3rem' },
                            }}
                          >
                            {item.name}
                          </Typography>
                          <Chip
                            label={item.category}
                            size="small"
                            sx={{
                              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                              color: 'white',
                              fontWeight: 600,
                              mb: 2,
                            }}
                          />
                          <Typography
                            variant="h5"
                            sx={{
                              fontWeight: 900,
                              color: '#667eea',
                            }}
                          >
                            Br {item.price.toFixed(2)}
                          </Typography>
                        </Grid>

                        {/* Quantity Controls */}
                        <Grid item xs={12} sm={4}>
                          <Box
                            sx={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: 2,
                              alignItems: { xs: 'flex-start', sm: 'flex-end' },
                            }}
                          >
                            <Box
                              sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1,
                                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                                borderRadius: 3,
                                p: 1,
                                border: '2px solid rgba(102, 126, 234, 0.2)',
                              }}
                            >
                              <IconButton
                                size="small"
                                onClick={() => updateQuantity(index, -1)}
                                sx={{
                                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                  color: 'white',
                                  '&:hover': {
                                    transform: 'scale(1.1)',
                                    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                                  },
                                }}
                              >
                                <Remove />
                              </IconButton>
                              <Typography
                                variant="h6"
                                sx={{
                                  fontWeight: 800,
                                  minWidth: 40,
                                  textAlign: 'center',
                                }}
                              >
                                {item.quantity}
                              </Typography>
                              <IconButton
                                size="small"
                                onClick={() => updateQuantity(index, 1)}
                                sx={{
                                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                  color: 'white',
                                  '&:hover': {
                                    transform: 'scale(1.1)',
                                    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                                  },
                                }}
                              >
                                <Add />
                              </IconButton>
                            </Box>

                            <Typography
                              variant="h6"
                              sx={{
                                fontWeight: 800,
                                color: '#667eea',
                              }}
                            >
                              Subtotal: Br {(item.price * item.quantity).toFixed(2)}
                            </Typography>

                            <Tooltip title="Remove from cart">
                              <IconButton
                                onClick={() => removeItem(index)}
                                sx={{
                                  color: '#e53e3e',
                                  '&:hover': {
                                    background: 'rgba(229, 62, 62, 0.1)',
                                    transform: 'scale(1.1) rotate(10deg)',
                                  },
                                  transition: 'all 0.3s ease',
                                }}
                              >
                                <Delete />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                </Slide>
              ))}
            </Box>
          </Grid>

          {/* Order Summary */}
          <Grid item xs={12} lg={4}>
            <Paper
              sx={{
                p: 4,
                borderRadius: 4,
                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(240, 147, 251, 0.05) 100%)',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 20px 60px rgba(102, 126, 234, 0.3)',
                border: '3px solid',
                borderImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%) 1',
                position: 'sticky',
                top: 100,
              }}
            >
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 900,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  mb: 4,
                }}
              >
                Order Summary
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body1" color="text.secondary">
                    Subtotal ({cart.length} items)
                  </Typography>
                  <Typography variant="body1" fontWeight={700}>
                    Br {total.toFixed(2)}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body1" color="text.secondary">
                    Shipping
                  </Typography>
                  <Typography
                    variant="body1"
                    fontWeight={700}
                    sx={{ color: shipping === 0 ? '#11998e' : 'inherit' }}
                  >
                    {shipping === 0 ? 'FREE' : `Br ${shipping.toFixed(2)}`}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body1" color="text.secondary">
                    Tax (15%)
                  </Typography>
                  <Typography variant="body1" fontWeight={700}>
                    Br {tax.toFixed(2)}
                  </Typography>
                </Box>

                {discount > 0 && (
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body1" sx={{ color: '#11998e' }}>
                      Discount (10%)
                    </Typography>
                    <Typography variant="body1" fontWeight={700} sx={{ color: '#11998e' }}>
                      -Br {discount.toFixed(2)}
                    </Typography>
                  </Box>
                )}
              </Box>

              <Divider sx={{ my: 3, borderWidth: 2 }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
                <Typography variant="h5" fontWeight={900}>
                  Total
                </Typography>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 900,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Br {finalTotal.toFixed(2)}
                </Typography>
              </Box>

              <Button
                variant="contained"
                fullWidth
                size="large"
                onClick={() => navigate('/order', { state: { cart } })}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  py: 2,
                  fontSize: '1.2rem',
                  fontWeight: 800,
                  borderRadius: 3,
                  textTransform: 'none',
                  boxShadow: '0 8px 25px rgba(102, 126, 234, 0.5)',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: '0 12px 35px rgba(102, 126, 234, 0.7)',
                    background: 'linear-gradient(135deg, #764ba2 0%, #f093fb 100%)',
                  },
                  transition: 'all 0.3s ease',
                  mb: 3,
                }}
              >
                Proceed to Checkout
              </Button>

              {/* Trust Badges */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {[
                  { icon: <Security />, text: 'Secure Payment', color: '#667eea' },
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
                    <Typography variant="body1" fontWeight={700}>
                      {badge.text}
                    </Typography>
                  </Box>
                ))}
              </Box>

              {total > 1000 && (
                <Box
                  sx={{
                    mt: 3,
                    p: 2,
                    borderRadius: 3,
                    background: 'linear-gradient(135deg, rgba(17, 153, 142, 0.1) 0%, rgba(56, 239, 125, 0.1) 100%)',
                    border: '2px solid rgba(17, 153, 142, 0.3)',
                    textAlign: 'center',
                  }}
                >
                  <Typography variant="body1" fontWeight={700} sx={{ color: '#11998e' }}>
                    🎉 You've earned FREE shipping!
                  </Typography>
                </Box>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default EnhancedCartPage;
