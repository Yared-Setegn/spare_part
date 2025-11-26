import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Button,
  Grid,
  Paper,
} from '@mui/material';
import { History, ShoppingCart } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const RecentlyViewed = ({ onAddToCart, currency, exchangeRate }) => {
  const navigate = useNavigate();
  const [recentProducts, setRecentProducts] = useState([]);

  useEffect(() => {
    const recent = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
    setRecentProducts(recent.slice(0, 4)); // Show last 4 viewed
  }, []);

  const convertPrice = (price) => {
    if (currency === 'USD') return (price * exchangeRate).toFixed(2);
    return price.toFixed(2);
  };

  if (recentProducts.length === 0) return null;

  return (
    <Paper
      sx={{
        p: 4,
        mb: 6,
        borderRadius: 4,
        background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
        border: '1px solid rgba(102, 126, 234, 0.2)',
      }}
    >
      <Box display="flex" alignItems="center" gap={1} mb={3}>
        <History sx={{ color: '#667eea', fontSize: 28 }} />
        <Typography variant="h5" sx={{ fontWeight: 800 }}>
          Recently Viewed
        </Typography>
      </Box>
      <Grid container spacing={3}>
        {recentProducts.map((product) => (
          <Grid item xs={12} sm={6} md={3} key={product._id}>
            <Card
              sx={{
                borderRadius: 3,
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 12px 40px rgba(102, 126, 234, 0.3)',
                },
              }}
            >
              <CardMedia
                component="img"
                height="180"
                image={product.imageUrl || 'https://via.placeholder.com/180'}
                alt={product.name}
                sx={{ cursor: 'pointer' }}
                onClick={() => navigate(`/order`, { state: { product } })}
              />
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1rem', mb: 1 }}>
                  {product.name}
                </Typography>
                <Typography variant="h6" sx={{ color: '#667eea', fontWeight: 800, mb: 2 }}>
                  {currency === 'ETB' ? 'Br ' : '$'}
                  {convertPrice(product.price)}
                </Typography>
                <Button
                  fullWidth
                  variant="contained"
                  size="small"
                  startIcon={<ShoppingCart />}
                  onClick={() => onAddToCart(product)}
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    fontWeight: 600,
                  }}
                >
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Paper>
  );
};

export default RecentlyViewed;
