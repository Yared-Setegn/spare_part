/**
 * Animated Menu Icon Component
 * Beautiful animated hamburger menu icon
 */

import React from 'react';
import { IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { styled } from '@mui/material/styles';

const StyledIconButton = styled(IconButton)(({ theme, open }) => ({
  position: 'relative',
  width: 40,
  height: 40,
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    transform: 'scale(1.1) rotate(90deg)',
    background: 'rgba(102, 126, 234, 0.15)',
  },
  '& .MuiSvgIcon-root': {
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    transform: open ? 'rotate(90deg)' : 'rotate(0deg)',
  },
}));

const AnimatedMenuIcon = ({ onClick, open = false, ...props }) => {
  return (
    <StyledIconButton
      onClick={onClick}
      open={open}
      sx={{
        color: '#1a202c',
        '&:hover': {
          background: 'rgba(102, 126, 234, 0.1)',
        },
        ...props.sx,
      }}
      {...props}
    >
      <MenuIcon
        sx={{
          fontSize: 28,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          animation: open ? 'pulse 0.6s ease-in-out' : 'none',
          '@keyframes pulse': {
            '0%, 100%': {
              transform: 'scale(1)',
            },
            '50%': {
              transform: 'scale(1.2)',
            },
          },
        }}
      />
    </StyledIconButton>
  );
};

export default AnimatedMenuIcon;


