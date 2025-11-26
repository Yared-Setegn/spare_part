import React, { useState } from 'react';
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Slider,
  Switch,
  FormControlLabel,
  Button,
  Divider,
  Paper,
  ToggleButtonGroup,
  ToggleButton,
  Tooltip,
} from '@mui/material';
import {
  Settings,
  Close,
  Brightness6,
  Contrast,
  TextFields,
  Palette,
  Animation,
  Accessibility,
  RestartAlt,
  DarkMode,
  LightMode,
  AutoMode,
  BlurOn,
} from '@mui/icons-material';
import { useTheme } from '../contexts/ThemeContext';

const ThemeControls = () => {
  const [open, setOpen] = useState(false);
  const { settings, updateSetting, resetSettings } = useTheme();

  const colorSchemes = [
    { value: 'default', label: 'Default', color: '#667eea' },
    { value: 'blue', label: 'Ocean', color: '#4facfe' },
    { value: 'purple', label: 'Purple', color: '#a855f7' },
    { value: 'green', label: 'Nature', color: '#10b981' },
    { value: 'orange', label: 'Sunset', color: '#f97316' },
  ];

  return (
    <>
      {/* Floating Settings Button */}
      <Tooltip title="Theme Settings" placement="left">
        <IconButton
          onClick={() => setOpen(true)}
          sx={{
            position: 'fixed',
            bottom: 100,
            right: 20,
            width: 60,
            height: 60,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            boxShadow: '0 8px 32px rgba(102, 126, 234, 0.4)',
            zIndex: 1000,
            animation: 'pulse 2s ease-in-out infinite',
            '&:hover': {
              transform: 'scale(1.1) rotate(90deg)',
              boxShadow: '0 12px 48px rgba(102, 126, 234, 0.6)',
            },
            transition: 'all 0.3s ease',
            '@keyframes pulse': {
              '0%, 100%': { transform: 'scale(1)' },
              '50%': { transform: 'scale(1.05)' },
            },
          }}
        >
          <Settings sx={{ fontSize: 28 }} />
        </IconButton>
      </Tooltip>

      {/* Settings Drawer */}
      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{
          sx: {
            width: { xs: '100%', sm: 400 },
            background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,247,255,0.95) 100%)',
            backdropFilter: 'blur(20px)',
          },
        }}
      >
        <Box sx={{ p: 3 }}>
          {/* Header */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 800 }}>
              🎨 Theme Settings
            </Typography>
            <IconButton onClick={() => setOpen(false)}>
              <Close />
            </IconButton>
          </Box>

          {/* Mode Selection */}
          <Paper sx={{ p: 2, mb: 3, borderRadius: 3 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
              Display Mode
            </Typography>
            <ToggleButtonGroup
              value={settings.mode}
              exclusive
              onChange={(e, value) => value && updateSetting('mode', value)}
              fullWidth
              sx={{ mb: 2 }}
            >
              <ToggleButton value="light">
                <LightMode sx={{ mr: 1 }} /> Light
              </ToggleButton>
              <ToggleButton value="dark">
                <DarkMode sx={{ mr: 1 }} /> Dark
              </ToggleButton>
              <ToggleButton value="auto">
                <AutoMode sx={{ mr: 1 }} /> Auto
              </ToggleButton>
            </ToggleButtonGroup>
          </Paper>

          {/* Brightness */}
          <Paper sx={{ p: 2, mb: 3, borderRadius: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Brightness6 sx={{ mr: 1, color: '#667eea' }} />
              <Typography variant="subtitle2" sx={{ fontWeight: 700, flex: 1 }}>
                Brightness
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {settings.brightness}%
              </Typography>
            </Box>
            <Slider
              value={settings.brightness}
              onChange={(e, value) => updateSetting('brightness', value)}
              min={50}
              max={150}
              sx={{
                '& .MuiSlider-thumb': {
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                },
                '& .MuiSlider-track': {
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                },
              }}
            />
          </Paper>

          {/* Contrast */}
          <Paper sx={{ p: 2, mb: 3, borderRadius: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Contrast sx={{ mr: 1, color: '#667eea' }} />
              <Typography variant="subtitle2" sx={{ fontWeight: 700, flex: 1 }}>
                Contrast
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {settings.contrast}%
              </Typography>
            </Box>
            <Slider
              value={settings.contrast}
              onChange={(e, value) => updateSetting('contrast', value)}
              min={50}
              max={150}
              sx={{
                '& .MuiSlider-thumb': {
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                },
                '& .MuiSlider-track': {
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                },
              }}
            />
          </Paper>

          {/* Font Size */}
          <Paper sx={{ p: 2, mb: 3, borderRadius: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <TextFields sx={{ mr: 1, color: '#667eea' }} />
              <Typography variant="subtitle2" sx={{ fontWeight: 700, flex: 1 }}>
                Font Size
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {settings.fontSize}%
              </Typography>
            </Box>
            <Slider
              value={settings.fontSize}
              onChange={(e, value) => updateSetting('fontSize', value)}
              min={80}
              max={150}
              step={10}
              marks
              sx={{
                '& .MuiSlider-thumb': {
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                },
                '& .MuiSlider-track': {
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                },
              }}
            />
          </Paper>

          {/* Color Scheme */}
          <Paper sx={{ p: 2, mb: 3, borderRadius: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Palette sx={{ mr: 1, color: '#667eea' }} />
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                Color Scheme
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {colorSchemes.map((scheme) => (
                <Box
                  key={scheme.value}
                  onClick={() => updateSetting('colorScheme', scheme.value)}
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: 2,
                    background: `linear-gradient(135deg, ${scheme.color} 0%, ${scheme.color}dd 100%)`,
                    cursor: 'pointer',
                    border: settings.colorScheme === scheme.value ? '3px solid #000' : '2px solid transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 700,
                    fontSize: '0.7rem',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.1)',
                      boxShadow: `0 8px 24px ${scheme.color}60`,
                    },
                  }}
                >
                  {scheme.label}
                </Box>
              ))}
            </Box>
          </Paper>

          <Divider sx={{ my: 3 }} />

          {/* Accessibility Options */}
          <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
            <Accessibility sx={{ mr: 1, verticalAlign: 'middle' }} />
            Accessibility
          </Typography>

          <Paper sx={{ p: 2, mb: 2, borderRadius: 3 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={settings.reducedMotion}
                  onChange={(e) => updateSetting('reducedMotion', e.target.checked)}
                  sx={{
                    '& .MuiSwitch-switchBase.Mui-checked': {
                      color: '#667eea',
                    },
                    '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                      backgroundColor: '#667eea',
                    },
                  }}
                />
              }
              label={
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Reduce Motion
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Minimize animations for better accessibility
                  </Typography>
                </Box>
              }
            />
          </Paper>

          <Paper sx={{ p: 2, mb: 2, borderRadius: 3 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={settings.blur}
                  onChange={(e) => updateSetting('blur', e.target.checked)}
                  sx={{
                    '& .MuiSwitch-switchBase.Mui-checked': {
                      color: '#667eea',
                    },
                    '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                      backgroundColor: '#667eea',
                    },
                  }}
                />
              }
              label={
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    <BlurOn sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                    Background Blur
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Enable glassmorphism effects
                  </Typography>
                </Box>
              }
            />
          </Paper>

          <Paper sx={{ p: 2, mb: 3, borderRadius: 3 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={settings.animations}
                  onChange={(e) => updateSetting('animations', e.target.checked)}
                  sx={{
                    '& .MuiSwitch-switchBase.Mui-checked': {
                      color: '#667eea',
                    },
                    '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                      backgroundColor: '#667eea',
                    },
                  }}
                />
              }
              label={
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    <Animation sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                    Enable Animations
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Show smooth transitions and effects
                  </Typography>
                </Box>
              }
            />
          </Paper>

          {/* Reset Button */}
          <Button
            fullWidth
            variant="outlined"
            startIcon={<RestartAlt />}
            onClick={resetSettings}
            sx={{
              py: 1.5,
              borderRadius: 3,
              borderWidth: 2,
              fontWeight: 700,
              borderColor: '#667eea',
              color: '#667eea',
              '&:hover': {
                borderWidth: 2,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
              },
            }}
          >
            Reset to Defaults
          </Button>
        </Box>
      </Drawer>
    </>
  );
};

export default ThemeControls;
