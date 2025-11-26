/**
 * Hero Section Component
 * Beautiful hero section with search and featured content
 */

import React from 'react';
import {
  Box,
  Typography,
  Paper,
  TextField,
  InputAdornment,
  IconButton,
  Button,
  Container,
  Grid,
  Chip,
  Fade,
} from '@mui/material';
import {
  Search,
  TrendingUp,
  LocalShipping,
  Security,
  Star,
  Clear,
} from '@mui/icons-material';
import { useTheme } from '../contexts/ThemeContext';

const HeroSection = ({ searchTerm, onSearchChange, onCategoryClick, categories = [] }) => {
  const { darkMode } = useTheme();

  const features = [
    { icon: <LocalShipping />, text: 'Free Shipping', color: '#667eea' },
    { icon: <Security />, text: 'Secure Payment', color: '#764ba2' },
    { icon: <Star />, text: 'Premium Quality', color: '#f093fb' },
  ];

  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: { xs: '500px', md: '600px' },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: darkMode
          ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)'
          : 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
        borderRadius: { xs: 0, md: 4 },
        mb: 6,
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 30% 50%, rgba(102, 126, 234, 0.1) 0%, transparent 50%)',
          pointerEvents: 'none',
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Fade in={true} timeout={800}>
              <Box>
                <Typography
                  variant="h1"
                  sx={{
                    fontWeight: 900,
                    fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    mb: 2,
                    lineHeight: 1.2,
                    letterSpacing: '-2px',
                  }}
                >
                  🧩 Asfaw Spare Parts
                </Typography>
                <Typography
                  variant="h5"
                  sx={{
                    color: 'text.secondary',
                    fontSize: { xs: '1rem', md: '1.3rem' },
                    mb: 4,
                    fontWeight: 400,
                    lineHeight: 1.6,
                  }}
                >
                  Premium Quality Automotive Components • Trusted by Thousands Worldwide
                </Typography>

                {/* Features */}
                <Box display="flex" gap={2} flexWrap="wrap" mb={4}>
                  {features.map((feature, index) => (
                    <Chip
                      key={index}
                      icon={feature.icon}
                      label={feature.text}
                      sx={{
                        background: `${feature.color}15`,
                        color: feature.color,
                        border: `1px solid ${feature.color}30`,
                        fontWeight: 600,
                        fontSize: '0.9rem',
                        py: 2.5,
                        '& .MuiChip-icon': {
                          color: feature.color,
                        },
                      }}
                    />
                  ))}
                </Box>
              </Box>
            </Fade>
          </Grid>

          <Grid item xs={12} md={6}>
            <Fade in={true} timeout={1000}>
              <Paper
                sx={{
                  p: 4,
                  borderRadius: 4,
                  background: darkMode
                    ? 'rgba(26, 31, 58, 0.95)'
                    : 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(20px)',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                  border: darkMode
                    ? '1px solid rgba(102, 126, 234, 0.3)'
                    : '1px solid rgba(226, 232, 240, 0.5)',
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
                  🔍 Search Products
                </Typography>
                <TextField
                  fullWidth
                  placeholder="Search by name, category, or part number..."
                  value={searchTerm}
                  onChange={(e) => onSearchChange(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search sx={{ color: '#667eea' }} />
                      </InputAdornment>
                    ),
                    endAdornment: searchTerm && (
                      <InputAdornment position="end">
                        <IconButton
                          size="small"
                          onClick={() => onSearchChange('')}
                          sx={{ color: '#667eea' }}
                        >
                          <Clear />
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    mb: 3,
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                      fontSize: '1.1rem',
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

                {/* Popular Categories */}
                {categories.length > 0 && (
                  <Box>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 600,
                        mb: 2,
                        color: 'text.secondary',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                      }}
                    >
                      <TrendingUp sx={{ fontSize: 18, color: '#667eea' }} />
                      Popular Categories
                    </Typography>
                    <Box display="flex" gap={1} flexWrap="wrap">
                      {categories.slice(0, 6).map((category, index) => (
                        <Chip
                          key={index}
                          label={category}
                          onClick={() => onCategoryClick(category)}
                          sx={{
                            background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
                            color: '#667eea',
                            border: '1px solid rgba(102, 126, 234, 0.3)',
                            fontWeight: 600,
                            cursor: 'pointer',
                            '&:hover': {
                              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                              color: 'white',
                              transform: 'translateY(-2px)',
                              boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
                            },
                            transition: 'all 0.3s ease',
                          }}
                        />
                      ))}
                    </Box>
                  </Box>
                )}
              </Paper>
            </Fade>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default HeroSection;


