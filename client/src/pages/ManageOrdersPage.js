import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Typography,
  Paper,
  Grid,
  Button,
  Box,
  Chip,
  CircularProgress,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import api from "../services/api";

const ManageOrdersPage = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders");
      const ordersData = res.data && res.data.success ? res.data.data : (Array.isArray(res.data) ? res.data : []);
      setOrders(ordersData);
    } catch (err) {
      console.error("Error fetching orders:", err);
      alert("Failed to fetch orders. Please check if you're logged in as admin.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}`, { status });
      fetchOrders();
    } catch (err) {
      console.error("Error updating order:", err);
      alert("Failed to update order status. Please check console for details.");
    }
  };

  const handleDeleteOrder = async (id) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      try {
        await api.delete(`/orders/${id}`);
        fetchOrders();
      } catch (err) {
        console.error("Error deleting order:", err);
        alert("Failed to delete order. Please check console for details.");
      }
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <Container sx={{ mt: 10, mb: 8 }}>
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={3}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/admin')}
          sx={{
            color: '#667eea',
            fontWeight: 600,
            '&:hover': {
              background: 'rgba(102, 126, 234, 0.1)',
            }
          }}
        >
          Back to Dashboard
        </Button>
      </Box>
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{
          fontWeight: 900,
          fontSize: "2.5rem",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          mb: 4,
        }}
      >
        📦 Manage Orders
      </Typography>

      {loading ? (
        <Box display="flex" justifyContent="center" mt={5}>
          <CircularProgress />
        </Box>
      ) : orders.length === 0 ? (
        <Typography align="center" width="100%" color="text.secondary">
          No orders found.
        </Typography>
      ) : (
        <Grid container spacing={4}>
          {(orders || []).map((order) => (
            <Grid item xs={12} md={6} key={order._id}>
              <Paper
                sx={{
                  p: 3,
                  borderRadius: 4,
                  boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.2)",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  background: "rgba(255, 255, 255, 0.95)",
                  backdropFilter: "blur(20px) saturate(180%)",
                  border: "1px solid rgba(255, 255, 255, 0.3)",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 20px 60px 0 rgba(102, 126, 234, 0.3)",
                  },
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Customer: {order.customerName}
                </Typography>
                <Typography color="text.secondary">Email: {order.email}</Typography>
                <Typography>Address: {order.address}</Typography>
                <Typography>
                  Date: {new Date(order.date).toLocaleString()}
                </Typography>

                <Typography sx={{ mt: 2, fontWeight: 600 }}>Products:</Typography>
                {order.products && order.products.length > 0 ? (
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 1,
                      mt: 1,
                    }}
                  >
                    {(order.products || []).map((item, index) => {
                      // Handle image URL properly
                      let imageUrl = item.image || item.imageUrl || 'https://via.placeholder.com/80';
                      if (imageUrl && !imageUrl.startsWith('http')) {
                        // Remove leading slashes and construct proper URL
                        const cleanPath = imageUrl.replace(/^\/+/, '');
                        const baseURL = api.defaults.baseURL.replace('/api', '');
                        imageUrl = `${baseURL}/${cleanPath}`;
                      }

                      return (
                        <Paper
                          key={index}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                            p: 1,
                            borderRadius: 2,
                            backgroundColor: "#fafafa",
                            transition: "0.3s",
                            "&:hover": {
                              transform: "scale(1.02)",
                              boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                            },
                          }}
                        >
                          <img
                            src={imageUrl}
                            alt={item.name}
                            width={80}
                            height={80}
                            style={{ objectFit: "cover", borderRadius: 6 }}
                            onError={(e) => {
                              e.target.src = 'https://via.placeholder.com/80?text=No+Image';
                            }}
                          />
                          <Box>
                            <Typography fontWeight={600}>{item.name}</Typography>
                            <Typography>Qty: {item.quantity}</Typography>
                            <Typography>Price: ${item.price}</Typography>
                          </Box>
                        </Paper>
                      );
                    })}
                  </Box>
                ) : (
                  <Typography>No products in this order.</Typography>
                )}

                <Typography sx={{ mt: 2, fontWeight: 700 }}>
                  Total: $
                  {order.products
                    ? order.products
                        .reduce((sum, item) => sum + item.price * item.quantity, 0)
                        .toFixed(2)
                    : "0.00"}
                </Typography>

                <Typography sx={{ mt: 2 }}>
                  Status:{" "}
                  <Chip
                    label={order.status || "Pending"}
                    sx={{
                      background: order.status === "Completed"
                        ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                        : order.status === "Shipped"
                        ? "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
                        : "linear-gradient(135deg, #fbc02d 0%, #ffee58 100%)",
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: "0.9rem",
                      boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                    }}
                  />
                </Typography>

                <Box
                  sx={{
                    mt: 3,
                    display: "flex",
                    gap: 1,
                    flexWrap: "wrap",
                    justifyContent: "flex-start",
                  }}
                >
                  <Button
                    onClick={() => handleUpdateStatus(order._id, "Shipped")}
                    variant="contained"
                    size="small"
                    sx={{
                      background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                      color: "white",
                      fontWeight: 600,
                      textTransform: "none",
                      borderRadius: 2,
                      "&:hover": {
                        transform: "translateY(-2px)",
                        boxShadow: "0 4px 15px rgba(79, 172, 254, 0.4)",
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    Mark Shipped
                  </Button>
                  <Button
                    onClick={() => handleUpdateStatus(order._id, "Completed")}
                    variant="contained"
                    size="small"
                    sx={{
                      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      color: "white",
                      fontWeight: 600,
                      textTransform: "none",
                      borderRadius: 2,
                      "&:hover": {
                        transform: "translateY(-2px)",
                        boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    Mark Completed
                  </Button>
                  <Button
                    onClick={() => handleDeleteOrder(order._id)}
                    variant="contained"
                    size="small"
                    sx={{
                      background: "linear-gradient(135deg, #e53e3e 0%, #fc8181 100%)",
                      color: "white",
                      fontWeight: 600,
                      textTransform: "none",
                      borderRadius: 2,
                      "&:hover": {
                        transform: "translateY(-2px)",
                        boxShadow: "0 4px 15px rgba(229, 62, 62, 0.4)",
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    Delete
                  </Button>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default ManageOrdersPage;
