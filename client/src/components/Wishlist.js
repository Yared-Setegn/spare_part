/**
 * Wishlist Component
 */

import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Card, CardContent, CardMedia, IconButton,
  Button, Grid, Chip, Tooltip, Snackbar, Alert, Badge
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Favorite, FavoriteBorder, ShoppingCart, Delete,
  Share, CompareArrows, Visibility
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const WishlistCard = styled(Card)(({ theme }) => ({
  borderRadius: 16,
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  border: '1px solid rgba(0,0,0,0.08)',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
  }
}));

const WishlistButton = styled(IconButton)(({ theme, isWishlisted }) => ({
  position: 'absolute',
  top: 12,
  right: 12,
  backgroundColor: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(10px)',
  color: isWishlisted ? '#ef4444' : '#64748b',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    transform: 'scale(1.1)',
    color: '#ef4444',
  },
  transition: 'all 0.3s ease',
}));

const Wishlist = ({ addToCart }) => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [notification, setNotification] = useState({ open: false, message: '', severity: 'success' });
  const navigate = useNavigate();

  useEffect(() => {
    loadWishlist();
  }, []);

  const loadWishlist = () => {
    const saved = localStorage.getItem('wishlist');
    if (saved) {
      setWishlistItems(JSON.parse(saved));
    }
  };

  const removeFromWishlist = (productId) => {
    const updated = wishlistItems.filter(item => item._id !== productId);
    setWishlistItems(updated);
    localStorage.setItem('wishlist', JSON.stringify(updated));
    showNotification('Removed from wishlist', 'info');
  };

  const addToCartFromWishlist = (product) => {
    addToCart(product);
    showNotification('Added to cart!', 'success');
  };

  const shareProduct = (product) => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Check out this ${product.name} from Asfaw Spare Parts`,
        url: window.location.origin + `/product/${product._id}`
      });
    } else {
      navigator.clipboard.writeText(`${window.location.origin}/product/${product._id}`);
      showNotification('Link copied to clipboard!', 'success');
    }
  };

  const showNotification = (message, severity) => {
    setNotification({ open: true, message, severity });
  };

  const clearWishlist = () => {
    setWishlistItems([]);
    localStorage.removeItem('wishlist');
    showNotification('Wishlist cleared', 'info');
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight={800} sx={{ color: '#2d3748', mb: 1 }}>
            My Wishlist
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {wishlistItems.length} item{wishlistItems.length !== 1 ? 's' : ''} saved for later
          </Typography>
        </Box>
        {wishlistItems.length > 0 && (
          <Button
            variant="outlined"
            color="error"
            onClick={clearWishlist}
            startIcon={<Delete />}
            sx={{ textTransform: 'none' }}
          >
            Clear All
          </Button>
        )}
      </Box>

      {/* Wishlist Items */}
      {wishlistItems.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Favorite sx={{ fontSize: 80, color: '#e2e8f0', mb: 2 }} />
          <Typography variant="h5" sx={{ color: '#64748b', mb: 2 }}>
            Your wishlist is empty
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Start adding products you love to keep track of them
          </Typography>
          <Button
            variant="contained"
            onClick={() => navigate('/')}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              textTransform: 'none',
              px: 4,
              py: 1.5,
              borderRadius: 2
            }}
          >
            Browse Products
          </Button>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {wishlistItems.map((product) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product._id}>
              <WishlistCard>
                <Box sx={{ position: 'relative' }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={product.imageUrl || '/placeholder-product.jpg'}
                    alt={product.name}
                    sx={{ objectFit: 'cover' }}
                  />
                  <WishlistButton
                    isWishlisted={true}
                    onClick={() => removeFromWishlist(product._id)}
                  >
                    <Favorite />
                  </WishlistButton>
                  
                  {product.inStock === false && (
                    <Chip
                      label="Out of Stock"
                      color="error"
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: 12,
                        left: 12,
                        fontWeight: 600
                      }}
                    />
                  )}
                </Box>

                <CardContent sx={{ p: 2.5 }}>
                  <Typography variant="h6" fontWeight={600} sx={{ mb: 1, color: '#2d3748' }}>
                    {product.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {product.category}
                  </Typography>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                    <Typography variant="h6" fontWeight={700} sx={{ color: '#667eea' }}>
                      Br {product.price}
                    </Typography>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <Typography
                        variant="body2"
                        sx={{
                          textDecoration: 'line-through',
                          color: '#94a3b8'
                        }}
                      >
                        Br {product.originalPrice}
                      </Typography>
                    )}
                  </Box>

                  {/* Action Buttons */}
                  <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                    <Button
                      fullWidth
                      variant="contained"
                      startIcon={<ShoppingCart />}
                      onClick={() => addToCartFromWishlist(product)}
                      disabled={product.inStock === false}
                      sx={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        textTransform: 'none',
                        fontWeight: 600,
                        borderRadius: 2
                      }}
                    >
                      Add to Cart
                    </Button>
                  </Box>

                  {/* Secondary Actions */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Tooltip title="View Details">
                      <IconButton
                        size="small"
                        onClick={() => navigate(`/product/${product._id}`)}
                        sx={{ color: '#64748b' }}
                      >
                        <Visibility />
                      </IconButton>
                    </Tooltip>
                    
                    <Tooltip title="Share">
                      <IconButton
                        size="small"
                        onClick={() => shareProduct(product)}
                        sx={{ color: '#64748b' }}
                      >
                        <Share />
                      </IconButton>
                    </Tooltip>
                    
                    <Tooltip title="Compare">
                      <IconButton
                        size="small"
                        sx={{ color: '#64748b' }}
                      >
                        <CompareArrows />
                      </IconButton>
                    </Tooltip>
                    
                    <Tooltip title="Remove">
                      <IconButton
                        size="small"
                        onClick={() => removeFromWishlist(product._id)}
                        sx={{ color: '#ef4444' }}
                      >
                        <Delete />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </CardContent>
              </WishlistCard>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Notification */}
      <Snackbar
        open={notification.open}
        autoHideDuration={3000}
        onClose={() => setNotification({ ...notification, open: false })}
      >
        <Alert severity={notification.severity} onClose={() => setNotification({ ...notification, open: false })}>
          {notification.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

// Wishlist Hook for other components
export const useWishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('wishlist');
    if (saved) {
      setWishlistItems(JSON.parse(saved));
    }
  }, []);

  const addToWishlist = (product) => {
    const existing = wishlistItems.find(item => item._id === product._id);
    if (!existing) {
      const updated = [...wishlistItems, product];
      setWishlistItems(updated);
      localStorage.setItem('wishlist', JSON.stringify(updated));
      return true;
    }
    return false;
  };

  const removeFromWishlist = (productId) => {
    const updated = wishlistItems.filter(item => item._id !== productId);
    setWishlistItems(updated);
    localStorage.setItem('wishlist', JSON.stringify(updated));
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some(item => item._id === productId);
  };

  return {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    wishlistCount: wishlistItems.length
  };
};

export default Wishlist;