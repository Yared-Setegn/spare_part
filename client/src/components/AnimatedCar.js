import React, { useState, useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import { DirectionsCar } from '@mui/icons-material';

const AnimatedCar = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show car after 3 seconds
    const showTimer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    // Hide car after animation completes and show again
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => setIsVisible(true), 1000);
    }, 20000); // Repeat every 20 seconds

    return () => {
      clearTimeout(showTimer);
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      {/* Animated Car */}
      <Box
        sx={{
          position: 'fixed',
          top: { xs: '20%', md: '30%' },
          left: isVisible ? '110%' : '-20%',
          zIndex: 9999,
          transition: 'left 15s linear',
          pointerEvents: 'none',
        }}
      >
        {/* Car Container */}
        <Box
          sx={{
            position: 'relative',
            animation: 'bounce 0.5s ease-in-out infinite',
            '@keyframes bounce': {
              '0%, 100%': { transform: 'translateY(0)' },
              '50%': { transform: 'translateY(-10px)' },
            },
          }}
        >
          {/* Exhaust Smoke */}
          <Box
            sx={{
              position: 'absolute',
              left: -30,
              top: 40,
              width: 60,
              height: 30,
              background: 'radial-gradient(circle, rgba(200, 200, 200, 0.6) 0%, transparent 70%)',
              borderRadius: '50%',
              animation: 'smoke 1s ease-out infinite',
              '@keyframes smoke': {
                '0%': {
                  transform: 'scale(0.5) translateX(0)',
                  opacity: 0.8,
                },
                '100%': {
                  transform: 'scale(2) translateX(-50px)',
                  opacity: 0,
                },
              },
            }}
          />

          {/* Speed Lines */}
          {[0, 1, 2].map((i) => (
            <Box
              key={i}
              sx={{
                position: 'absolute',
                left: -80 - i * 40,
                top: 30 + i * 15,
                width: 60,
                height: 3,
                background: 'linear-gradient(90deg, transparent 0%, rgba(102, 126, 234, 0.6) 50%, transparent 100%)',
                borderRadius: 2,
                animation: `speedLine ${0.3 + i * 0.1}s ease-out infinite`,
                '@keyframes speedLine': {
                  '0%': {
                    transform: 'translateX(0) scaleX(1)',
                    opacity: 1,
                  },
                  '100%': {
                    transform: 'translateX(-100px) scaleX(0.5)',
                    opacity: 0,
                  },
                },
              }}
            />
          ))}

          {/* Car Body */}
          <Box
            sx={{
              width: 200,
              height: 100,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '20px 80px 20px 20px',
              position: 'relative',
              boxShadow: '0 10px 30px rgba(102, 126, 234, 0.5)',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: -20,
                left: 60,
                width: 80,
                height: 40,
                background: 'linear-gradient(135deg, #764ba2 0%, #f093fb 100%)',
                borderRadius: '15px 15px 0 0',
              },
            }}
          >
            {/* Windows */}
            <Box
              sx={{
                position: 'absolute',
                top: -15,
                left: 65,
                width: 35,
                height: 30,
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.1) 100%)',
                borderRadius: '8px 8px 0 0',
                border: '2px solid rgba(255, 255, 255, 0.5)',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                top: -15,
                left: 105,
                width: 30,
                height: 30,
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.1) 100%)',
                borderRadius: '8px 8px 0 0',
                border: '2px solid rgba(255, 255, 255, 0.5)',
              }}
            />

            {/* Headlight */}
            <Box
              sx={{
                position: 'absolute',
                right: 10,
                top: 30,
                width: 15,
                height: 15,
                background: 'radial-gradient(circle, #ffc107 0%, #ff9800 100%)',
                borderRadius: '50%',
                boxShadow: '0 0 20px #ffc107, 0 0 40px #ffc107',
                animation: 'blink 2s ease-in-out infinite',
                '@keyframes blink': {
                  '0%, 100%': { opacity: 1 },
                  '50%': { opacity: 0.5 },
                },
              }}
            />

            {/* Taillight */}
            <Box
              sx={{
                position: 'absolute',
                left: 10,
                top: 35,
                width: 12,
                height: 12,
                background: 'radial-gradient(circle, #e53e3e 0%, #fc8181 100%)',
                borderRadius: '50%',
                boxShadow: '0 0 15px #e53e3e',
              }}
            />

            {/* Door Line */}
            <Box
              sx={{
                position: 'absolute',
                left: 90,
                top: 20,
                width: 2,
                height: 60,
                background: 'rgba(255, 255, 255, 0.3)',
                borderRadius: 2,
              }}
            />

            {/* Handle */}
            <Box
              sx={{
                position: 'absolute',
                left: 100,
                top: 45,
                width: 20,
                height: 4,
                background: 'rgba(255, 255, 255, 0.5)',
                borderRadius: 2,
              }}
            />
          </Box>

          {/* Wheels */}
          {[30, 150].map((left, index) => (
            <Box
              key={index}
              sx={{
                position: 'absolute',
                left: left,
                bottom: -15,
                width: 40,
                height: 40,
                background: 'radial-gradient(circle, #2d3748 0%, #1a202c 100%)',
                borderRadius: '50%',
                border: '4px solid #4a5568',
                boxShadow: '0 5px 15px rgba(0, 0, 0, 0.5)',
                animation: 'rotate 0.5s linear infinite',
                '@keyframes rotate': {
                  '0%': { transform: 'rotate(0deg)' },
                  '100%': { transform: 'rotate(360deg)' },
                },
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: 20,
                  height: 20,
                  background: 'radial-gradient(circle, #718096 0%, #4a5568 100%)',
                  borderRadius: '50%',
                },
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: 8,
                  height: 8,
                  background: '#2d3748',
                  borderRadius: '50%',
                },
              }}
            >
              {/* Wheel Spokes */}
              {[0, 60, 120, 180, 240, 300].map((angle) => (
                <Box
                  key={angle}
                  sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: 2,
                    height: 16,
                    background: '#718096',
                    transform: `translate(-50%, -50%) rotate(${angle}deg)`,
                    transformOrigin: 'center',
                  }}
                />
              ))}
            </Box>
          ))}

          {/* Shadow */}
          <Box
            sx={{
              position: 'absolute',
              bottom: -25,
              left: 20,
              width: 160,
              height: 10,
              background: 'radial-gradient(ellipse, rgba(0, 0, 0, 0.3) 0%, transparent 70%)',
              borderRadius: '50%',
              animation: 'shadowPulse 0.5s ease-in-out infinite',
              '@keyframes shadowPulse': {
                '0%, 100%': { transform: 'scaleX(1)' },
                '50%': { transform: 'scaleX(0.9)' },
              },
            }}
          />
        </Box>

        {/* Message Bubble */}
        <Box
          sx={{
            position: 'absolute',
            top: -60,
            left: 50,
            background: 'white',
            px: 3,
            py: 1.5,
            borderRadius: 4,
            boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
            border: '3px solid',
            borderImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%) 1',
            animation: 'float 2s ease-in-out infinite',
            '@keyframes float': {
              '0%, 100%': { transform: 'translateY(0)' },
              '50%': { transform: 'translateY(-10px)' },
            },
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: -10,
              left: 30,
              width: 0,
              height: 0,
              borderLeft: '10px solid transparent',
              borderRight: '10px solid transparent',
              borderTop: '10px solid white',
            },
          }}
        >
          <Typography
            variant="body1"
            sx={{
              fontWeight: 800,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              whiteSpace: 'nowrap',
              fontSize: { xs: '0.9rem', md: '1rem' },
            }}
          >
            🚗 Fast Delivery! Premium Parts!
          </Typography>
        </Box>

        {/* Sparkles */}
        {[0, 1, 2, 3].map((i) => (
          <Box
            key={i}
            sx={{
              position: 'absolute',
              left: -50 - i * 30,
              top: 20 + i * 20,
              width: 8,
              height: 8,
              background: '#ffc107',
              borderRadius: '50%',
              animation: `sparkle ${0.8 + i * 0.2}s ease-out infinite`,
              animationDelay: `${i * 0.1}s`,
              '@keyframes sparkle': {
                '0%': {
                  transform: 'scale(0) rotate(0deg)',
                  opacity: 1,
                },
                '50%': {
                  transform: 'scale(1.5) rotate(180deg)',
                  opacity: 0.8,
                },
                '100%': {
                  transform: 'scale(0) rotate(360deg)',
                  opacity: 0,
                },
              },
            }}
          />
        ))}
      </Box>

      {/* Road */}
      <Box
        sx={{
          position: 'fixed',
          bottom: { xs: 100, md: 150 },
          left: 0,
          right: 0,
          height: 4,
          background: 'linear-gradient(90deg, transparent 0%, rgba(102, 126, 234, 0.3) 50%, transparent 100%)',
          zIndex: 9998,
          pointerEvents: 'none',
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 1s ease',
        }}
      >
        {/* Road Dashes */}
        {[...Array(20)].map((_, i) => (
          <Box
            key={i}
            sx={{
              position: 'absolute',
              left: `${i * 5}%`,
              top: '50%',
              transform: 'translateY(-50%)',
              width: 40,
              height: 2,
              background: 'rgba(102, 126, 234, 0.5)',
              animation: 'roadMove 2s linear infinite',
              animationDelay: `${i * 0.1}s`,
              '@keyframes roadMove': {
                '0%': {
                  opacity: 0,
                  transform: 'translateY(-50%) translateX(0)',
                },
                '50%': {
                  opacity: 1,
                },
                '100%': {
                  opacity: 0,
                  transform: 'translateY(-50%) translateX(-100px)',
                },
              },
            }}
          />
        ))}
      </Box>
    </>
  );
};

export default AnimatedCar;
