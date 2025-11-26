import React, { useState, useEffect } from 'react';
import { Box } from '@mui/material';

const CursorFollower = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer ring */}
      <Box
        sx={{
          position: 'fixed',
          left: position.x,
          top: position.y,
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: '2px solid rgba(102, 126, 234, 0.5)',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          zIndex: 9998,
          transition: 'width 0.2s, height 0.2s, border-color 0.2s',
        }}
      />
      {/* Inner dot */}
      <Box
        sx={{
          position: 'fixed',
          left: position.x,
          top: position.y,
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #667eea 0%, #f093fb 100%)',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          zIndex: 9999,
          boxShadow: '0 0 10px rgba(102, 126, 234, 0.8)',
        }}
      />
    </>
  );
};

export default CursorFollower;
