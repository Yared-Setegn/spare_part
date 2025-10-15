import React, { useEffect, useState } from "react";
import ManageProductsPage from "./pages/ManageProductsPage";
import ManageOrdersPage from "./pages/ManageOrdersPage";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import OrderPage from "./pages/OrderPage";
import AdminPage from "./pages/AdminPage";
import CartPage from "./pages/CartPage";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Button,
  Grid,
  CircularProgress,
  Snackbar,
  Card,
  CardContent,
  CardMedia,
  Paper,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  MenuItem,
  Select,
  Badge,
  Fade,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import MuiAlert from "@mui/material/Alert";
import "./styles.css";

const Alert = React.forwardRef((props, ref) => (
  <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />
));

// ✅ HomePage
const HomePage = ({ products, loading, addToCart }) => {
  const [currency, setCurrency] = useState("ETB");
  const exchangeRate = 0.018;
  const navigate = useNavigate();

  const convertPrice = (price) => {
    if (currency === "USD") return (price * exchangeRate).toFixed(2);
    return price.toFixed(2);
  };

  return (
    <Container className="container">
      <Typography variant="h3" align="center" className="animated-title">
        🧩 Asfaw Spare Parts 
      </Typography >
      <Typography variant="subtitle1" align="center" className="subtitle">

        
        


      </Typography>

      <Paper className="paper-about paper-section">
        <Typography variant="h4" color="primary" gutterBottom>
          About Us
        </Typography>
        <Typography>
          We deliver premium-quality automotive components to keep your vehicles running smoothly.
          Our parts are precision-engineered and trusted by thousands of customers.
        </Typography>
      </Paper>

      <Paper className="paper-contact paper-section">
        <Typography variant="h4" color="secondary" gutterBottom>
          Contact Us
        </Typography>
        <Grid container spacing={2}>
          <Grid item>
            <Button variant="contained" color="secondary" className="contact-btn">
              Email Us
            </Button>
          </Grid>
          <Grid item>
            <Button variant="outlined" color="secondary" className="contact-btn">
              Call Us (09180000)
            </Button>
          </Grid>
        </Grid>
      </Paper>

      <Box display="flex" justifyContent="flex-end" mb={2} alignItems="center">
        <Typography variant="body1" sx={{ mr: 1 }}>Currency:</Typography>
        <Select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          size="small"
          sx={{ backgroundColor: "#fff", borderRadius: 2 }}
        >
          <MenuItem value="ETB">Birr (ETB)</MenuItem>
          <MenuItem value="USD">USD ($)</MenuItem>
        </Select>
      </Box>

      <Typography variant="h5" gutterBottom className="section-header">
        Available Products
      </Typography>

      {loading ? (
        <Box textAlign="center" mt={4}>
          <CircularProgress color="primary" />
        </Box>
      ) : (
        <div className="products-grid">
          {products.map((p, index) => (
            <Fade in={true} timeout={400 + index * 100} key={p._id}>
              <Card className="product-card">
                {p.imageUrl ? (
                  <CardMedia
                    className="product-image"
                    component="img"
                    image={p.imageUrl}
                    alt={p.name}
                  />
                ) : (
                  <Box className="product-image">No Image</Box>
                )}
                <CardContent className="product-content">
                  <Typography variant="h6">{p.name}</Typography>
                  <Typography variant="body2" color="text.secondary">{p.category}</Typography>
                  <Typography variant="body1" color="primary" fontWeight={700}>
                    {currency === "ETB" ? "Br " : "$"}{convertPrice(Number(p.price))}
                  </Typography>

                  <div className="button-group">
                    <Button
                      className="cart-btn"
                      variant="contained"
                      color="secondary"
                      onClick={() => addToCart(p)}
                    >
                      Add to cart
                    </Button>

                    <Button
                      className="order-btn"
                      variant="outlined"
                      color="primary"
                      onClick={() =>
                        navigate("/order", {
                          state: { product: p, currency, exchangeRate },
                        })
                      }
                    >
                      Order
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Fade>
          ))}
        </div>
      )}
    </Container>
  );
};

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("cart")) || []);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [refreshProducts, setRefreshProducts] = useState(false); // NEW

  const navLinks = ["Home", "Order", "Cart", "Admin"];

  // ✅ Fetch products
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await axios.get("/api/products");
      setProducts(res.data);
    } catch {
      setError("Failed to fetch products.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch on mount **and** whenever refreshProducts changes
  useEffect(() => {
    fetchProducts();
  }, [refreshProducts]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item._id === product._id);
      return existing
        ? prev.map((item) =>
            item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
          )
        : [...prev, { ...product, quantity: 1 }];
    });
    setSuccess(true);
  };

  const handleClose = () => {
    setError(null);
    setSuccess(false);
  };

  const toggleDrawer = (open) => () => setDrawerOpen(open);

  // ✅ Function to trigger refresh from child components
  const triggerRefresh = () => setRefreshProducts((prev) => !prev);

  return (
    <Router>
      {/* AppBar and Drawer stay the same */}
      <AppBar position="sticky" className="appbar glass-navbar">
        <Toolbar className="toolbar">
          <Typography variant="h6" className="logo-text">🚗 Asfaw Spare Parts</Typography>
          <Box className="nav-links">
            {navLinks.map((link) => (
              <Button
                key={link}
                color="inherit"
                component={Link}
                to={link === "Home" ? "/" : `/${link.toLowerCase()}`}
              >
                {link}
              </Button>
            ))}
            <IconButton component={Link} to="/cart" color="inherit">
              <Badge badgeContent={cart.length} color="error">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
          </Box>

          <Box className="mobile-menu">
            <IconButton color="inherit" edge="end" onClick={toggleDrawer(true)}>
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer(false)}>
        <Box className="drawer-box" role="presentation" onClick={toggleDrawer(false)}>
          <List>
            {navLinks.map((text) => (
              <ListItem key={text} disablePadding>
                <ListItemButton
                  component={Link}
                  to={text === "Home" ? "/" : `/${text.toLowerCase()}`}
                >
                  <ListItemText primary={text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>

      <Routes>
        <Route
          path="/"
          element={<HomePage products={products} loading={loading} addToCart={addToCart} />}
        />
        <Route path="/order" element={<OrderPage />} />
        <Route path="/cart" element={<CartPage cart={cart} setCart={setCart} />} />
        <Route path="/admin" element={<AdminPage />} />
        {/* Pass triggerRefresh to admin pages */}
      <Route
  path="/admin/products"
  element={<ManageProductsPage products={products} setProducts={setProducts} />}
/>


        <Route path="/admin/orders" element={<ManageOrdersPage />} />
      </Routes>

      <Snackbar open={Boolean(error)} autoHideDuration={6000} onClose={handleClose}>
        <Alert severity="error">{error}</Alert>
      </Snackbar>
      <Snackbar open={success} autoHideDuration={3000} onClose={handleClose}>
        <Alert severity="success">Added to cart!</Alert>
      </Snackbar>
    </Router>
  );
}


export default App;
