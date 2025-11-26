/**
 * Footer Component with Social Media Links
 * Beautiful footer with About Us, Contact, and Social Media - ENHANCED VERSION
 */

import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton,
  Link,
  Divider,
  Paper,
} from '@mui/material';
import {
  Telegram,
  Facebook,
  Instagram,
  Email,
  Phone,
  LocationOn,
  WhatsApp,
} from '@mui/icons-material';
import { useTheme } from '../contexts/ThemeContext';

const Footer = () => {
  const { darkMode } = useTheme();

  const socialLinks = [
    {
      name: 'Telegram',
      icon: <Telegram />,
      url: 'https://t.me/asfawspareparts',
      color: '#0088cc',
    },
    {
      name: 'Facebook',
      icon: <Facebook />,
      url: 'https://facebook.com/asfawspareparts',
      color: '#1877f2',
    },
    {
      name: 'Instagram',
      icon: <Instagram />,
      url: 'https://instagram.com/asfawspareparts',
      color: '#e4405f',
    },
    {
      name: 'WhatsApp',
      icon: <WhatsApp />,
      url: 'https://wa.me/251918000000',
      color: '#25d366',
    },
  ];

  return (
    <Box
      component="footer"
      sx={{
        mt: 10,
        pt: 8,
        pb: 6,
        background: darkMode
          ? 'linear-gradient(180deg, rgba(26, 31, 58, 0.98) 0%, rgba(10, 14, 39, 1) 100%)'
          : 'linear-gradient(180deg, rgba(255, 255, 255, 0.98) 0%, rgba(248, 250, 252, 1) 100%)',
        backdropFilter: 'blur(20px)',
        borderTop: darkMode
          ? '2px solid rgba(102, 126, 234, 0.4)'
          : '2px solid rgba(226, 232, 240, 0.6)',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={6}>
          {/* About Us Section with Logo */}
          <Grid item xs={12} md={4}>
            <Box sx={{ mb: 3 }}>
              <Box
                sx={{
                  display: 'inline-block',
                  p: 3,
                  borderRadius: 4,
                  background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 50%, rgba(240, 147, 251, 0.1) 100%)',
                  border: '3px solid',
                  borderImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%) 1',
                  mb: 3,
                  boxShadow: '0 8px 25px rgba(102, 126, 234, 0.2)',
                  animation: 'glow 3s ease-in-out infinite',
                  '@keyframes glow': {
                    '0%, 100%': {
                      boxShadow: '0 8px 25px rgba(102, 126, 234, 0.2)',
                    },
                    '50%': {
                      boxShadow: '0 8px 25px rgba(240, 147, 251, 0.4)',
                    },
                  },
                }}
              >
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 900,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    fontSize: { xs: '1.8rem', md: '2.2rem' },
                    textAlign: 'center',
                  }}
                >
                  🚗 Asfaw Spare Parts
                </Typography>
              </Box>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  mb: 2,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontSize: { xs: '1.2rem', md: '1.4rem' },
                }}
              >
                🧩 About Us
              </Typography>
            </Box>
            <Typography
              variant="body1"
              sx={{
                color: 'text.secondary',
                lineHeight: 2,
                mb: 4,
                fontSize: { xs: '0.95rem', md: '1.05rem' },
              }}
            >
              We deliver premium-quality automotive components to keep your vehicles running smoothly.
              Our parts are precision-engineered and trusted by thousands of customers worldwide.
            </Typography>
            
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                mb: 2,
                background: 'linear-gradient(135deg, #f093fb 0%, #4facfe 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontSize: { xs: '1.1rem', md: '1.3rem' },
              }}
            >
              🌐 Follow Us
            </Typography>
            <Box display="flex" gap={2} flexWrap="wrap">
              {socialLinks.map((social) => (
                <IconButton
                  key={social.name}
                  component="a"
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    background: `linear-gradient(135deg, ${social.color}20 0%, ${social.color}30 100%)`,
                    color: social.color,
                    border: `3px solid ${social.color}40`,
                    width: { xs: 60, md: 70 },
                    height: { xs: 60, md: 70 },
                    fontSize: { xs: '1.8rem', md: '2.2rem' },
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      width: 0,
                      height: 0,
                      borderRadius: '50%',
                      background: `${social.color}30`,
                      transform: 'translate(-50%, -50%)',
                      transition: 'width 0.6s, height 0.6s',
                    },
                    '&:hover::before': {
                      width: '200%',
                      height: '200%',
                    },
                    '&:hover': {
                      background: `linear-gradient(135deg, ${social.color}40 0%, ${social.color}60 100%)`,
                      transform: 'translateY(-10px) scale(1.2) rotate(15deg)',
                      boxShadow: `0 15px 40px ${social.color}70`,
                      border: `3px solid ${social.color}`,
                    },
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                  aria-label={social.name}
                >
                  {social.icon}
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Contact Information - SPECTACULAR! */}
          <Grid item xs={12} md={4}>
            <Box
              sx={{
                position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: -10,
                  left: 0,
                  width: 80,
                  height: 4,
                  borderRadius: 2,
                  background: 'linear-gradient(90deg, #f093fb 0%, #4facfe 100%)',
                  animation: 'slideRight 2s ease-in-out infinite',
                  '@keyframes slideRight': {
                    '0%, 100%': { width: 80 },
                    '50%': { width: 120 },
                  },
                },
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 900,
                  mb: 4,
                  background: 'linear-gradient(135deg, #f093fb 0%, #4facfe 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontSize: { xs: '1.5rem', md: '1.8rem' },
                  position: 'relative',
                  display: 'inline-block',
                  '&::after': {
                    content: '"✨"',
                    position: 'absolute',
                    right: -30,
                    top: -5,
                    animation: 'sparkle 2s ease-in-out infinite',
                    '@keyframes sparkle': {
                      '0%, 100%': { opacity: 1, transform: 'scale(1)' },
                      '50%': { opacity: 0.5, transform: 'scale(1.2)' },
                    },
                  },
                }}
              >
                📞 Contact Us
              </Typography>
            </Box>
            <Box display="flex" flexDirection="column" gap={2.5}>
              <Box 
                component="a"
                href="tel:+251918000000"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2.5,
                  p: 2.5,
                  borderRadius: 4,
                  background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.08) 0%, rgba(118, 75, 162, 0.08) 100%)',
                  border: '2px solid rgba(102, 126, 234, 0.2)',
                  textDecoration: 'none',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: '-100%',
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.2), transparent)',
                    transition: 'left 0.6s',
                  },
                  '&:hover': {
                    transform: 'translateX(12px) scale(1.02)',
                    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.15) 0%, rgba(118, 75, 162, 0.15) 100%)',
                    boxShadow: '0 12px 30px rgba(102, 126, 234, 0.4)',
                    border: '2px solid rgba(102, 126, 234, 0.5)',
                  },
                  '&:hover::before': {
                    left: '100%',
                  },
                }}
              >
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minWidth: 65,
                    minHeight: 65,
                    boxShadow: '0 8px 20px rgba(102, 126, 234, 0.4)',
                    animation: 'float 3s ease-in-out infinite',
                    '@keyframes float': {
                      '0%, 100%': { transform: 'translateY(0)' },
                      '50%': { transform: 'translateY(-8px)' },
                    },
                  }}
                >
                  <Phone sx={{ color: 'white', fontSize: { xs: 30, md: 34 } }} />
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.85rem', mb: 0.5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>
                    Call Us Now
                  </Typography>
                  <Typography
                    sx={{
                      color: 'text.primary',
                      fontWeight: 800,
                      fontSize: { xs: '1.05rem', md: '1.15rem' },
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    +251 91 800 0000
                  </Typography>
                </Box>
              </Box>

              <Box 
                component="a"
                href="mailto:info@asfawspareparts.com"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2.5,
                  p: 2.5,
                  borderRadius: 4,
                  background: 'linear-gradient(135deg, rgba(240, 147, 251, 0.08) 0%, rgba(79, 172, 254, 0.08) 100%)',
                  border: '2px solid rgba(240, 147, 251, 0.2)',
                  textDecoration: 'none',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: '-100%',
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(90deg, transparent, rgba(240, 147, 251, 0.2), transparent)',
                    transition: 'left 0.6s',
                  },
                  '&:hover': {
                    transform: 'translateX(12px) scale(1.02)',
                    background: 'linear-gradient(135deg, rgba(240, 147, 251, 0.15) 0%, rgba(79, 172, 254, 0.15) 100%)',
                    boxShadow: '0 12px 30px rgba(240, 147, 251, 0.4)',
                    border: '2px solid rgba(240, 147, 251, 0.5)',
                  },
                  '&:hover::before': {
                    left: '100%',
                  },
                }}
              >
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    background: 'linear-gradient(135deg, #f093fb 0%, #4facfe 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minWidth: 65,
                    minHeight: 65,
                    boxShadow: '0 8px 20px rgba(240, 147, 251, 0.4)',
                    animation: 'float 3s ease-in-out infinite 0.5s',
                  }}
                >
                  <Email sx={{ color: 'white', fontSize: { xs: 30, md: 34 } }} />
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.85rem', mb: 0.5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>
                    Email Us
                  </Typography>
                  <Typography
                    sx={{
                      color: 'text.primary',
                      fontWeight: 800,
                      fontSize: { xs: '0.95rem', md: '1.05rem' },
                      background: 'linear-gradient(135deg, #f093fb 0%, #4facfe 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    info@asfawspareparts.com
                  </Typography>
                </Box>
              </Box>

              <Box 
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2.5,
                  p: 2.5,
                  borderRadius: 4,
                  background: 'linear-gradient(135deg, rgba(79, 172, 254, 0.08) 0%, rgba(0, 242, 254, 0.08) 100%)',
                  border: '2px solid rgba(79, 172, 254, 0.2)',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: '-100%',
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(90deg, transparent, rgba(79, 172, 254, 0.2), transparent)',
                    transition: 'left 0.6s',
                  },
                  '&:hover': {
                    transform: 'translateX(12px) scale(1.02)',
                    background: 'linear-gradient(135deg, rgba(79, 172, 254, 0.15) 0%, rgba(0, 242, 254, 0.15) 100%)',
                    boxShadow: '0 12px 30px rgba(79, 172, 254, 0.4)',
                    border: '2px solid rgba(79, 172, 254, 0.5)',
                  },
                  '&:hover::before': {
                    left: '100%',
                  },
                }}
              >
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minWidth: 65,
                    minHeight: 65,
                    boxShadow: '0 8px 20px rgba(79, 172, 254, 0.4)',
                    animation: 'float 3s ease-in-out infinite 1s',
                  }}
                >
                  <LocationOn sx={{ color: 'white', fontSize: { xs: 30, md: 34 } }} />
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.85rem', mb: 0.5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>
                    Visit Us
                  </Typography>
                  <Typography
                    sx={{
                      color: 'text.primary',
                      fontWeight: 800,
                      fontSize: { xs: '1.05rem', md: '1.15rem' },
                      background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Addis Ababa, Ethiopia
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* Quick Links - SPECTACULAR! */}
          <Grid item xs={12} md={4}>
            <Box
              sx={{
                position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: -10,
                  left: 0,
                  width: 80,
                  height: 4,
                  borderRadius: 2,
                  background: 'linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)',
                  animation: 'slideRight 2s ease-in-out infinite',
                },
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 900,
                  mb: 4,
                  background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontSize: { xs: '1.5rem', md: '1.8rem' },
                  position: 'relative',
                  display: 'inline-block',
                  '&::after': {
                    content: '"⚡"',
                    position: 'absolute',
                    right: -30,
                    top: -5,
                    animation: 'sparkle 2s ease-in-out infinite',
                  },
                }}
              >
                🔗 Quick Links
              </Typography>
            </Box>
            <Box display="flex" flexDirection="column" gap={2}>
              {[
                { name: 'Home', path: '/', icon: '🏠', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
                { name: 'Products', path: '/', icon: '📦', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
                { name: 'Cart', path: '/cart', icon: '🛒', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
                { name: 'Orders', path: '/order', icon: '📋', gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)' },
                { name: 'Register', path: '/register', icon: '👤', gradient: 'linear-gradient(135deg, #ffc107 0%, #ff9800 100%)' },
              ].map((link, index) => (
                <Link
                  key={link.name}
                  href={link.path}
                  sx={{
                    color: 'text.primary',
                    textDecoration: 'none',
                    fontWeight: 700,
                    fontSize: { xs: '1.05rem', md: '1.15rem' },
                    p: 2.5,
                    borderRadius: 4,
                    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
                    border: '2px solid rgba(102, 126, 234, 0.15)',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2.5,
                    position: 'relative',
                    overflow: 'hidden',
                    animation: `fadeInLeft 0.6s ease-out ${index * 0.1}s both`,
                    '@keyframes fadeInLeft': {
                      '0%': {
                        opacity: 0,
                        transform: 'translateX(-30px)',
                      },
                      '100%': {
                        opacity: 1,
                        transform: 'translateX(0)',
                      },
                    },
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '4px',
                      height: '100%',
                      background: link.gradient,
                      transition: 'width 0.4s',
                    },
                    '&::after': {
                      content: '"→"',
                      position: 'absolute',
                      right: 20,
                      opacity: 0,
                      transition: 'all 0.3s',
                      fontSize: '1.5rem',
                      fontWeight: 900,
                      background: link.gradient,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    },
                    '&:hover': {
                      transform: 'translateX(15px) scale(1.03)',
                      fontWeight: 800,
                      background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.12) 0%, rgba(118, 75, 162, 0.12) 100%)',
                      border: '2px solid rgba(102, 126, 234, 0.4)',
                      boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)',
                      paddingRight: 4,
                    },
                    '&:hover::before': {
                      width: '100%',
                    },
                    '&:hover::after': {
                      opacity: 1,
                      right: 15,
                    },
                  }}
                >
                  <Box 
                    sx={{ 
                      fontSize: { xs: '1.8rem', md: '2rem' },
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 50,
                      height: 50,
                      borderRadius: 3,
                      background: link.gradient,
                      boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                      transition: 'all 0.3s',
                      '.MuiLink-root:hover &': {
                        transform: 'rotate(360deg) scale(1.1)',
                      },
                    }}
                  >
                    {link.icon}
                  </Box>
                  <Typography
                    sx={{
                      fontWeight: 'inherit',
                      fontSize: 'inherit',
                      background: link.gradient,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {link.name}
                  </Typography>
                </Link>
              ))}
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 6, opacity: 0.3, borderWidth: 2 }} />

        {/* Copyright */}
        <Box
          display="flex"
          flexDirection={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems="center"
          gap={2}
        >
          <Typography variant="body1" color="text.secondary" sx={{ fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 600 }}>
            © {new Date().getFullYear()} Asfaw Spare Parts. All rights reserved.
          </Typography>
          <Box display="flex" gap={4}>
            <Link
              href="#"
              sx={{
                color: 'text.secondary',
                textDecoration: 'none',
                fontSize: { xs: '0.9rem', md: '1rem' },
                fontWeight: 600,
                '&:hover': { color: '#667eea', textDecoration: 'underline' },
              }}
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              sx={{
                color: 'text.secondary',
                textDecoration: 'none',
                fontSize: { xs: '0.9rem', md: '1rem' },
                fontWeight: 600,
                '&:hover': { color: '#667eea', textDecoration: 'underline' },
              }}
            >
              Terms of Service
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
