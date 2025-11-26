import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
  Chip,
  IconButton,
  Tooltip,
  Rating,
  Badge,
} from '@mui/material';
import {
  ShoppingCart,
  Favorite,
  FavoriteBorder,
  Visibility,
  Share,
  LocalOffer,
  TrendingUp,
} from '@mui/icons-material';

const Product3DCard = ({
  product,
  onAddToCart,
  onOrder,
  onQuickView,
  onToggleFavorite,
  onShare,
  isFavorite,
  currency,
  convertPrice,
  darkMode,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const isNew = product.createdAt && 
    (Date.now() - new Date(product.createdAt)) / (1000 * 60 * 60 * 24) < 7;

  return (
    <Box
      sx={{
        perspective: '1000px',
        height: 520,
        position: 'relative',
      }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* Front Side */}
        <Card
          sx={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            backfaceVisibility: 'hidden',
            borderRadius: 4,
            overflow: 'hidden',
            background: darkMode 
              ? 'linear-gradient(135deg, rgba(26, 31, 58, 0.95) 0%, rgba(15, 20, 45, 0.95) 100%)'
              : 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 20px 60px rgba(102, 126, 234, 0.3)',
            border: darkMode 
              ? '2px solid rgba(102, 126, 234, 0.3)' 
              : '2px solid rgba(226, 232, 240, 0.5)',
            '&:hover': {
              boxShadow: '0 30px 80px rgba(102, 126, 234, 0.5)',
            },
          }}
        >
          {/* Badges */}
          <Box sx={{ position: 'absolute', top: 16, left: 16, zIndex: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
            {isNew && (
              <Chip
                icon={<TrendingUp />}
                label="NEW"
                size="small"
                sx={{
                  background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                  color: 'white',
                  fontWeight: 800,
                  fontSize: '0.75rem',
                  boxShadow: '0 4px 15px rgba(240, 147, 251, 0.5)',
                  animation: 'pulse 2s infinite',
                  '@keyframes pulse': {
                    '0%, 100%': { transform: 'scale(1)' },
                    '50%': { transform: 'scale(1.05)' },
                  },
                }}
              />
            )}
            {product.discount && (
              <Chip
                icon={<LocalOffer />}
                label={`-${product.discount}%`}
                size="small"
                sx={{
                  background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
                  color: 'white',
                  fontWeight: 800,
                  fontSize: '0.75rem',
                  boxShadow: '0 4px 15px rgba(17, 153, 142, 0.5)',
                }}
              />
            )}
          </Box>

          {/* Action Buttons */}
          <Box sx={{ position: 'absolute', top: 16, right: 16, zIndex: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Tooltip title={isFavorite ? 'Remove from favorites' : 'Add to favorites'} placement="left">
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(product._id);
                }}
                sx={{
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                  '&:hover': {
                    background: 'rgba(229, 62, 62, 0.1)',
                    transform: 'scale(1.2) rotate(10deg)',
                    boxShadow: '0 6px 20px rgba(229, 62, 62, 0.3)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                {isFavorite ? (
                  <Favorite sx={{ color: '#e53e3e', fontSize: 24 }} />
                ) : (
                  <FavoriteBorder sx={{ fontSize: 24 }} />
                )}
              </IconButton>
            </Tooltip>
            <Tooltip title="Quick View" placement="left">
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickView(product);
                }}
                sx={{
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                  '&:hover': {
                    background: 'rgba(102, 126, 234, 0.1)',
                    transform: 'scale(1.2)',
                    boxShadow: '0 6px 20px rgba(102, 126, 234, 0.3)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                <Visibility sx={{ fontSize: 24 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Share" placement="left">
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  onShare(product);
                }}
                sx={{
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                  '&:hover': {
                    background: 'rgba(102, 126, 234, 0.1)',
                    transform: 'scale(1.2)',
                    boxShadow: '0 6px 20px rgba(102, 126, 234, 0.3)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                <Share sx={{ fontSize: 24 }} />
              </IconButton>
            </Tooltip>
          </Box>

          <CardMedia
            component="img"
            height="280"
            image={product.imageUrl || 'https://via.placeholder.com/280'}
            alt={product.name}
            sx={{
              objectFit: 'cover',
              cursor: 'pointer',
              transition: 'transform 0.5s ease',
              '&:hover': {
                transform: 'scale(1.1)',
              },
            }}
            onClick={() => onQuickView(product)}
          />

          <CardContent sx={{ p: 3 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                fontSize: '1.3rem',
                mb: 1,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {product.name}
            </Typography>

            <Chip
              label={product.category}
              size="small"
              sx={{
                mb: 2,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                fontWeight: 700,
                fontSize: '0.85rem',
              }}
            />

            <Box display="flex" alignItems="center" gap={1} mb={2}>
              <Rating
                value={product.rating || 4.5}
                readOnly
                size="small"
                precision={0.1}
                sx={{
                  '& .MuiRating-iconFilled': {
                    color: '#ffc107',
                  },
                }}
              />
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                ({product.reviewCount || 24})
              </Typography>
            </Box>

            <Typography
              variant="h4"
              sx={{
                fontWeight: 900,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 2,
              }}
            >
              {currency === 'ETB' ? 'Br ' : '$'}
              {convertPrice(product.price)}
            </Typography>

            <Button
              variant="contained"
              fullWidth
              startIcon={<ShoppingCart />}
              onClick={() => onAddToCart(product)}
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                fontWeight: 700,
                py: 1.5,
                fontSize: '1rem',
                borderRadius: 3,
                textTransform: 'none',
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
                '&:hover': {
                  transform: 'translateY(-3px)',
                  boxShadow: '0 12px 35px rgba(102, 126, 234, 0.6)',
                  background: 'linear-gradient(135deg, #764ba2 0%, #f093fb 100%)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              Add to Cart
            </Button>
          </CardContent>
        </Card>

        {/* Back Side */}
        <Card
          sx={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            borderRadius: 4,
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
            boxShadow: '0 20px 60px rgba(102, 126, 234, 0.5)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            p: 4,
            color: 'white',
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: 900, mb: 3, textAlign: 'center' }}>
            {product.name}
          </Typography>
          <Typography variant="body1" sx={{ mb: 4, textAlign: 'center', opacity: 0.9, lineHeight: 1.8 }}>
            {product.description || 'Premium quality automotive spare part. Precision-engineered for optimal performance and durability.'}
          </Typography>
          <Box display="flex" gap={2} width="100%">
            <Button
              variant="contained"
              fullWidth
              onClick={() => onOrder(product)}
              sx={{
                background: 'white',
                color: '#667eea',
                fontWeight: 800,
                py: 2,
                fontSize: '1.1rem',
                borderRadius: 3,
                textTransform: 'none',
                '&:hover': {
                  background: 'rgba(255, 255, 255, 0.9)',
                  transform: 'translateY(-3px)',
                  boxShadow: '0 12px 35px rgba(255, 255, 255, 0.3)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              Order Now
            </Button>
          </Box>
        </Card>
      </Box>
    </Box>
  );
};

export default Product3DCard;
