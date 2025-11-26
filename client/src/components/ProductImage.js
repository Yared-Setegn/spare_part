/**
 * Enhanced Product Image Component
 * Beautiful product image display with amazing effects
 */

import React, { useState } from 'react';
import { Box, CardMedia, Chip, Typography } from '@mui/material';
import { Zoom } from '@mui/material';

const ProductImage = ({ 
  imageUrl, 
  productName, 
  category, 
  height = 320, // Fixed height for consistency
  width = '100%',
  onClick,
  viewMode = 'grid'
}) => {
  // Normalize image URL: if backend returned an absolute URL (e.g. http://localhost:5000/uploads/...) convert
  // it to a relative path so the dev server proxy (or same-origin setups) will route the request and avoid
  // cross-origin / 304 Not Modified blocking issues.
  let displayUrl = imageUrl;
  if (typeof imageUrl === 'string') {
    try {
      const parsed = new URL(imageUrl);
      // If it's coming from the local API host, use the pathname only
      if (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1') {
        displayUrl = parsed.pathname + (parsed.search || '');
      }
    } catch (err) {
      // not an absolute URL — leave as-is
    }
  }
  // Ensure consistent sizing - FIXED SIZES
  const imageHeight = viewMode === 'list' ? 200 : 320; // Fixed: 320px for grid, 200px for list
  const imageWidth = viewMode === 'list' ? 300 : '100%'; // Fixed: 300px for list, 100% for grid
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  if (!imageUrl || imageError) {
    return (
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          height: imageHeight,
          width: imageWidth,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
          borderRadius: viewMode === 'list' ? 2 : '16px 16px 0 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: onClick ? 'pointer' : 'default',
        }}
        onClick={onClick}
      >
        <Typography
          variant="h6"
          sx={{
            color: 'white',
            fontWeight: 700,
            textAlign: 'center',
            opacity: 0.7,
          }}
        >
          No Image
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        height: height,
        width: width,
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        borderRadius: viewMode === 'list' ? 2 : '16px 16px 0 0',
        cursor: onClick ? 'pointer' : 'default',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(to bottom, transparent 0%, rgba(102, 126, 234, 0.15) 100%)',
          zIndex: 1,
          pointerEvents: 'none',
          transition: 'opacity 0.3s ease',
        },
        '&:hover::before': {
          opacity: 0.8,
        },
      }}
      onClick={onClick}
    >
      <Zoom in={imageLoaded} timeout={500}>
        <CardMedia
          component="img"
          image={displayUrl}
          alt={productName}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.5s ease',
            opacity: imageLoaded ? 1 : 0,
            '&:hover': {
              transform: 'scale(1.2)',
            },
          }}
        />
      </Zoom>

      {/* Loading Skeleton */}
      {!imageLoaded && !imageError && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 1.5s infinite',
            '@keyframes shimmer': {
              '0%': {
                backgroundPosition: '-200% 0',
              },
              '100%': {
                backgroundPosition: '200% 0',
              },
            },
          }}
        />
      )}

      {/* Category Badge */}
      {category && (
        <Box
          sx={{
            position: 'absolute',
            top: 12,
            left: 12,
            zIndex: 2,
          }}
        >
          <Chip
            label={category}
            size="small"
            sx={{
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
              color: '#667eea',
              fontWeight: 700,
              fontSize: '0.75rem',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              border: '1px solid rgba(102, 126, 234, 0.2)',
              '&:hover': {
                background: 'rgba(102, 126, 234, 0.1)',
                transform: 'scale(1.05)',
              },
              transition: 'all 0.3s ease',
            }}
          />
        </Box>
      )}

      {/* Hover Overlay with Quick View */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(to top, rgba(102, 126, 234, 0.85) 0%, rgba(118, 75, 162, 0.6) 50%, transparent 100%)',
          opacity: 0,
          transition: 'opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 1,
          '&:hover': {
            opacity: 1,
          },
        }}
      >
        <Typography
          variant="h6"
          sx={{
            color: 'white',
            fontWeight: 800,
            textShadow: '0 2px 12px rgba(0,0,0,0.4)',
            fontSize: { xs: '1rem', md: '1.25rem' },
            textAlign: 'center',
            px: 2,
          }}
        >
          👁️ Quick View
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: 'rgba(255,255,255,0.9)',
            fontWeight: 600,
            textShadow: '0 2px 8px rgba(0,0,0,0.3)',
            fontSize: '0.85rem',
          }}
        >
          Click to see details
        </Typography>
      </Box>

      {/* Shine Effect on Hover */}
      <Box
        className="shine-effect"
        sx={{
          position: 'absolute',
          top: 0,
          left: '-100%',
          width: '100%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
          transition: 'left 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />
    </Box>
  );
};

export default ProductImage;

