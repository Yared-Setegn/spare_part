import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Avatar,
  Paper,
  Grid,
  IconButton,
  Chip,
} from '@mui/material';
import {
  Email,
  Phone,
  LocationOn,
  Verified,
  Star,
  EmojiEvents,
  Telegram,
  Facebook,
  Instagram,
  WhatsApp,
} from '@mui/icons-material';

const OwnerProfileSection = () => {
  const defaultOwner = {
    name: 'Asfaw Tesfaye',
    title: 'Founder & CEO',
    avatar: 'https://i.pravatar.cc/300?img=12',
    bio: 'Passionate about providing premium quality automotive spare parts to keep your vehicles running smoothly. With over 15 years of experience in the automotive industry, we are committed to excellence and customer satisfaction.',
    email: 'asfaw@asfawspareparts.com',
    phone: '+251 91 800 0000',
    location: 'Addis Ababa, Ethiopia',
    achievements: [
      { icon: <EmojiEvents />, text: 'Best Supplier 2024', color: '#ffc107' },
      { icon: <Star />, text: '5000+ Happy Customers', color: '#f093fb' },
      { icon: <Verified />, text: 'Certified Quality', color: '#4facfe' },
    ],
    social: [
      { icon: <Telegram />, url: 'https://t.me/asfawspareparts', color: '#0088cc', name: 'Telegram' },
      { icon: <Facebook />, url: 'https://facebook.com/asfawspareparts', color: '#1877f2', name: 'Facebook' },
      { icon: <Instagram />, url: 'https://instagram.com/asfawspareparts', color: '#e4405f', name: 'Instagram' },
      { icon: <WhatsApp />, url: 'https://wa.me/251918000000', color: '#25d366', name: 'WhatsApp' },
    ],
  };

  const [owner, setOwner] = useState(() => {
    // Load from localStorage (synced with admin profile)
    const saved = localStorage.getItem('ownerProfile');
    if (saved) {
      try {
        const profile = JSON.parse(saved);
        return {
          ...defaultOwner,
          name: profile.name || defaultOwner.name,
          title: profile.title || defaultOwner.title,
          avatar: profile.avatar || defaultOwner.avatar,
          bio: profile.bio || defaultOwner.bio,
          email: profile.contact?.email || defaultOwner.email,
          phone: profile.contact?.phone || defaultOwner.phone,
          social: profile.social ? [
            { icon: <Telegram />, url: profile.social.website || defaultOwner.social[0].url, color: '#0088cc', name: 'Telegram' },
            { icon: <Facebook />, url: profile.social.facebook || defaultOwner.social[1].url, color: '#1877f2', name: 'Facebook' },
            { icon: <Instagram />, url: profile.social.instagram || defaultOwner.social[2].url, color: '#e4405f', name: 'Instagram' },
            { icon: <WhatsApp />, url: `https://wa.me/${profile.contact?.phone?.replace(/[^0-9]/g, '')}` || defaultOwner.social[3].url, color: '#25d366', name: 'WhatsApp' },
          ] : defaultOwner.social,
        };
      } catch (e) {
        return defaultOwner;
      }
    }
    return defaultOwner;
  });

  // Listen for profile updates
  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem('ownerProfile');
      if (saved) {
        try {
          const profile = JSON.parse(saved);
          setOwner({
            ...defaultOwner,
            name: profile.name || defaultOwner.name,
            title: profile.title || defaultOwner.title,
            avatar: profile.avatar || defaultOwner.avatar,
            bio: profile.bio || defaultOwner.bio,
            email: profile.contact?.email || defaultOwner.email,
            phone: profile.contact?.phone || defaultOwner.phone,
            social: profile.social ? [
              { icon: <Telegram />, url: profile.social.website || defaultOwner.social[0].url, color: '#0088cc', name: 'Telegram' },
              { icon: <Facebook />, url: profile.social.facebook || defaultOwner.social[1].url, color: '#1877f2', name: 'Facebook' },
              { icon: <Instagram />, url: profile.social.instagram || defaultOwner.social[2].url, color: '#e4405f', name: 'Instagram' },
              { icon: <WhatsApp />, url: `https://wa.me/${profile.contact?.phone?.replace(/[^0-9]/g, '')}` || defaultOwner.social[3].url, color: '#25d366', name: 'WhatsApp' },
            ] : defaultOwner.social,
          });
        } catch (e) {
          console.error('Error loading owner profile:', e);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    // Check periodically for same-tab updates
    const interval = setInterval(handleStorageChange, 2000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  return (
    <Box
      sx={{
        py: 8,
        background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.03) 0%, rgba(240, 147, 251, 0.03) 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Paper
          sx={{
            p: { xs: 4, md: 6 },
            borderRadius: 6,
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(248, 250, 252, 0.98) 100%)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 20px 60px rgba(102, 126, 234, 0.2)',
            border: '3px solid',
            borderImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%) 1',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: -100,
              right: -100,
              width: 300,
              height: 300,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(102, 126, 234, 0.1) 0%, transparent 70%)',
              animation: 'float 6s ease-in-out infinite',
              '@keyframes float': {
                '0%, 100%': { transform: 'translate(0, 0)' },
                '50%': { transform: 'translate(-30px, 30px)' },
              },
            },
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: -100,
              left: -100,
              width: 300,
              height: 300,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(240, 147, 251, 0.1) 0%, transparent 70%)',
              animation: 'float 8s ease-in-out infinite reverse',
            },
          }}
        >
          <Grid container spacing={4} alignItems="center">
            {/* Avatar Section */}
            <Grid item xs={12} md={4}>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                <Box
                  sx={{
                    position: 'relative',
                    mb: 3,
                  }}
                >
                  <Avatar
                    src={owner.avatar}
                    sx={{
                      width: { xs: 180, md: 220 },
                      height: { xs: 180, md: 220 },
                      border: '6px solid',
                      borderColor: 'white',
                      boxShadow: '0 20px 60px rgba(102, 126, 234, 0.4)',
                      animation: 'pulse 3s ease-in-out infinite',
                      '@keyframes pulse': {
                        '0%, 100%': {
                          boxShadow: '0 20px 60px rgba(102, 126, 234, 0.4)',
                        },
                        '50%': {
                          boxShadow: '0 20px 60px rgba(240, 147, 251, 0.6)',
                        },
                      },
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 10,
                      right: 10,
                      width: 50,
                      height: 50,
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '4px solid white',
                      boxShadow: '0 4px 15px rgba(102, 126, 234, 0.5)',
                    }}
                  >
                    <Verified sx={{ color: 'white', fontSize: 28 }} />
                  </Box>
                </Box>

                {/* Social Media Icons */}
                <Box display="flex" gap={1.5} flexWrap="wrap" justifyContent="center">
                  {owner.social.map((social) => (
                    <IconButton
                      key={social.name}
                      component="a"
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        background: `linear-gradient(135deg, ${social.color}20 0%, ${social.color}30 100%)`,
                        color: social.color,
                        border: `2px solid ${social.color}40`,
                        width: 50,
                        height: 50,
                        '&:hover': {
                          background: `linear-gradient(135deg, ${social.color}30 0%, ${social.color}50 100%)`,
                          transform: 'translateY(-5px) scale(1.1) rotate(10deg)',
                          boxShadow: `0 10px 25px ${social.color}60`,
                          border: `2px solid ${social.color}`,
                        },
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                    >
                      {social.icon}
                    </IconButton>
                  ))}
                </Box>
              </Box>
            </Grid>

            {/* Info Section */}
            <Grid item xs={12} md={8}>
              <Box sx={{ position: 'relative', zIndex: 1 }}>
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 900,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    mb: 1,
                    fontSize: { xs: '2rem', md: '2.8rem' },
                  }}
                >
                  {owner.name}
                </Typography>

                <Typography
                  variant="h6"
                  sx={{
                    color: 'text.secondary',
                    fontWeight: 700,
                    mb: 3,
                    fontSize: { xs: '1.1rem', md: '1.3rem' },
                  }}
                >
                  {owner.title}
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: 'text.secondary',
                    lineHeight: 2,
                    mb: 4,
                    fontSize: { xs: '1rem', md: '1.1rem' },
                  }}
                >
                  {owner.bio}
                </Typography>

                {/* Achievements */}
                <Box display="flex" gap={2} flexWrap="wrap" mb={4}>
                  {owner.achievements.map((achievement, index) => (
                    <Chip
                      key={index}
                      icon={achievement.icon}
                      label={achievement.text}
                      sx={{
                        background: `linear-gradient(135deg, ${achievement.color}20 0%, ${achievement.color}30 100%)`,
                        color: achievement.color,
                        border: `2px solid ${achievement.color}40`,
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        py: 2.5,
                        px: 1,
                        '& .MuiChip-icon': {
                          color: achievement.color,
                          fontSize: 24,
                        },
                        '&:hover': {
                          transform: 'translateY(-3px)',
                          boxShadow: `0 8px 20px ${achievement.color}40`,
                          border: `2px solid ${achievement.color}`,
                        },
                        transition: 'all 0.3s ease',
                      }}
                    />
                  ))}
                </Box>

                {/* Contact Info */}
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        p: 2,
                        borderRadius: 3,
                        background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                        border: '2px solid rgba(102, 126, 234, 0.2)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateX(8px)',
                          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.2) 100%)',
                          boxShadow: '0 8px 20px rgba(102, 126, 234, 0.3)',
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: 50,
                          height: 50,
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Phone sx={{ color: 'white', fontSize: 24 }} />
                      </Box>
                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                          Phone
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 700 }}>
                          {owner.phone}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        p: 2,
                        borderRadius: 3,
                        background: 'linear-gradient(135deg, rgba(240, 147, 251, 0.1) 0%, rgba(79, 172, 254, 0.1) 100%)',
                        border: '2px solid rgba(240, 147, 251, 0.2)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateX(8px)',
                          background: 'linear-gradient(135deg, rgba(240, 147, 251, 0.2) 0%, rgba(79, 172, 254, 0.2) 100%)',
                          boxShadow: '0 8px 20px rgba(240, 147, 251, 0.3)',
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: 50,
                          height: 50,
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, #f093fb 0%, #4facfe 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Email sx={{ color: 'white', fontSize: 24 }} />
                      </Box>
                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                          Email
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 700, fontSize: '0.9rem' }}>
                          {owner.email}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={12}>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        p: 2,
                        borderRadius: 3,
                        background: 'linear-gradient(135deg, rgba(79, 172, 254, 0.1) 0%, rgba(0, 242, 254, 0.1) 100%)',
                        border: '2px solid rgba(79, 172, 254, 0.2)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateX(8px)',
                          background: 'linear-gradient(135deg, rgba(79, 172, 254, 0.2) 0%, rgba(0, 242, 254, 0.2) 100%)',
                          boxShadow: '0 8px 20px rgba(79, 172, 254, 0.3)',
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: 50,
                          height: 50,
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <LocationOn sx={{ color: 'white', fontSize: 24 }} />
                      </Box>
                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                          Location
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 700 }}>
                          {owner.location}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default OwnerProfileSection;
