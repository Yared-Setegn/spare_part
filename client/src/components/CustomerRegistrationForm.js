/**
 * Customer Registration Form Component
 * Beautiful registration form for first-time customers
 */

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  Stepper,
  Step,
  StepLabel,
  InputAdornment,
  IconButton,
  Alert,
  CircularProgress,
} from '@mui/material';
import {
  Person,
  Email,
  Phone,
  Visibility,
  VisibilityOff,
  CheckCircle,
  ArrowForward,
  ArrowBack,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import api from '../services/api';

const GradientButton = styled(Button)({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  padding: '12px 32px',
  borderRadius: 12,
  fontWeight: 700,
  textTransform: 'none',
  fontSize: '1rem',
  boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
  '&:hover': {
    background: 'linear-gradient(135deg, #764ba2 0%, #f093fb 100%)',
    transform: 'translateY(-2px)',
    boxShadow: '0 12px 35px rgba(102, 126, 234, 0.5)',
  },
  transition: 'all 0.3s ease',
});

const steps = ['Personal Information', 'Contact Details', 'Verification'];

const CustomerRegistrationForm = ({ open, onClose, onSuccess }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});

  const validateStep = (step) => {
    const newErrors = {};
    
    if (step === 0) {
      if (!formData.name.trim()) newErrors.name = 'Name is required';
      if (formData.name.length < 2) newErrors.name = 'Name must be at least 2 characters';
    }
    
    if (step === 1) {
      if (!formData.email.trim()) newErrors.email = 'Email is required';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Invalid email format';
      }
      if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
      if (!formData.password) newErrors.password = 'Password is required';
      else if (formData.password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters';
      }
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(activeStep)) {
      setActiveStep((prevStep) => prevStep + 1);
      setError('');
    }
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
    setError('');
  };

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
    setError('');
  };

  const handleSubmit = async () => {
    if (!validateStep(activeStep)) return;

    setLoading(true);
    setError('');

    try {
      console.log('=== REGISTRATION ATTEMPT ===');
      console.log('Form data:', { name: formData.name, email: formData.email, hasPassword: !!formData.password });
      console.log('API base URL:', api.defaults?.baseURL);
      console.log('Full URL:', `${api.defaults?.baseURL || 'http://localhost:5000/api'}/auth/register`);
      
      const response = await api.post('/auth/register', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: 'user',
      });

      console.log('Registration response:', response);

      if (response.data && response.data.success) {
        localStorage.setItem('customerInfo', JSON.stringify({
          customerId: response.data.data?.user?.id || response.data.data?.user?._id,
          customerName: formData.name,
          customerEmail: formData.email,
          customerPhone: formData.phone,
        }));

        setActiveStep(2);
        if (onSuccess) {
          onSuccess({
            customerId: response.data.data?.user?.id || response.data.data?.user?._id,
            customerName: formData.name,
            customerEmail: formData.email,
            customerPhone: formData.phone,
          });
        }
      } else {
        const errorMsg = response.data?.message || response.data?.error || 'Registration failed. Please try again.';
        console.error('Registration failed - response:', response.data);
        setError(errorMsg);
      }
    } catch (err) {
      console.error('=== REGISTRATION ERROR ===');
      console.error('Error object:', err);
      console.error('Error message:', err.message);
      console.error('Error response:', err.response);
      console.error('Error response data:', err.response?.data);
      console.error('Error response status:', err.response?.status);
      console.error('Error request:', err.request);
      console.error('========================');
      
      let errorMessage = 'Registration failed. Please try again.';
      
      if (err.response) {
        const errorData = err.response.data;
        const status = err.response.status;
        
        console.log('Processing error - status:', status, 'data:', errorData);
        
        if (errorData?.errors && Array.isArray(errorData.errors) && errorData.errors.length > 0) {
          errorMessage = errorData.errors.map(e => {
            const field = e.field?.replace('body.', '') || '';
            return field ? `${field}: ${e.message}` : e.message;
          }).join(', ');
        } else if (errorData?.message) {
          errorMessage = errorData.message;
        } else if (errorData?.error) {
          errorMessage = errorData.error;
        } else {
          switch (status) {
            case 400:
              errorMessage = 'Invalid data. Please check your information.';
              break;
            case 404:
              errorMessage = `Registration endpoint not found (${status}). Please check if the server is running on http://localhost:5000. The endpoint should be: ${api.defaults?.baseURL || 'http://localhost:5000/api'}/auth/register`;
              break;
            case 409:
              errorMessage = 'Email already exists. Please use a different email.';
              break;
            case 500:
              errorMessage = 'Server error. Please try again later.';
              break;
            default:
              errorMessage = `Server error (${status}). Please try again.`;
          }
        }
      } else if (err.request) {
        console.error('No response received - request:', err.request);
        errorMessage = 'Cannot connect to server. Please make sure the backend is running on http://localhost:5000';
      } else {
        console.error('Unexpected error:', err);
        errorMessage = err.message || 'An unexpected error occurred. Please try again.';
      }
      
      console.log('Final error message:', errorMessage);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setActiveStep(0);
    setFormData({
      name: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
    });
    setErrors({});
    setError('');
    onClose();
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box sx={{ mt: 3 }}>
            <TextField
              fullWidth
              label="Full Name"
              value={formData.name}
              onChange={handleChange('name')}
              error={!!errors.name}
              helperText={errors.name}
              required
              sx={{ mb: 3 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Person color="action" />
                  </InputAdornment>
                ),
              }}
            />
          </Box>
        );

      case 1:
        return (
          <Box sx={{ mt: 3 }}>
            <TextField
              fullWidth
              label="Email Address"
              type="email"
              value={formData.email}
              onChange={handleChange('email')}
              error={!!errors.email}
              helperText={errors.email}
              required
              sx={{ mb: 3 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email color="action" />
                  </InputAdornment>
                ),
              }}
            />
            <TextField
              fullWidth
              label="Phone Number"
              type="tel"
              value={formData.phone}
              onChange={handleChange('phone')}
              error={!!errors.phone}
              helperText={errors.phone}
              required
              sx={{ mb: 3 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Phone color="action" />
                  </InputAdornment>
                ),
              }}
            />
            <TextField
              fullWidth
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={handleChange('password')}
              error={!!errors.password}
              helperText={errors.password}
              required
              sx={{ mb: 3 }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <TextField
              fullWidth
              label="Confirm Password"
              type={showPassword ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={handleChange('confirmPassword')}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword}
              required
            />
          </Box>
        );

      case 2:
        return (
          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <CheckCircle sx={{ fontSize: 80, color: '#4caf50', mb: 2 }} />
            <Typography variant="h5" sx={{ mb: 2, fontWeight: 700, color: '#667eea' }}>
              Registration Successful! 🎉
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Welcome, {formData.name}! You can now use our live chat support.
            </Typography>
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4,
          overflow: 'hidden',
        },
      }}
    >
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          p: 3,
        }}
      >
        <DialogTitle sx={{ color: 'white', p: 0, pb: 2 }}>
          <Typography variant="h4" sx={{ fontWeight: 800 }}>
            👤 Customer Registration
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9, mt: 1 }}>
            Register to access live chat support
          </Typography>
        </DialogTitle>
      </Box>

      <DialogContent sx={{ p: 4 }}>
        <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {renderStepContent(activeStep)}
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 0 }}>
        {activeStep < 2 && (
          <>
            <Button onClick={handleClose} disabled={loading}>
              Cancel
            </Button>
            <Box sx={{ flex: 1 }} />
            {activeStep > 0 && (
              <Button
                onClick={handleBack}
                startIcon={<ArrowBack />}
                disabled={loading}
              >
                Back
              </Button>
            )}
            <GradientButton
              onClick={activeStep === steps.length - 2 ? handleSubmit : handleNext}
              endIcon={activeStep === steps.length - 2 ? null : <ArrowForward />}
              disabled={loading}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : activeStep === steps.length - 2 ? (
                'Register'
              ) : (
                'Next'
              )}
            </GradientButton>
          </>
        )}
        {activeStep === 2 && (
          <GradientButton onClick={handleClose} fullWidth>
            Start Chatting
          </GradientButton>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default CustomerRegistrationForm;
