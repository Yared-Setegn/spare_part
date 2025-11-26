import React, { useEffect, useState } from 'react';
import { Box, Typography, Card, CardContent, CardMedia, Button } from '@mui/material';
import ProductImage from './ProductImage';

const FeaturedCarousel = ({ products = [], onOrder = () => {} }) => {
  const items = products.slice(0, 5);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % Math.max(items.length, 1));
    }, 3500);
    return () => clearInterval(id);
  }, [items.length]);

  if (!items.length) return null;

  const current = items[index];

  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h5" sx={{ fontWeight: 800, mb: 2 }}>
        ✨ Featured Picks
      </Typography>
      <Card sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2 }}>
        <Box sx={{ width: { xs: '40%', md: '30%' }, flexShrink: 0 }}>
          <ProductImage imageUrl={current.imageUrl} productName={current.name} category={current.category} height={200} />
        </Box>
        <CardContent sx={{ flex: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 900 }}>{current.name}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{current.category}</Typography>
          <Typography variant="h5" sx={{ fontWeight: 800, color: '#667eea' }}>{current.price ? `Br ${Number(current.price).toFixed(2)}` : ''}</Typography>
          <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
            <Button variant="contained" onClick={() => onOrder(current)} sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>Order Now</Button>
            <Button variant="outlined" onClick={() => setIndex((i) => (i + 1) % items.length)}>Next</Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default FeaturedCarousel;
