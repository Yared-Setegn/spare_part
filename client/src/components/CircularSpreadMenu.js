import React, { useState } from 'react';
import {
  Box,
  Fab,
  Tooltip,
  Typography,
  Zoom,
  Badge,
} from '@mui/material';
import {
  ContactSupport,
  Phone,
  Email,
  Chat,
  WhatsApp,
  Telegram,
  Close,
  VideoCall,
  LocationOn,
} from '@mui/icons-material';

const CircularSpreadMenu = ({ cartCount = 0, favoritesCount = 0 }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    {
      icon: <Chat />,
      label: 'Live Chat',
      color: '#4facfe',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      onClick: () => {
        const stored = localStorage.getItem('customerInfo');
        if (stored) {
          window.dispatchEvent(new Event('openLiveChat'));
        } else {
          window.location.href = '/register';
        }
      },
    },
    {
      icon: <Phone />,
      label: 'Call Us',
      color: '#11998e',
      gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
      onClick: () => {
        window.location.href = 'tel:+251918000000';
      },
    },
    {
      icon: <Email />,
      label: 'Email',
      color: '#f093fb',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      onClick: () => {
        window.location.href = 'mailto:info@asfawspareparts.com';
      },
    },
    {
      icon: <WhatsApp />,
      label: 'WhatsApp',
      color: '#25d366',
      gradient: 'linear-gradient(135deg, #25d366 0%, #128c7e 100%)',
      onClick: () => {
        window.open('https://wa.me/251918000000', '_blank');
      },
    },
    {
      icon: <Telegram />,
      label: 'Telegram',
      color: '#0088cc',
      gradient: 'linear-gradient(135deg, #0088cc 0%, #0077b5 100%)',
      onClick: () => {
        window.open('https://t.me/asfawspareparts', '_blank');
      },
    },
    {
      icon: <VideoCall />,
      label: 'Video Call',
      color: '#667eea',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      onClick: () => {
        alert('Video call feature coming soon!');
      },
    },
    {
      icon: <LocationOn />,
      label: 'Location',
      color: '#e53e3e',
      gradient: 'linear-gradient(135deg, #e53e3e 0%, #fc8181 100%)',
      onClick: () => {
        window.open('https://maps.google.com/?q=Addis+Ababa+Ethiopia', '_blank');
      },
    },
  ];

  const getPosition = (index, total) => {
    const angle = (360 / total) * index - 90; // Start from top
    const radius = 140; // Distance from center
    const radian = (angle * Math.PI) / 180;
    return {
      x: Math.cos(radian) * radius,
      y: Math.sin(radian) * radius,
    };
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 1300,
      }}
    >
      {/* Menu Items */}
      {menuItems.map((item, index) => {
        const position = getPosition(index, menuItems.length);
        return (
          <Zoom
            key={item.label}
            in={isOpen}
            timeout={300}
            style={{
              transitionDelay: isOpen ? `${index * 50}ms` : '0ms',
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                transform: isOpen
                  ? `translate(${position.x}px, ${position.y}px)`
                  : 'translate(0, 0)',
                transition: `all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55) ${index * 50}ms`,
                opacity: isOpen ? 1 : 0,
                pointerEvents: isOpen ? 'auto' : 'none',
              }}
            >
              <Tooltip
                title={item.label}
                placement="left"
                arrow
                TransitionComponent={Zoom}
              >
                <Box sx={{ position: 'relative' }}>
                  {/* Label */}
                  <Box
                    sx={{
                      position: 'absolute',
                      right: 80,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'white',
                      px: 2,
                      py: 1,
                      borderRadius: 2,
                      boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                      opacity: isOpen ? 1 : 0,
                      transition: 'opacity 0.3s ease',
                      whiteSpace: 'nowrap',
                      pointerEvents: 'none',
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 700,
                        color: item.color,
                      }}
                    >
                      {item.label}
                    </Typography>
                  </Box>

                  {/* Button */}
                  <Fab
                    onClick={item.onClick}
                    sx={{
                      width: 64,
                      height: 64,
                      background: item.gradient,
                      color: 'white',
                      boxShadow: `0 8px 25px ${item.color}60`,
                      position: 'relative',
                      overflow: 'hidden',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        width: 0,
                        height: 0,
                        borderRadius: '50%',
                        background: 'rgba(255, 255, 255, 0.3)',
                        transform: 'translate(-50%, -50%)',
                        transition: 'width 0.6s, height 0.6s',
                      },
                      '&:hover::before': {
                        width: '300%',
                        height: '300%',
                      },
                      '&:hover': {
                        transform: 'scale(1.2) rotate(15deg)',
                        boxShadow: `0 12px 40px ${item.color}80`,
                      },
                      transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                      animation: isOpen ? `float-${index} 3s ease-in-out infinite` : 'none',
                      '@keyframes float-0': {
                        '0%, 100%': { transform: 'translateY(0)' },
                        '50%': { transform: 'translateY(-10px)' },
                      },
                      '@keyframes float-1': {
                        '0%, 100%': { transform: 'translateY(0)' },
                        '50%': { transform: 'translateY(-12px)' },
                      },
                      '@keyframes float-2': {
                        '0%, 100%': { transform: 'translateY(0)' },
                        '50%': { transform: 'translateY(-8px)' },
                      },
                      '@keyframes float-3': {
                        '0%, 100%': { transform: 'translateY(0)' },
                        '50%': { transform: 'translateY(-14px)' },
                      },
                      '@keyframes float-4': {
                        '0%, 100%': { transform: 'translateY(0)' },
                        '50%': { transform: 'translateY(-11px)' },
                      },
                      '@keyframes float-5': {
                        '0%, 100%': { transform: 'translateY(0)' },
                        '50%': { transform: 'translateY(-9px)' },
                      },
                      '@keyframes float-6': {
                        '0%, 100%': { transform: 'translateY(0)' },
                        '50%': { transform: 'translateY(-13px)' },
                      },
                    }}
                  >
                    {React.cloneElement(item.icon, { sx: { fontSize: 32 } })}
                  </Fab>
                </Box>
              </Tooltip>
            </Box>
          </Zoom>
        );
      })}

      {/* Center Button */}
      <Fab
        onClick={() => setIsOpen(!isOpen)}
        sx={{
          width: 80,
          height: 80,
          background: isOpen
            ? 'linear-gradient(135deg, #e53e3e 0%, #fc8181 100%)'
            : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          boxShadow: isOpen
            ? '0 12px 40px rgba(229, 62, 62, 0.6)'
            : '0 12px 40px rgba(102, 126, 234, 0.6)',
          position: 'relative',
          zIndex: 1,
          '&:hover': {
            transform: 'scale(1.1) rotate(90deg)',
            boxShadow: isOpen
              ? '0 16px 50px rgba(229, 62, 62, 0.8)'
              : '0 16px 50px rgba(102, 126, 234, 0.8)',
          },
          transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
          animation: 'pulse-main 2s ease-in-out infinite',
          '@keyframes pulse-main': {
            '0%, 100%': {
              boxShadow: isOpen
                ? '0 12px 40px rgba(229, 62, 62, 0.6)'
                : '0 12px 40px rgba(102, 126, 234, 0.6)',
            },
            '50%': {
              boxShadow: isOpen
                ? '0 12px 40px rgba(229, 62, 62, 0.8), 0 0 0 20px rgba(229, 62, 62, 0)'
                : '0 12px 40px rgba(102, 126, 234, 0.8), 0 0 0 20px rgba(102, 126, 234, 0)',
            },
          },
        }}
      >
        {isOpen ? (
          <Close
            sx={{
              fontSize: 40,
              animation: 'rotate-in 0.3s ease-out',
              '@keyframes rotate-in': {
                '0%': { transform: 'rotate(-90deg) scale(0)' },
                '100%': { transform: 'rotate(0deg) scale(1)' },
              },
            }}
          />
        ) : (
          <ContactSupport
            sx={{
              fontSize: 40,
              animation: 'rotate-in 0.3s ease-out',
              '@keyframes rotate-in': {
                '0%': { transform: 'rotate(90deg) scale(0)' },
                '100%': { transform: 'rotate(0deg) scale(1)' },
              },
            }}
          />
        )}
      </Fab>

      {/* Ripple Effect */}
      {isOpen && (
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 80,
            height: 80,
            borderRadius: '50%',
            border: '3px solid rgba(102, 126, 234, 0.5)',
            animation: 'ripple 1.5s ease-out infinite',
            pointerEvents: 'none',
            '@keyframes ripple': {
              '0%': {
                width: 80,
                height: 80,
                opacity: 1,
              },
              '100%': {
                width: 300,
                height: 300,
                opacity: 0,
              },
            },
          }}
        />
      )}

      {/* Background Overlay */}
      {isOpen && (
        <Box
          onClick={() => setIsOpen(false)}
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.3)',
            backdropFilter: 'blur(5px)',
            zIndex: -1,
            animation: 'fadeIn 0.3s ease-out',
            '@keyframes fadeIn': {
              '0%': { opacity: 0 },
              '100%': { opacity: 1 },
            },
          }}
        />
      )}

      {/* Helper Text */}
      {!isOpen && (
        <Zoom in={!isOpen} timeout={500}>
          <Box
            sx={{
              position: 'absolute',
              bottom: 90,
              right: 0,
              background: 'white',
              px: 2,
              py: 1,
              borderRadius: 2,
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
              animation: 'bounce-text 2s ease-in-out infinite',
              '@keyframes bounce-text': {
                '0%, 100%': { transform: 'translateY(0)' },
                '50%': { transform: 'translateY(-10px)' },
              },
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontWeight: 700,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                whiteSpace: 'nowrap',
              }}
            >
              Need Help? Click Me!
            </Typography>
          </Box>
        </Zoom>
      )}
    </Box>
  );
};

export default CircularSpreadMenu;
