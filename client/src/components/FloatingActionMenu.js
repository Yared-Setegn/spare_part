import React, { useState } from 'react';
import {
  Box,
  Fab,
  Tooltip,
  Zoom,
  Badge,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Close,
  ShoppingCart,
  Favorite,
  Chat,
  Phone,
  Email,
  WhatsApp,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const FloatingActionMenu = ({ cartCount = 0, favoritesCount = 0 }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const actions = [
    {
      icon: <ShoppingCart />,
      name: 'Cart',
      color: '#667eea',
      badge: cartCount,
      onClick: () => navigate('/cart'),
    },
    {
      icon: <Favorite />,
      name: 'Favorites',
      color: '#e53e3e',
      badge: favoritesCount,
      onClick: () => {
        // Scroll to favorites or open favorites modal
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    },
    {
      icon: <Chat />,
      name: 'Live Chat',
      color: '#4facfe',
      onClick: () => {
        window.dispatchEvent(new Event('openLiveChat'));
      },
    },
    {
      icon: <WhatsApp />,
      name: 'WhatsApp',
      color: '#25d366',
      onClick: () => {
        window.open('https://wa.me/251918000000', '_blank');
      },
    },
    {
      icon: <Phone />,
      name: 'Call Us',
      color: '#f093fb',
      onClick: () => {
        window.location.href = 'tel:+251918000000';
      },
    },
    {
      icon: <Email />,
      name: 'Email',
      color: '#ffc107',
      onClick: () => {
        window.location.href = 'mailto:info@asfawspareparts.com';
      },
    },
  ];

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 1100,
      }}
    >
      {/* Action Buttons */}
      {actions.map((action, index) => (
        <Zoom
          key={action.name}
          in={isOpen}
          timeout={200 + index * 100}
          style={{
            transitionDelay: isOpen ? `${index * 50}ms` : '0ms',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              bottom: 80 + index * 70,
              right: 0,
              display: 'flex',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <Box
              sx={{
                background: 'white',
                px: 2,
                py: 1,
                borderRadius: 2,
                boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                opacity: isOpen ? 1 : 0,
                transform: isOpen ? 'translateX(0)' : 'translateX(20px)',
                transition: 'all 0.3s ease',
                whiteSpace: 'nowrap',
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 700,
                  color: action.color,
                }}
              >
                {action.name}
              </Typography>
            </Box>
            <Tooltip title={action.name} placement="left">
              <Fab
                size="medium"
                onClick={action.onClick}
                sx={{
                  background: `linear-gradient(135deg, ${action.color}dd 0%, ${action.color} 100%)`,
                  color: 'white',
                  boxShadow: `0 8px 25px ${action.color}60`,
                  '&:hover': {
                    background: `linear-gradient(135deg, ${action.color} 0%, ${action.color}dd 100%)`,
                    transform: 'scale(1.15) rotate(10deg)',
                    boxShadow: `0 12px 35px ${action.color}80`,
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                {action.badge ? (
                  <Badge badgeContent={action.badge} color="error">
                    {action.icon}
                  </Badge>
                ) : (
                  action.icon
                )}
              </Fab>
            </Tooltip>
          </Box>
        </Zoom>
      ))}

      {/* Main Toggle Button */}
      <Fab
        onClick={() => setIsOpen(!isOpen)}
        sx={{
          background: isOpen
            ? 'linear-gradient(135deg, #e53e3e 0%, #fc8181 100%)'
            : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          width: 70,
          height: 70,
          boxShadow: '0 12px 40px rgba(102, 126, 234, 0.5)',
          '&:hover': {
            transform: 'scale(1.1) rotate(90deg)',
            boxShadow: '0 16px 50px rgba(102, 126, 234, 0.7)',
          },
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          animation: 'pulse 2s infinite',
          '@keyframes pulse': {
            '0%, 100%': {
              boxShadow: '0 12px 40px rgba(102, 126, 234, 0.5)',
            },
            '50%': {
              boxShadow: '0 12px 40px rgba(102, 126, 234, 0.8), 0 0 0 20px rgba(102, 126, 234, 0)',
            },
          },
        }}
      >
        {isOpen ? <Close sx={{ fontSize: 32 }} /> : <MenuIcon sx={{ fontSize: 32 }} />}
      </Fab>
    </Box>
  );
};

// Add Typography import
import { Typography } from '@mui/material';

export default FloatingActionMenu;
