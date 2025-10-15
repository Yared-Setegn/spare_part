import axios from "axios";
import React, { useState, useEffect } from "react";
import {
  Typography,
  Container,
  TextField,
  Button,
  Grid,
  Paper,
  Box,
  CardMedia,
  Divider,
  IconButton,
  CircularProgress,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";

const OrderPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { cart: initialCart = [], currency = "ETB", exchangeRate = 0.018, product } =
    location.state || {};

  const [cart, setCart] = useState(
    initialCart.length > 0
      ? initialCart
      : product
      ? [{ ...product, quantity: 1 }]
      : []
  );

  const [form, setForm] = useState({
    customerName: "",
    email: "",
    address: "",
  });

  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const sum = cart.reduce(
      (acc, item) =>
        acc + (currency === "USD" ? item.price * exchangeRate : item.price) * item.quantity,
      0
    );
    setTotal(sum.toFixed(2));
  }, [cart, currency, exchangeRate]);

  const updateQuantity = (index, change) => {
    setCart((prev) =>
      prev.map((item, i) =>
        i === index
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("⚠️ No products selected!");
      return;
    }

    setLoading(true);

    const products = cart.map((item) => {
      const imageUrl = item.imageUrl?.startsWith("http")
        ? item.imageUrl
        : `http://localhost:5000/${item.imageUrl?.replace(/^\/+/, "")}`;

      return {
        name: item.name,
        quantity: item.quantity || 1,
        price: Number(item.price),
        image: imageUrl,
      };
    });

    const orderData = {
      customerName: form.customerName,
      email: form.email,
      products,
      address: form.address,
    };

    try {
      await axios.post("http://localhost:5000/api/orders", orderData);
      alert("✅ Order submitted successfully!");
      setForm({ customerName: "", email: "", address: "" });
      navigate("/manage-orders");
    } catch (err) {
      console.error("❌ Failed to submit order:", err);
      alert("❌ Failed to submit order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!cart.length) {
    return (
      <Container sx={{ mt: 8, textAlign: "center" }}>
        <Typography variant="h5" color="error" gutterBottom>
          ⚠️ No products selected for ordering.
        </Typography>
        <Button
          variant="contained"
          onClick={() => navigate("/")}
          sx={{
            mt: 2,
            px: 4,
            py: 1,
            fontSize: "1rem",
            fontWeight: 600,
            background: "linear-gradient(90deg, #43A047, #66BB6A)",
            borderRadius: 3,
            "&:hover": { background: "linear-gradient(90deg, #2E7D32, #57A65A)" },
          }}
        >
          Go Back to Products
        </Button>
      </Container>
    );
  }

  return (
    <Box
      sx={{
        background:
          "linear-gradient(135deg, #E0F7FA 0%, #E8F5E9 50%, #F1F8E9 100%)",
        minHeight: "100vh",
        py: 6,
      }}
    >
      <Container>
        <Typography
          variant="h3"
          align="center"
          sx={{
            fontWeight: 800,
            letterSpacing: 1,
            background: "linear-gradient(90deg, #388E3C, #81C784)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            mb: 5,
          }}
        >
          <ShoppingBagIcon sx={{ mr: 1, fontSize: 40 }} />
          Checkout
        </Typography>

        <Paper
          elevation={10}
          sx={{
            p: 5,
            maxWidth: 1100,
            margin: "auto",
            borderRadius: 5,
            backdropFilter: "blur(12px)",
            background: "rgba(255, 255, 255, 0.75)",
            boxShadow: "0 25px 50px rgba(0, 0, 0, 0.1)",
            transition: "transform 0.3s",
            "&:hover": { transform: "scale(1.01)" },
          }}
        >
          <Grid container spacing={5}>
            {/* 🧾 Order Summary */}
            <Grid item xs={12} md={5}>
              <Typography variant="h5" fontWeight={700} mb={3}>
                🛍️ Your Items
              </Typography>

              {cart.map((item, index) => {
                const imageUrl = item.imageUrl?.startsWith("http")
                  ? item.imageUrl
                  : `http://localhost:5000/${item.imageUrl?.replace(/^\/+/, "")}`;

                return (
                  <Paper
                    key={index}
                    sx={{
                      p: 2,
                      mb: 2,
                      borderRadius: 4,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 2,
                      boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
                      background:
                        "linear-gradient(145deg, #FFFFFF 0%, #F8FBF8 100%)",
                      transition: "0.3s",
                      "&:hover": {
                        transform: "scale(1.02)",
                        boxShadow: "0 12px 25px rgba(0,0,0,0.15)",
                      },
                    }}
                  >
                    <CardMedia
                      component="img"
                      image={imageUrl}
                      alt={item.name}
                      sx={{
                        width: 80,
                        height: 80,
                        borderRadius: 3,
                        objectFit: "cover",
                        border: "2px solid #66BB6A",
                      }}
                    />
                    <Box flex={1}>
                      <Typography fontWeight={700} color="text.primary">
                        {item.name}
                      </Typography>
                      <Typography color="text.secondary" fontSize={14}>
                        {item.category}
                      </Typography>
                      <Typography fontWeight={600} color="#2E7D32" mt={0.5}>
                        {currency === "ETB" ? "Br " : "$"}
                        {(currency === "USD"
                          ? item.price * exchangeRate
                          : item.price
                        ).toFixed(2)}
                      </Typography>
                    </Box>

                    {/* ➕➖ Quantity Controls */}
                    <Box display="flex" alignItems="center" gap={1}>
                      <IconButton
                        onClick={() => updateQuantity(index, -1)}
                        sx={{
                          background: "#E8F5E9",
                          "&:hover": { background: "#C8E6C9" },
                        }}
                      >
                        <RemoveIcon />
                      </IconButton>
                      <Typography
                        fontWeight={700}
                        sx={{ minWidth: 20, textAlign: "center" }}
                      >
                        {item.quantity}
                      </Typography>
                      <IconButton
                        onClick={() => updateQuantity(index, 1)}
                        sx={{
                          background: "#E8F5E9",
                          "&:hover": { background: "#C8E6C9" },
                        }}
                      >
                        <AddIcon />
                      </IconButton>
                    </Box>
                  </Paper>
                );
              })}

              <Divider sx={{ my: 2 }} />
              <Typography
                variant="h6"
                fontWeight={800}
                textAlign="right"
                color="#2E7D32"
              >
                Total: {currency === "ETB" ? "Br " : "$"} {total}
              </Typography>
            </Grid>

            {/* 📦 Customer Details */}
            <Grid item xs={12} md={7}>
              <Typography variant="h5" fontWeight={700} mb={3}>
                🚚 Shipping Information
              </Typography>

              <form onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Full Name"
                      fullWidth
                      variant="outlined"
                      value={form.customerName}
                      onChange={(e) =>
                        setForm({ ...form, customerName: e.target.value })
                      }
                      required
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Email Address"
                      type="email"
                      fullWidth
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      required
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      label="Shipping Address"
                      fullWidth
                      multiline
                      minRows={3}
                      value={form.address}
                      onChange={(e) =>
                        setForm({ ...form, address: e.target.value })
                      }
                      required
                    />
                  </Grid>

                  <Grid item xs={12} textAlign="center" mt={2}>
                    <Button
                      type="submit"
                      variant="contained"
                      disabled={loading}
                      sx={{
                        px: 7,
                        py: 1.8,
                        borderRadius: 4,
                        fontWeight: 700,
                        fontSize: "1.2rem",
                        letterSpacing: 0.5,
                        background:
                          "linear-gradient(90deg, #43A047, #66BB6A, #81C784)",
                        color: "#fff",
                        boxShadow: "0 10px 25px rgba(67,160,71,0.3)",
                        transition: "0.3s",
                        "&:hover": {
                          background:
                            "linear-gradient(90deg, #388E3C, #5DBA54)",
                          transform: "translateY(-3px)",
                          boxShadow: "0 12px 30px rgba(67,160,71,0.4)",
                        },
                      }}
                    >
                      {loading ? (
                        <CircularProgress size={28} color="inherit" />
                      ) : (
                        "Place Order"
                      )}
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default OrderPage;
