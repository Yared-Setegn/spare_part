/**
 * About Us & Contact Us Section
 * Beautiful section with social media links
 */

import React from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Button,
  IconButton,
  Container,
} from '@mui/material';
import {
  Email,
  Phone,
  Telegram,
  Facebook,
  Instagram,
  WhatsApp,
  Business,
  People,
  Verified,
} from '@mui/icons-material';
import { useTheme } from '../contexts/ThemeContext';

const AboutContactSection = () => {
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
    <Container maxWidth="lg" sx={{ mb: 8 }}>
      <Grid container spacing={4}>
        {/* About Us - Full Width Merged */}
        <Grid item xs={12}>
          <Paper
            sx={{
              p: 4,
              height: '100%',
              borderRadius: 4,
              background: darkMode
                ? 'rgba(26, 31, 58, 0.95)'
                : 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
              border: darkMode
                ? '1px solid rgba(102, 126, 234, 0.3)'
                : '1px solid rgba(226, 232, 240, 0.5)',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 12px 40px rgba(102, 126, 234, 0.2)',
              },
            }}
          >
            <Box display="flex" alignItems="center" gap={2} mb={3}>
              <Box
                sx={{
                  p: 2,
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
                }}
              >
                <Business sx={{ fontSize: 32, color: '#667eea' }} />
              </Box>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                About Us
              </Typography>
            </Box>
            <Typography
              variant="body1"
              sx={{
                color: 'text.secondary',
                lineHeight: 1.8,
                mb: 3,
                fontSize: '1.05rem',
              }}
            >
              We deliver premium-quality automotive components to keep your vehicles running smoothly.
              Our parts are precision-engineered and trusted by thousands of customers worldwide.
            </Typography>

            <Grid container spacing={3} sx={{ mt: 2 }}>
              <Grid item xs={12} sm={6} md={3}>
                <Box display="flex" alignItems="center" gap={2} sx={{ p: 2, borderRadius: 2, background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)' }}>
                  <People sx={{ color: '#667eea', fontSize: 32 }} />
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Trusted by
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#667eea' }}>
                      10,000+ Customers
                    </Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Box display="flex" alignItems="center" gap={2} sx={{ p: 2, borderRadius: 2, background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)' }}>
                  <Verified sx={{ color: '#667eea', fontSize: 32 }} />
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Quality
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#667eea' }}>
                      Premium Parts Only
                    </Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Box display="flex" alignItems="center" gap={2} sx={{ p: 2, borderRadius: 2, background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)' }}>
                  <Phone sx={{ color: '#667eea', fontSize: 32 }} />
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Phone
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#667eea', fontSize: '0.9rem' }}>
                      +251 91 800 0000
                    </Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Box display="flex" alignItems="center" gap={2} sx={{ p: 2, borderRadius: 2, background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)' }}>
                  <Email sx={{ color: '#667eea', fontSize: 32 }} />
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Email
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#667eea', fontSize: '0.85rem' }}>
                      info@asfawspareparts.com
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            </Grid>

            {/* Social Media */}
            <Box sx={{ mt: 4, textAlign: 'center' }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  mb: 3,
                  color: 'text.primary',
                }}
              >
                Follow Us on Social Media
              </Typography>
              <Box display="flex" gap={2} justifyContent="center" flexWrap="wrap">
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
                      width: 64,
                      height: 64,
                      fontSize: '2rem',
                      '&:hover': {
                        background: `linear-gradient(135deg, ${social.color}30 0%, ${social.color}50 100%)`,
                        transform: 'translateY(-8px) scale(1.15)',
                        boxShadow: `0 12px 30px ${social.color}60`,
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
            </Box>
          </Paper>
        </Grid>

      </Grid>
    </Container>
  );
};

export default AboutContactSection;


