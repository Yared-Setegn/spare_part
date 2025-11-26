import React, { useState, useEffect } from 'react';
import { Fab, Zoom, Tooltip } from '@mui/material';
import { KeyboardArrowUp } from '@mui/icons-material';

const BackToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <Zoom in={isVisible}>
      <Tooltip title="Back to Top" placement="left">
        <Fab
          onClick={scrollToTop}
          sx={{
            position: 'fixed',
            bottom: { xs: 100, md: 120 },
            right: { xs: 24, md: 24 },
            zIndex: 1000,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            width: { xs: 56, md: 64 },
            height: { xs: 56, md: 64 },
            boxShadow: '0 8px 25px rgba(102, 126, 234, 0.5)',
            '&:hover': {
              background: 'linear-gradient(135deg, #764ba2 0%, #f093fb 100%)',
              transform: 'scale(1.1) translateY(-5px)',
              boxShadow: '0 12px 35px rgba(102, 126, 234, 0.7)',
            },
            transition: 'all 0.3s ease',
            animation: 'bounce 2s ease-in-out infinite',
            '@keyframes bounce': {
              '0%, 100%': {
                transform: 'translateY(0)',
              },
              '50%': {
                transform: 'translateY(-10px)',
              },
            },
          }}
        >
          <KeyboardArrowUp sx={{ fontSize: { xs: 32, md: 36 } }} />
        </Fab>
      </Tooltip>
    </Zoom>
  );
};

export default BackToTopButton;
