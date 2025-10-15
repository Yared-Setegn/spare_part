import React, { useEffect, useState } from "react";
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
import axios from "axios";

const ManageOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/orders");
      setOrders(res.data);
    } catch (err) {
      console.error("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/orders/${id}`, { status });
      fetchOrders();
    } catch (err) {
      console.error("Error updating order:", err);
    }
  };

  const handleDeleteOrder = async (id) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      try {
        await axios.delete(`http://localhost:5000/api/orders/${id}`);
        fetchOrders();
      } catch (err) {
        console.error("Error deleting order:", err);
      }
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <Container sx={{ mt: 4, mb: 8 }}>
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{
          fontWeight: 700,
          background: "linear-gradient(90deg, #4CAF50, #66BB6A)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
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
          {orders.map((order) => (
            <Grid item xs={12} md={6} key={order._id}>
              <Paper
                sx={{
                  p: 3,
                  borderRadius: 4,
                  boxShadow: "0 15px 35px rgba(0,0,0,0.15)",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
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
                    {order.products.map((item, index) => {
                      const imageUrl = item.image?.startsWith("http")
                        ? item.image
                        : `http://localhost:5000/${item.image?.replace(/^\/+/, "")}`;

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
                          {item.image && (
                            <img
                              src={imageUrl}
                              alt={item.name}
                              width={80}
                              height={80}
                              style={{ objectFit: "cover", borderRadius: 6 }}
                              onError={(e) => (e.target.style.display = "none")}
                            />
                          )}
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
                        ? "linear-gradient(90deg, #43a047, #66bb6a)"
                        : order.status === "Shipped"
                        ? "linear-gradient(90deg, #1976d2, #42a5f5)"
                        : "linear-gradient(90deg, #fbc02d, #ffee58)",
                      color: "#fff",
                      fontWeight: 600,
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
                    color="info"
                    variant="contained"
                    size="small"
                  >
                    Mark Shipped
                  </Button>
                  <Button
                    onClick={() => handleUpdateStatus(order._id, "Completed")}
                    color="success"
                    variant="contained"
                    size="small"
                  >
                    Mark Completed
                  </Button>
                  <Button
                    onClick={() => handleDeleteOrder(order._id)}
                    color="error"
                    variant="contained"
                    size="small"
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
