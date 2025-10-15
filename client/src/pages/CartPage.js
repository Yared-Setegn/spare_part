import React from "react"; 
import { useNavigate } from "react-router-dom";
import {
  Typography,
  Container,
  Box,
  Button,
  Divider,
  IconButton,
  CardMedia,
  Paper,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

const CartPage = ({ cart, setCart }) => {
  const navigate = useNavigate();

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item._id !== id));
  };

  const updateQuantity = (id, change) => {
    setCart((prev) =>
      prev.map((item) =>
        item._id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    // Navigate to OrderPage and pass cart data and total
    navigate("/order", { state: { cart, total } });
  };

  return (
    <Container sx={{ mt: 6, mb: 8 }}>
      <Typography
        variant="h4"
        gutterBottom
        sx={{
          fontWeight: 700,
          mb: 4,
          background: "linear-gradient(90deg, #FF512F, #DD2476)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        🛍️ Your Cart
      </Typography>

      {cart.length === 0 ? (
        <Typography variant="h6" color="text.secondary" align="center">
          Your cart is empty.
        </Typography>
      ) : (
        <Box display="flex" flexDirection="column" gap={3}>
          {cart.map((item) => (
            <Paper
              key={item._id}
              elevation={3}
              sx={{
                p: 2,
                display: "flex",
                alignItems: "center",
                borderRadius: 3,
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 12px 24px rgba(0,0,0,0.15)",
                },
                backgroundColor: "#fafafa",
              }}
            >
              <CardMedia
                component="img"
                image={item.imageUrl || "https://via.placeholder.com/80"}
                alt={item.name}
                sx={{
                  width: 80,
                  height: 80,
                  borderRadius: 2,
                  objectFit: "cover",
                  mr: 3,
                }}
              />

              <Box flex={2}>
                <Typography variant="subtitle1" fontWeight={600}>
                  {item.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.category}
                </Typography>
              </Box>

              <Typography flex={1} fontWeight={600}>
                Br {item.price}
              </Typography>

              <Box
                flex={1}
                display="flex"
                alignItems="center"
                justifyContent="center"
                gap={1}
              >
                <IconButton
                  color="primary"
                  onClick={() => updateQuantity(item._id, -1)}
                  size="small"
                >
                  <RemoveIcon />
                </IconButton>
                <Typography>{item.quantity}</Typography>
                <IconButton
                  color="primary"
                  onClick={() => updateQuantity(item._id, 1)}
                  size="small"
                >
                  <AddIcon />
                </IconButton>
              </Box>

              <IconButton color="error" onClick={() => removeItem(item._id)}>
                <DeleteIcon />
              </IconButton>
            </Paper>
          ))}

          <Divider sx={{ my: 2 }} />

          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            flexWrap="wrap"
          >
            <Typography variant="h6" fontWeight={700}>
              Total: Br {total.toFixed(2)}
            </Typography>

            <Button
              onClick={handleCheckout}
              variant="contained"
              sx={{
                py: 1.5,
                px: 4,
                fontWeight: 600,
                background: "linear-gradient(90deg, #FF512F, #DD2476)",
                "&:hover": {
                  background: "linear-gradient(90deg, #DD2476, #FF512F)",
                  transform: "translateY(-2px)",
                },
              }}
            >
              Proceed to Checkout
            </Button>
          </Box>
        </Box>
      )}
    </Container>
  );
};

export default CartPage;
