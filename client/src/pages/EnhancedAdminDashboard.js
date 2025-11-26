import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Tabs,
  Tab,
  Paper,
  CircularProgress,
  Typography,
} from '@mui/material';
import {
  Dashboard,
  Settings,
  Inventory,
  ShoppingBag,
  Chat,
  Lock,
} from '@mui/icons-material';
import AdminDashboard from './AdminDashboard';
import AdminProfileSettings from '../components/AdminProfileSettings';
import AdminCredentialsSettings from '../components/AdminCredentialsSettings';
import ManageProductsPage from './ManageProductsPage';
import ManageOrdersPage from './ManageOrdersPage';
import UltimateAdminChatPanel from '../components/UltimateAdminChatPanel';

const EnhancedAdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if admin is logged in
    const token = localStorage.getItem('adminToken');
    const adminInfo = localStorage.getItem('adminInfo');
    
    if (!token || !adminInfo) {
      navigate('/admin/login');
    } else {
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, [navigate]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const tabs = [
    { label: 'Dashboard', icon: <Dashboard />, component: <AdminDashboard /> },
    { label: 'Products', icon: <Inventory />, component: <ManageProductsPage /> },
    { label: 'Orders', icon: <ShoppingBag />, component: <ManageOrdersPage /> },
    { label: 'Messages', icon: <Chat />, component: <UltimateAdminChatPanel /> },
    { label: 'Profile Settings', icon: <Settings />, component: <AdminProfileSettings /> },
    { label: 'Security', icon: <Lock />, component: <AdminCredentialsSettings /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminInfo');
    navigate('/admin/login');
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 8 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#667eea' }}>
          Admin Dashboard
        </Typography>
        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Logged in as: {JSON.parse(localStorage.getItem('adminInfo') || '{}').email}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
            <Typography
              component="button"
              onClick={handleLogout}
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                padding: '8px 20px',
                borderRadius: 2,
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: '0.9rem',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
                },
                transition: 'all 0.3s ease'
              }}
            >
              Logout
            </Typography>
          </Box>
        </Box>
      </Box>
      <Paper
        sx={{
          borderRadius: 4,
          overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(102, 126, 234, 0.3)',
        }}
      >
        <Tabs
          value={activeTab}
          onChange={(e, value) => setActiveTab(value)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            borderBottom: 1,
            borderColor: 'divider',
            background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
            '& .MuiTab-root': {
              fontWeight: 700,
              fontSize: '1rem',
              minHeight: 64,
              textTransform: 'none',
              '&.Mui-selected': {
                color: '#667eea',
              },
            },
            '& .MuiTabs-indicator': {
              height: 3,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            },
          }}
        >
          {tabs.map((tab, index) => (
            <Tab
              key={index}
              label={tab.label}
              icon={tab.icon}
              iconPosition="start"
            />
          ))}
        </Tabs>

        <Box sx={{ p: 4 }}>
          {tabs[activeTab].component}
        </Box>
      </Paper>
    </Container>
  );
};

export default EnhancedAdminDashboard;
