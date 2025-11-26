/**
 * Product Comparison Component
 * Compare multiple products side by side
 */

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  Paper,
  Typography,
  Box,
  IconButton,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { Close, CompareArrows } from '@mui/icons-material';
import ProductImage from './ProductImage';

const ProductComparison = ({ open, onClose, products = [] }) => {
  if (products.length === 0) return null;

  const features = [
    { label: 'Price', key: 'price', format: (val) => `Br ${val.toFixed(2)}` },
    { label: 'Category', key: 'category' },
    { label: 'Name', key: 'name' },
  ];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xl"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4,
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
        },
      }}
    >
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box display="flex" alignItems="center" gap={1}>
          <CompareArrows sx={{ color: '#667eea' }} />
          <Typography variant="h5" fontWeight={800}>
            Compare Products
          </Typography>
        </Box>
        <IconButton onClick={onClose}>
          <Close />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>Feature</TableCell>
                {products.map((product, index) => (
                  <TableCell key={index} align="center" sx={{ fontWeight: 700 }}>
                    <Box>
                      <ProductImage
                        imageUrl={product.imageUrl}
                        productName={product.name}
                        height={120}
                        width={120}
                        viewMode="grid"
                      />
                      <Typography variant="body2" sx={{ mt: 1, fontWeight: 600 }}>
                        {product.name}
                      </Typography>
                    </Box>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {features.map((feature, idx) => (
                <TableRow key={idx}>
                  <TableCell sx={{ fontWeight: 600 }}>{feature.label}</TableCell>
                  {products.map((product, pIdx) => (
                    <TableCell key={pIdx} align="center">
                      {feature.format
                        ? feature.format(product[feature.key])
                        : product[feature.key]}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </DialogContent>
      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose} variant="contained" sx={{ borderRadius: 2 }}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ProductComparison;

