/**
 * Customer Registration Page
 * Standalone registration page for new customers
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Box, Typography, Paper } from '@mui/material';
import CustomerRegistrationForm from '../components/CustomerRegistrationForm';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [showForm, setShowForm] = React.useState(true);

  const handleRegistrationSuccess = (customerInfo) => {
    console.log('Registration successful:', customerInfo);
    // Optionally redirect after successful registration
    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 8, mb: 8 }}>
      <Paper
        elevation={0}
        sx={{
          p: 4,
          borderRadius: 4,
          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
        }}
      >
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 900,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              mb: 2,
            }}
          >
            👤 Create Your Account
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Register to access live chat support, track orders, and more
          </Typography>
        </Box>

        <CustomerRegistrationForm
          open={showForm}
          onClose={() => navigate('/')}
          onSuccess={handleRegistrationSuccess}
        />
      </Paper>
    </Container>
  );
};

export default RegisterPage;

