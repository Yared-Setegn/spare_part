import React, { useEffect, useState } from 'react';

import { useNavigate } from 'react-router-dom';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Avatar,
  IconButton,
  Button,
} from '@mui/material';
import {
  TrendingUp,
  ShoppingCart,
  Inventory,
  AttachMoney,
  PendingActions,
  Refresh,
  AdminPanelSettings,
  Person,
  Email,
  Phone,
} from '@mui/icons-material';
import { getDashboardStats, default as api } from '../services/api';
import AdminChatPanel from '../components/AdminChatPanel';
import AdminProfileEditor from '../components/AdminProfileEditor';

const StatCard = ({ title, value, icon: Icon, color, subtitle, trend }) => {
  const gradientColors = {
    primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    success: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    warning: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    info: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  };

  return (
    <Card
      sx={{
        height: '100%',
        background: gradientColors[color] || gradientColors.primary,
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <CardContent sx={{ position: 'relative', zIndex: 1 }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          <Box>
            <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>{title}</Typography>
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>{value}</Typography>
            {subtitle && (<Typography variant="caption" sx={{ opacity: 0.8 }}>{subtitle}</Typography>)}
            {trend && (
              <Box display="flex" alignItems="center" mt={1}><TrendingUp sx={{ fontSize: 16, mr: 0.5 }} /><Typography variant="caption">{trend}</Typography></Box>
            )}
          </Box>
          <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 56, height: 56 }}><Icon sx={{ fontSize: 32 }} /></Avatar>
        </Box>
      </CardContent>
    </Card>
  );
};

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [errorDetails, setErrorDetails] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchStats = async () => {
    try {
      setRefreshing(true);
      setErrorMessage(null);
      setErrorDetails(null);
      const data = await getDashboardStats();
      setStats(data);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      const status = error?.response?.status;
      const respData = error?.response?.data;
      const url = error?.config?.url;
      const msg = error?.message || String(error);
      setErrorMessage(msg);
      setErrorDetails({ status, data: respData, url });
      setStats(null);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-ET', { style: 'currency', currency: 'ETB', minimumFractionDigits: 2 }).format(amount);
  };

  const getStatusColor = (status) => {
    const colors = { Pending: 'warning', Shipped: 'info', Completed: 'success', Cancelled: 'error' };
    return colors[status] || 'default';
  };

  if (loading) {
    return (
      <Container sx={{ mt: 10, mb: 8 }}>
        <Box textAlign="center" py={8}>
          <Typography variant="h6">Loading Dashboard...</Typography>
        </Box>
      </Container>
    );
  }

  if (!stats) {
    return (
      <Container sx={{ mt: 10, mb: 8 }}>
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" color="error">Failed to load dashboard data</Typography>
          {errorMessage && (<Typography variant="body2" sx={{ mt: 1, whiteSpace: 'pre-wrap', textAlign: 'left' }} color="text.secondary">{String(errorMessage)}</Typography>)}

          {errorDetails && (
            <Box sx={{ mt: 2, textAlign: 'left' }}>
              <Typography variant="caption" color="text.secondary">Error details:</Typography>
              <Paper sx={{ mt: 1, p: 1, backgroundColor: '#0f1724', color: '#e6eef8', overflowX: 'auto' }} elevation={0}>
                <pre style={{ margin: 0, fontSize: 12 }}>{JSON.stringify(errorDetails, null, 2)}</pre>
              </Paper>
            </Box>
          )}

          <Box sx={{ mt: 2, textAlign: 'left' }}>
            <Typography variant="caption" color="text.secondary">Troubleshooting:</Typography>
            <Typography variant="body2" sx={{ mt: 0.5 }} color="text.secondary">- Ensure the backend server is running and reachable at <strong>{api.defaults?.baseURL || process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}</strong>.</Typography>
            <Typography variant="body2" sx={{ mt: 0.5 }} color="text.secondary">- If you see a 401/403, make sure you are logged in as an admin (valid token in localStorage `adminToken`).</Typography>
            <Typography variant="body2" sx={{ mt: 0.5 }} color="text.secondary">- For local development only: you can use the dev password flow in the Admin login to set a development admin token.</Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 2 }}>
            <Button onClick={fetchStats} sx={{ mt: 0 }} startIcon={<Refresh />}>Retry</Button>
            {process.env.NODE_ENV !== 'production' && (
              <Button onClick={() => { const token = 'local-dev-admin-token'; try { localStorage.setItem('adminToken', token); localStorage.setItem('token', token); alert('Development admin token set in localStorage. Retrying...'); fetchStats(); } catch (e) { alert('Failed to set dev token: ' + (e?.message || e)); } }} sx={{ mt: 0 }} variant="contained" color="warning">Set Dev Token</Button>
            )}
            <Button onClick={() => { alert(`Check browser console and server logs. API baseURL: ${api.defaults?.baseURL || process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}\nIf you see 401/403, login via /admin page to obtain an admin token or use the dev password flow (development only).`); }} sx={{ mt: 0 }} variant="outlined">Help</Button>
          </Box>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ mt: 10, mb: 8 }}>
      <Paper elevation={0} sx={{ p: 5, mb: 6, borderRadius: 4, background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 50%, rgba(240, 147, 251, 0.1) 100%)', border: '3px solid', borderImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%) 1', boxShadow: '0 12px 40px rgba(102, 126, 234, 0.2)' }}>
        <AdminProfileEditor onUpdated={(u) => { try { localStorage.setItem('userInfo', JSON.stringify(u)); } catch (e) {} }} />
      </Paper>

      <Grid container spacing={3} sx={{ mt: 3 }}>
        <Grid item xs={12}><AdminChatPanel /></Grid>
      </Grid>

      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Box>
          <Typography variant="h3" sx={{ fontWeight: 900, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>📊 Admin Dashboard</Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>Overview of your e-commerce platform</Typography>
        </Box>
        <Button variant="contained" startIcon={<Refresh />} onClick={fetchStats} disabled={refreshing} sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>{refreshing ? 'Refreshing...' : 'Refresh'}</Button>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Total Products" value={stats.totalProducts || 0} icon={Inventory} color="primary" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Total Orders" value={stats.totalOrders || 0} icon={ShoppingCart} color="info" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Total Revenue" value={formatCurrency(stats.totalRevenue || 0)} icon={AttachMoney} color="success" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Pending Orders" value={stats.pendingOrders || 0} icon={PendingActions} color="warning" /></Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>Recent Orders</Typography>
            {stats.recentOrders && stats.recentOrders.length > 0 ? (
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Order ID</TableCell>
                      <TableCell>Customer</TableCell>
                      <TableCell>Amount</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Date</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {(stats?.recentOrders || []).map((order) => (
                      <TableRow key={order._id || order.id}>
                        <TableCell>{String(order._id || order.id).substring(0, 8)}...</TableCell>
                        <TableCell>{order.customerName || 'N/A'}</TableCell>
                        <TableCell>{formatCurrency(order.totalAmount || 0)}</TableCell>
                        <TableCell><Chip label={order.status || 'Pending'} color={getStatusColor(order.status)} size="small" /></TableCell>
                        <TableCell>{new Date(order.date || order.createdAt).toLocaleDateString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : (
              <Box textAlign="center" py={4}><Typography color="text.secondary">No recent orders</Typography></Box>
            )}
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 3, mb: 3 }}>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>Quick Actions</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={12}><Button fullWidth variant="contained" startIcon={<Inventory />} onClick={() => navigate('/admin/products')} sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', py: 1.5, textTransform: 'none', fontWeight: 600 }}>Manage Products</Button></Grid>
              <Grid item xs={12} sm={6} md={12}><Button fullWidth variant="contained" startIcon={<ShoppingCart />} onClick={() => navigate('/admin/orders')} sx={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', py: 1.5, textTransform: 'none', fontWeight: 600 }}>Manage Orders</Button></Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default AdminDashboard;

