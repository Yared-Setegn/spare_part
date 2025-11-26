/**
 * Product Badge Component
 * Shows badges like New, Hot, Sale, Limited
 */

import React from 'react';
import { Chip, Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import { LocalFireDepartment, NewReleases, FlashOn, Star } from '@mui/icons-material';

const StyledBadge = styled(Chip)(({ badgeType, theme }) => ({
  position: 'absolute',
  top: 12,
  right: 12,
  zIndex: 10,
  fontWeight: 800,
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: '0.5px',
  boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
  animation: badgeType === 'hot' ? 'pulse 2s infinite' : 'none',
  '@keyframes pulse': {
    '0%, 100%': {
      transform: 'scale(1)',
      boxShadow: '0 4px 15px rgba(255, 87, 34, 0.4)',
    },
    '50%': {
      transform: 'scale(1.1)',
      boxShadow: '0 6px 20px rgba(255, 87, 34, 0.6)',
    },
  },
  ...(badgeType === 'new' && {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
  }),
  ...(badgeType === 'hot' && {
    background: 'linear-gradient(135deg, #ff5722 0%, #ff9800 100%)',
    color: 'white',
  }),
  ...(badgeType === 'sale' && {
    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    color: 'white',
  }),
  ...(badgeType === 'limited' && {
    background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    color: 'white',
  }),
  ...(badgeType === 'trending' && {
    background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    color: 'white',
  }),
}));

const ProductBadge = ({ product, createdAt }) => {
  const daysSinceCreation = createdAt 
    ? Math.floor((new Date() - new Date(createdAt)) / (1000 * 60 * 60 * 24))
    : 999;
  
  const isNew = daysSinceCreation <= 7;
  const isHot = Math.random() > 0.7; // Random for demo
  const isSale = Math.random() > 0.8; // Random for demo
  const isLimited = Math.random() > 0.9; // Random for demo
  const isTrending = Math.random() > 0.75; // Random for demo

  if (!isNew && !isHot && !isSale && !isLimited && !isTrending) return null;

  let badgeType = 'new';
  let label = 'New';
  let icon = <NewReleases sx={{ fontSize: 14 }} />;

  if (isLimited) {
    badgeType = 'limited';
    label = 'Limited';
    icon = <FlashOn sx={{ fontSize: 14 }} />;
  } else if (isSale) {
    badgeType = 'sale';
    label = 'Sale';
    icon = <FlashOn sx={{ fontSize: 14 }} />;
  } else if (isHot) {
    badgeType = 'hot';
    label = 'Hot';
    icon = <LocalFireDepartment sx={{ fontSize: 14 }} />;
  } else if (isTrending) {
    badgeType = 'trending';
    label = 'Trending';
    icon = <Star sx={{ fontSize: 14 }} />;
  }

  return (
    <StyledBadge
      badgeType={badgeType}
      label={label}
      icon={icon}
      size="small"
    />
  );
};

export default ProductBadge;

