import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Avatar,
  Rating,
  IconButton,
  Container,
} from '@mui/material';
import { ArrowBack, ArrowForward, FormatQuote } from '@mui/icons-material';

const TestimonialsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Ahmed Mohammed',
      role: 'Fleet Manager',
      avatar: 'https://i.pravatar.cc/150?img=12',
      rating: 5,
      text: 'Outstanding quality and service! The spare parts I ordered were delivered quickly and fit perfectly. Highly recommend Asfaw Spare Parts for anyone looking for reliable automotive components.',
    },
    {
      name: 'Sara Tesfaye',
      role: 'Car Owner',
      avatar: 'https://i.pravatar.cc/150?img=45',
      rating: 5,
      text: 'Best experience ever! The customer support team was incredibly helpful in finding the right parts for my vehicle. The quality exceeded my expectations.',
    },
    {
      name: 'Daniel Bekele',
      role: 'Mechanic',
      avatar: 'https://i.pravatar.cc/150?img=33',
      rating: 5,
      text: 'As a professional mechanic, I trust Asfaw Spare Parts for all my clients. The parts are genuine, prices are fair, and delivery is always on time.',
    },
    {
      name: 'Meron Alemayehu',
      role: 'Business Owner',
      avatar: 'https://i.pravatar.cc/150?img=47',
      rating: 5,
      text: 'Exceptional service and premium quality products. I have been ordering from Asfaw for over 2 years and have never been disappointed!',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <Container maxWidth="lg" sx={{ mb: 8 }}>
      <Box textAlign="center" mb={6}>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 900,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 2,
            fontSize: { xs: '2rem', md: '3rem' },
          }}
        >
          💬 What Our Customers Say
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ fontSize: { xs: '1rem', md: '1.2rem' } }}>
          Join thousands of satisfied customers
        </Typography>
      </Box>

      <Box sx={{ position: 'relative', maxWidth: 900, mx: 'auto' }}>
        <Paper
          sx={{
            p: { xs: 4, md: 6 },
            borderRadius: 6,
            background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 50%, rgba(240, 147, 251, 0.1) 100%)',
            border: '3px solid',
            borderImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%) 1',
            boxShadow: '0 20px 60px rgba(102, 126, 234, 0.3)',
            position: 'relative',
            overflow: 'hidden',
            minHeight: { xs: 350, md: 300 },
          }}
        >
          <FormatQuote
            sx={{
              position: 'absolute',
              top: 20,
              left: 20,
              fontSize: 80,
              color: '#667eea',
              opacity: 0.2,
              transform: 'rotate(180deg)',
            }}
          />

          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              position: 'relative',
              zIndex: 1,
            }}
          >
            <Avatar
              src={testimonials[currentIndex].avatar}
              sx={{
                width: { xs: 80, md: 100 },
                height: { xs: 80, md: 100 },
                mb: 3,
                border: '4px solid',
                borderColor: '#667eea',
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
              }}
            />

            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                mb: 1,
                fontSize: { xs: '1.3rem', md: '1.5rem' },
              }}
            >
              {testimonials[currentIndex].name}
            </Typography>

            <Typography
              variant="body1"
              color="text.secondary"
              sx={{
                mb: 2,
                fontWeight: 600,
                fontSize: { xs: '0.9rem', md: '1rem' },
              }}
            >
              {testimonials[currentIndex].role}
            </Typography>

            <Rating
              value={testimonials[currentIndex].rating}
              readOnly
              size="large"
              sx={{
                mb: 3,
                '& .MuiRating-iconFilled': {
                  color: '#ffc107',
                },
              }}
            />

            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: '1rem', md: '1.2rem' },
                lineHeight: 2,
                fontStyle: 'italic',
                color: 'text.primary',
                maxWidth: 700,
              }}
            >
              "{testimonials[currentIndex].text}"
            </Typography>
          </Box>

          <FormatQuote
            sx={{
              position: 'absolute',
              bottom: 20,
              right: 20,
              fontSize: 80,
              color: '#f093fb',
              opacity: 0.2,
            }}
          />
        </Paper>

        {/* Navigation Buttons */}
        <IconButton
          onClick={handlePrev}
          sx={{
            position: 'absolute',
            left: { xs: -20, md: -60 },
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            width: { xs: 50, md: 60 },
            height: { xs: 50, md: 60 },
            '&:hover': {
              background: 'linear-gradient(135deg, #764ba2 0%, #f093fb 100%)',
              transform: 'translateY(-50%) scale(1.1)',
              boxShadow: '0 8px 25px rgba(102, 126, 234, 0.5)',
            },
            transition: 'all 0.3s ease',
          }}
        >
          <ArrowBack sx={{ fontSize: { xs: 24, md: 28 } }} />
        </IconButton>

        <IconButton
          onClick={handleNext}
          sx={{
            position: 'absolute',
            right: { xs: -20, md: -60 },
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            width: { xs: 50, md: 60 },
            height: { xs: 50, md: 60 },
            '&:hover': {
              background: 'linear-gradient(135deg, #764ba2 0%, #f093fb 100%)',
              transform: 'translateY(-50%) scale(1.1)',
              boxShadow: '0 8px 25px rgba(102, 126, 234, 0.5)',
            },
            transition: 'all 0.3s ease',
          }}
        >
          <ArrowForward sx={{ fontSize: { xs: 24, md: 28 } }} />
        </IconButton>

        {/* Dots Indicator */}
        <Box display="flex" justifyContent="center" gap={2} mt={4}>
          {testimonials.map((_, index) => (
            <Box
              key={index}
              onClick={() => setCurrentIndex(index)}
              sx={{
                width: currentIndex === index ? 40 : 12,
                height: 12,
                borderRadius: 6,
                background:
                  currentIndex === index
                    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                    : 'rgba(102, 126, 234, 0.3)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  transform: 'scale(1.2)',
                },
              }}
            />
          ))}
        </Box>
      </Box>
    </Container>
  );
};

export default TestimonialsCarousel;
