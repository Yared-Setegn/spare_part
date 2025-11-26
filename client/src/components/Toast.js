/**
 * Toast Notification Component
 * Modern toast notifications instead of alerts
 */

import React from 'react';
import { Snackbar, Alert, Slide } from '@mui/material';

const SlideTransition = (props) => {
  return <Slide {...props} direction="down" />;
};

export const Toast = ({ open, onClose, message, type = 'success', duration = 3000 }) => {
  return (
    <Snackbar
      open={open}
      autoHideDuration={duration}
      onClose={onClose}
      TransitionComponent={SlideTransition}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      sx={{
        top: '80px !important',
      }}
    >
      <Alert
        onClose={onClose}
        severity={type}
        variant="filled"
        sx={{
          width: '100%',
          borderRadius: 3,
          fontWeight: 600,
          boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
        }}
      >
        {message}
      </Alert>
    </Snackbar>
  );
};

export default Toast;


