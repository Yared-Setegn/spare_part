import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('themeSettings');
    return saved ? JSON.parse(saved) : {
      mode: 'light', // light, dark, auto
      brightness: 100,
      contrast: 100,
      fontSize: 100,
      reducedMotion: false,
      colorScheme: 'default', // default, blue, purple, green, orange
      blur: true,
      animations: true,
    };
  });

  useEffect(() => {
    localStorage.setItem('themeSettings', JSON.stringify(settings));
    applyTheme(settings);
  }, [settings]);

  const applyTheme = (settings) => {
    const root = document.documentElement;
    
    // Apply brightness
    root.style.setProperty('--brightness', `${settings.brightness}%`);
    
    // Apply contrast
    root.style.setProperty('--contrast', `${settings.contrast}%`);
    
    // Apply font size
    root.style.setProperty('--font-scale', settings.fontSize / 100);
    
    // Apply dark mode
    if (settings.mode === 'dark') {
      root.classList.add('dark-mode');
    } else {
      root.classList.remove('dark-mode');
    }
    
    // Apply reduced motion
    if (settings.reducedMotion) {
      root.classList.add('reduced-motion');
    } else {
      root.classList.remove('reduced-motion');
    }
    
    // Apply color scheme
    root.setAttribute('data-color-scheme', settings.colorScheme);
    
    // Apply blur
    root.style.setProperty('--blur-enabled', settings.blur ? '1' : '0');
    
    // Apply animations
    root.style.setProperty('--animations-enabled', settings.animations ? '1' : '0');
  };

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const resetSettings = () => {
    const defaults = {
      mode: 'light',
      brightness: 100,
      contrast: 100,
      fontSize: 100,
      reducedMotion: false,
      colorScheme: 'default',
      blur: true,
      animations: true,
    };
    setSettings(defaults);
  };

  return (
    <ThemeContext.Provider value={{ settings, updateSetting, resetSettings }}>
      {children}
    </ThemeContext.Provider>
  );
};
