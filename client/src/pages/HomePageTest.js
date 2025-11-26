/**
 * Simple Test HomePage - Minimal version to test rendering
 */

import React from 'react';
import { Container, Typography, Box, Paper } from '@mui/material';

const HomePageTest = () => {
  return (
    <Container maxWidth="xl" sx={{ mt: 10, mb: 8 }}>
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h3" sx={{ mb: 2, color: '#667eea', fontWeight: 800 }}>
          ✅ HomePage is Rendering!
        </Typography>
        <Typography variant="body1" color="text.secondary">
          If you see this, the app is working. The issue is in the full HomePage component.
        </Typography>
      </Paper>
    </Container>
  );
};

export default HomePageTest;

