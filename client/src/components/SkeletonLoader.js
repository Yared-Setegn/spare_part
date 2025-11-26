/**
 * Skeleton Loader Component
 * Modern loading placeholders
 */

import React from 'react';
import { Skeleton, Box, Grid } from '@mui/material';

export const ProductSkeleton = () => (
  <Grid item xs={12} sm={6} md={4} lg={3}>
    <Box>
      <Skeleton variant="rectangular" height={250} sx={{ borderRadius: 3, mb: 2 }} />
      <Skeleton variant="text" width="80%" height={30} />
      <Skeleton variant="text" width="40%" height={20} />
      <Skeleton variant="text" width="60%" height={40} />
      <Box display="flex" gap={1} mt={2}>
        <Skeleton variant="rectangular" width="70%" height={40} sx={{ borderRadius: 2 }} />
        <Skeleton variant="rectangular" width="25%" height={40} sx={{ borderRadius: 2 }} />
      </Box>
    </Box>
  </Grid>
);

export const ProductGridSkeleton = ({ count = 8 }) => (
  <Grid container spacing={3}>
    {Array.from({ length: count }).map((_, index) => (
      <ProductSkeleton key={index} />
    ))}
  </Grid>
);

export default ProductGridSkeleton;


