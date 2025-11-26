import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Paper,
} from '@mui/material';
import {
  Inventory,
  People,
  Star,
  LocalShipping,
  TrendingUp,
  ThumbUp,
} from '@mui/icons-material';



const StatCard = ({ icon: Icon, value, label, suffix = '', prefix = '', color, delay = 0 }) => {
  return (
    <Paper
      sx={{
        p: 2.5,
        borderRadius: 3,
        background: `linear-gradient(135deg, ${color}15 0%, ${color}25 100%)`,
        border: `2px solid ${color}40`,
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        animation: `fadeInUp 0.8s ease-out ${delay}s both`,
        '@keyframes fadeInUp': {
          '0%': {
            opacity: 0,
            transform: 'translateY(40px)',
          },
          '100%': {
            opacity: 1,
            transform: 'translateY(0)',
          },
        },
        '&:hover': {
          transform: 'translateY(-8px) scale(1.02)',
          boxShadow: `0 15px 40px ${color}50`,
          border: `2px solid ${color}`,
        },
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: '-100%',
          width: '100%',
          height: '100%',
          background: `linear-gradient(90deg, transparent, ${color}30, transparent)`,
          transition: 'left 0.5s',
        },
        '&:hover::before': {
          left: '100%',
        },
      }}
    >
      <Box
        sx={{
          width: 60,
          height: 60,
          borderRadius: '50%',
          background: `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 12px',
          boxShadow: `0 6px 20px ${color}60`,
          animation: 'float 3s ease-in-out infinite',
          '@keyframes float': {
            '0%, 100%': {
              transform: 'translateY(0)',
            },
            '50%': {
              transform: 'translateY(-8px)',
            },
          },
        }}
      >
        <Icon sx={{ fontSize: 32, color: 'white' }} />
      </Box>

      <Typography
        variant="h3"
        sx={{
          fontWeight: 900,
          fontSize: { xs: '1.8rem', md: '2.2rem' },
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          mb: 0.5,
        }}
      >
        {prefix}{value}{suffix}
      </Typography>

      <Typography
        variant="body1"
        sx={{
          fontWeight: 600,
          color: 'text.secondary',
          fontSize: { xs: '0.85rem', md: '0.95rem' },
        }}
      >
        {label}
      </Typography>
    </Paper>
  );
};

const AnimatedStatsSection = () => {
  const stats = [
    {
      icon: Inventory,
      value: 500,
      label: 'Products Available',
      suffix: '+',
      color: '#667eea',
      delay: 0,
    },
    {
      icon: People,
      value: 5000,
      label: 'Happy Customers',
      suffix: '+',
      color: '#f093fb',
      delay: 0.1,
    },
    {
      icon: Star,
      value: 98,
      label: 'Satisfaction Rate',
      suffix: '%',
      color: '#ffc107',
      delay: 0.2,
    },
    {
      icon: LocalShipping,
      value: 10000,
      label: 'Orders Delivered',
      suffix: '+',
      color: '#4facfe',
      delay: 0.3,
    },
    {
      icon: TrendingUp,
      value: 15,
      label: 'Years Experience',
      suffix: '+',
      color: '#11998e',
      delay: 0.4,
    },
    {
      icon: ThumbUp,
      value: 99,
      label: 'Quality Guarantee',
      suffix: '%',
      color: '#e53e3e',
      delay: 0.5,
    },
  ];

  return (
    <Box
      sx={{
        py: 6,
        background: 'linear-gradient(180deg, rgba(102, 126, 234, 0.05) 0%, rgba(240, 147, 251, 0.05) 100%)',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: 'linear-gradient(90deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: 'linear-gradient(90deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
        },
      }}
    >
      <Container maxWidth="xl">
        <Box textAlign="center" mb={4}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 900,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 1,
              fontSize: { xs: '2rem', md: '2.5rem' },
              animation: 'fadeIn 1s ease-out',
              '@keyframes fadeIn': {
                '0%': { opacity: 0, transform: 'translateY(-20px)' },
                '100%': { opacity: 1, transform: 'translateY(0)' },
              },
            }}
          >
            📊 Our Achievements
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              fontSize: { xs: '0.95rem', md: '1.1rem' },
              maxWidth: 600,
              mx: 'auto',
              animation: 'fadeIn 1s ease-out 0.2s both',
            }}
          >
            Trusted by thousands of customers across Ethiopia
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {stats.map((stat, index) => (
            <Grid item xs={6} sm={4} md={2} key={index}>
              <StatCard {...stat} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default AnimatedStatsSection;
