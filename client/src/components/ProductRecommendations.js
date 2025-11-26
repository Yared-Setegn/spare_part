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
  Chip,
} from '@mui/material';
import { AutoAwesome, ShoppingCart, TrendingUp } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const ProductRecommendations = ({ products, onAddToCart, currency, exchangeRate, currentProduct }) => {
  const navigate = useNavigate();
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    if (!products || products.length === 0) return;

    // AI-like recommendation logic
    const getRecommendations = () => {
      // Get recently viewed products
      const recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
      const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
      
      // Score products based on multiple factors
      const scoredProducts = products.map(product => {
        let score = 0;
        
        // Boost if in same category as recently viewed
        if (recentlyViewed.some(rv => rv.category === product.category)) {
          score += 3;
        }
        
        // Boost if favorited
        if (favorites.includes(product._id)) {
          score += 5;
        }
        
        // Boost popular products (simulated)
        if (product.views && product.views > 100) {
          score += 2;
        }
        
        // Boost new products
        const daysSinceCreated = (Date.now() - new Date(product.createdAt || 0)) / (1000 * 60 * 60 * 24);
        if (daysSinceCreated < 7) {
          score += 2;
        }
        
        // Random factor for variety
        score += Math.random() * 2;
        
        return { ...product, score };
      });

      // Sort by score and take top 4
      const top = scoredProducts
        .sort((a, b) => b.score - a.score)
        .filter(p => currentProduct ? p._id !== currentProduct._id : true)
        .slice(0, 4);
      
      return top;
    };

    setRecommendations(getRecommendations());
  }, [products, currentProduct]);

  const convertPrice = (price) => {
    if (currency === 'USD') return (price * exchangeRate).toFixed(2);
    return price.toFixed(2);
  };

  if (recommendations.length === 0) return null;

  return (
    <Paper
      sx={{
        p: 4,
        mb: 6,
        borderRadius: 4,
        background: 'linear-gradient(135deg, rgba(240, 147, 251, 0.1) 0%, rgba(102, 126, 234, 0.1) 100%)',
        border: '2px solid',
        borderImage: 'linear-gradient(135deg, #f093fb 0%, #667eea 100%) 1',
        boxShadow: '0 12px 40px rgba(240, 147, 251, 0.2)',
      }}
    >
      <Box display="flex" alignItems="center" gap={1} mb={3}>
        <AutoAwesome sx={{ color: '#f093fb', fontSize: 32 }} />
        <Typography variant="h5" sx={{ fontWeight: 900 }}>
          AI Recommended For You
        </Typography>
        <Chip
          label="Powered by AI"
          size="small"
          sx={{
            background: 'linear-gradient(135deg, #f093fb 0%, #667eea 100%)',
            color: 'white',
            fontWeight: 600,
            ml: 1,
          }}
        />
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Based on your browsing history and preferences
      </Typography>
      <Grid container spacing={3}>
        {recommendations.map((product, index) => (
          <Grid item xs={12} sm={6} md={3} key={product._id}>
            <Card
              sx={{
                borderRadius: 3,
                position: 'relative',
                overflow: 'visible',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-12px)',
                  boxShadow: '0 16px 50px rgba(240, 147, 251, 0.4)',
                },
              }}
            >
              {index === 0 && (
                <Chip
                  icon={<TrendingUp />}
                  label="Top Pick"
                  size="small"
                  sx={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    zIndex: 1,
                    background: 'linear-gradient(135deg, #f093fb 0%, #667eea 100%)',
                    color: 'white',
                    fontWeight: 700,
                  }}
                />
              )}
              <CardMedia
                component="img"
                height="200"
                image={product.imageUrl || 'https://via.placeholder.com/200'}
                alt={product.name}
                sx={{ cursor: 'pointer' }}
                onClick={() => navigate(`/order`, { state: { product } })}
              />
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1rem', mb: 1 }}>
                  {product.name}
                </Typography>
                <Chip
                  label={product.category}
                  size="small"
                  sx={{
                    mb: 1,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    fontWeight: 600,
                  }}
                />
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
                    background: 'linear-gradient(135deg, #f093fb 0%, #667eea 100%)',
                    fontWeight: 600,
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 25px rgba(240, 147, 251, 0.4)',
                    },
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

export default ProductRecommendations;
