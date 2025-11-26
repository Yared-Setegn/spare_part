import React from 'react';
import { Box } from '@mui/material';

const SectionDivider = ({ variant = 'wave' }) => {
  if (variant === 'wave') {
    return (
      <Box
        sx={{
          width: '100%',
          height: 100,
          position: 'relative',
          overflow: 'hidden',
          my: 4,
        }}
      >
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          style={{
            width: '100%',
            height: '100%',
          }}
        >
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#667eea', stopOpacity: 0.8 }} />
              <stop offset="50%" style={{ stopColor: '#764ba2', stopOpacity: 0.8 }} />
              <stop offset="100%" style={{ stopColor: '#f093fb', stopOpacity: 0.8 }} />
            </linearGradient>
          </defs>
          <path
            d="M0,60 C300,100 600,20 900,60 C1050,80 1150,40 1200,60 L1200,120 L0,120 Z"
            fill="url(#gradient1)"
            style={{
              animation: 'wave 8s ease-in-out infinite',
            }}
          />
          <style>
            {`
              @keyframes wave {
                0%, 100% {
                  d: path("M0,60 C300,100 600,20 900,60 C1050,80 1150,40 1200,60 L1200,120 L0,120 Z");
                }
                50% {
                  d: path("M0,40 C300,20 600,100 900,40 C1050,20 1150,80 1200,40 L1200,120 L0,120 Z");
                }
              }
            `}
          </style>
        </svg>
      </Box>
    );
  }

  if (variant === 'dots') {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 2,
          my: 6,
        }}
      >
        {[0, 1, 2, 3, 4].map((index) => (
          <Box
            key={index}
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #667eea 0%, #f093fb 100%)',
              animation: `pulse ${1 + index * 0.2}s ease-in-out infinite`,
              animationDelay: `${index * 0.1}s`,
              '@keyframes pulse': {
                '0%, 100%': {
                  transform: 'scale(1)',
                  opacity: 0.5,
                },
                '50%': {
                  transform: 'scale(1.5)',
                  opacity: 1,
                },
              },
            }}
          />
        ))}
      </Box>
    );
  }

  // Default: gradient line
  return (
    <Box
      sx={{
        width: '100%',
        height: 4,
        background: 'linear-gradient(90deg, transparent 0%, #667eea 20%, #764ba2 50%, #f093fb 80%, transparent 100%)',
        my: 6,
        borderRadius: 2,
        boxShadow: '0 0 20px rgba(102, 126, 234, 0.5)',
        animation: 'shimmer 3s ease-in-out infinite',
        '@keyframes shimmer': {
          '0%': {
            backgroundPosition: '-200% center',
          },
          '100%': {
            backgroundPosition: '200% center',
          },
        },
        backgroundSize: '200% 100%',
      }}
    />
  );
};

export default SectionDivider;
