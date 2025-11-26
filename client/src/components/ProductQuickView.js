/**
 * Product Quick View Modal
 * Shows product details in a modal without leaving the page
 */

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Box,
  Typography,
  Button,
  Chip,
  Divider,
  Grid,
} from '@mui/material';
import {
  Close,
  ShoppingCart,
  Favorite,
  FavoriteBorder,
  Share,
  Star,
} from '@mui/icons-material';
import { CardMedia, Rating } from '@mui/material';
import ProductRating from './ProductRating';

const ProductQuickView = ({ open, onClose, product, onAddToCart, currency = 'ETB', exchangeRate = 0.018 }) => {
  const [isFavorite, setIsFavorite] = React.useState(false);

  if (!product) return null;

  const convertPrice = (price) => {
    if (currency === 'USD') return (price * exchangeRate).toFixed(2);
    return price.toFixed(2);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4,
          background: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(20px)',
        },
      }}
    >
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
        <Typography variant="h5" sx={{ fontWeight: 800 }}>
          {product.name}
        </Typography>
        <Box>
          <IconButton
            onClick={() => setIsFavorite(!isFavorite)}
            sx={{
              color: isFavorite ? '#e53e3e' : 'inherit',
              mr: 1,
            }}
          >
            {isFavorite ? <Favorite /> : <FavoriteBorder />}
          </IconButton>
          <IconButton onClick={onClose}>
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            {product.imageUrl && (
              <CardMedia
                component="img"
                image={product.imageUrl}
                alt={product.name}
                sx={{
                  width: '100%',
                  height: 400,
                  borderRadius: 3,
                  objectFit: 'cover',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                }}
              />
            )}
          </Grid>
          <Grid item xs={12} md={6}>
            <Box>
              <Chip
                label={product.category}
                sx={{
                  mb: 2,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  fontWeight: 600,
                }}
              />
              {/* Rating Display */}
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <Rating
                  value={product.rating || 4.5}
                  readOnly
                  precision={0.1}
                  sx={{
                    '& .MuiRating-iconFilled': {
                      color: '#ffc107',
                    },
                  }}
                />
                <Typography variant="body2" color="text.secondary">
                  ({product.reviewCount || 24} reviews)
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 800, color: '#667eea', mb: 2 }}>
                {currency === 'ETB' ? 'Br ' : '$'}
                {convertPrice(product.price)}
              </Typography>
              {product.description && (
                <>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.8 }}>
                    {product.description}
                  </Typography>
                  <Divider sx={{ my: 2 }} />
                </>
              )}
              <Box display="flex" gap={2} flexWrap="wrap">
                <Button
                  variant="contained"
                  startIcon={<ShoppingCart />}
                  onClick={() => {
                    onAddToCart(product);
                    onClose();
                  }}
                  fullWidth
                  sx={{
                    py: 1.5,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    fontWeight: 700,
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  Add to Cart
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<Share />}
                  sx={{
                    borderColor: '#667eea',
                    color: '#667eea',
                    borderWidth: 2,
                    '&:hover': {
                      borderWidth: 2,
                      background: 'rgba(102, 126, 234, 0.1)',
                    },
                  }}
                >
                  Share
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
        <Divider sx={{ my: 3 }} />
        {/* Product Ratings Section */}
        {product._id && (
          <ProductRating productId={product._id} productName={product.name} />
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ProductQuickView;


