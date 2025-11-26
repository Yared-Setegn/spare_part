import React, { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Alert,
} from '@mui/material';
import { Email, Send } from '@mui/icons-material';

const NewsletterSubscription = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    // Save to localStorage (in production, send to backend)
    const subscribers = JSON.parse(localStorage.getItem('newsletterSubscribers') || '[]');
    if (!subscribers.includes(email)) {
      subscribers.push(email);
      localStorage.setItem('newsletterSubscribers', JSON.stringify(subscribers));
    }

    setSubscribed(true);
    setError('');
    setEmail('');

    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <Paper
      sx={{
        p: 5,
        mb: 6,
        borderRadius: 4,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        textAlign: 'center',
        boxShadow: '0 12px 40px rgba(102, 126, 234, 0.4)',
      }}
    >
      <Email sx={{ fontSize: 60, mb: 2, opacity: 0.9 }} />
      <Typography variant="h4" sx={{ fontWeight: 900, mb: 2 }}>
        📬 Subscribe to Our Newsletter
      </Typography>
      <Typography variant="body1" sx={{ mb: 4, opacity: 0.9, maxWidth: 600, mx: 'auto' }}>
        Get exclusive deals, new product alerts, and special offers delivered to your inbox!
      </Typography>

      {subscribed ? (
        <Alert severity="success" sx={{ maxWidth: 500, mx: 'auto', fontWeight: 600 }}>
          🎉 Thank you for subscribing! Check your email for confirmation.
        </Alert>
      ) : (
        <Box
          component="form"
          onSubmit={handleSubscribe}
          sx={{
            display: 'flex',
            gap: 2,
            maxWidth: 600,
            mx: 'auto',
            flexDirection: { xs: 'column', sm: 'row' },
          }}
        >
          <TextField
            fullWidth
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={!!error}
            helperText={error}
            sx={{
              background: 'white',
              borderRadius: 2,
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
              },
            }}
          />
          <Button
            type="submit"
            variant="contained"
            size="large"
            endIcon={<Send />}
            sx={{
              background: 'white',
              color: '#667eea',
              fontWeight: 700,
              px: 4,
              borderRadius: 2,
              whiteSpace: 'nowrap',
              '&:hover': {
                background: '#f7fafc',
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 25px rgba(255, 255, 255, 0.3)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            Subscribe
          </Button>
        </Box>
      )}
    </Paper>
  );
};

export default NewsletterSubscription;
