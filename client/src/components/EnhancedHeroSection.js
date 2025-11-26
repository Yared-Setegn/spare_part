import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  TextField,
  InputAdornment,
  Chip,
  Paper,
  Avatar,
  useTheme as useMuiTheme,
} from '@mui/material';
import {
  Search,
  TrendingUp,
  LocalShipping,
  Verified,
  Star,
  ArrowForward,
  Speed,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const EnhancedHeroSection = ({ searchTerm, onSearchChange, categories, onCategoryClick }) => {
  const navigate = useNavigate();
  const theme = useMuiTheme();
  const [currentFeature, setCurrentFeature] = useState(0);

  const features = [
    { icon: <Verified />, text: 'Premium Quality', color: '#667eea' },
    { icon: <LocalShipping />, text: 'Fast Delivery', color: '#f093fb' },
    { icon: <Star />, text: 'Trusted by 1000+', color: '#fbbf24' },
    { icon: <Speed />, text: '24/7 Support', color: '#4facfe' },
  ];

  useEffect(() => {
  