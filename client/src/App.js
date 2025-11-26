import React, { useEffect, useState } from "react";
import ManageProductsPage from "./pages/ManageProductsPage";
import ManageOrdersPage from "./pages/ManageOrdersPage";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import api from "./services/api";
import OrderPage from "./pages/OrderPage";
import UltimateOrderPage from "./pages/UltimateOrderPage";
import AdminPage from "./pages/AdminPage";
import EnhancedAdminDashboard from "./pages/EnhancedAdminDashboard";
import AdminLoginPage from "./pages/AdminLoginPage";
import CartPage from "./pages/CartPage";
import HomePage from "./pages/HomePage";
import RegisterPage from "./pages/RegisterPage";
import Footer from "./components/Footer";
import ThemeControls from "./components/ThemeControls";
import { ThemeProvider } from "./contexts/ThemeContext";
import "./theme.css";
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
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import HomeIcon from "@mui/icons-material/Home";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import CloseIcon from "@mui/icons-material/Close";
import ChatIcon from '@mui/icons-material/Chat';
import LiveChatWidget from './components/LiveChatWidget';
import MuiAlert from "@mui/material/Alert";
import AnimatedMenuIcon from "./components/AnimatedMenuIcon";
import "./styles.css";

const Alert = React.forwardRef((props, ref) => (
  <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />
));

// ✅ Old HomePage (keeping for reference, will be replaced)
const HomePageOld = ({ products, loading, addToCart }) => {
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
      </Typography>
      <Typography variant="subtitle1" align="center" className="subtitle" sx={{ mb: 4, color: '#4a5568', fontSize: '1.1rem' }}>
        Premium Quality Automotive Components • Trusted by Thousands
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Paper className="paper-about paper-section" sx={{ height: '100%' }}>
            <Typography variant="h4" gutterBottom sx={{ 
              fontWeight: 800,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 2
            }}>
          About Us
        </Typography>
            <Typography variant="body1" sx={{ color: '#4a5568', lineHeight: 1.8, fontSize: '1.05rem' }}>
          We deliver premium-quality automotive components to keep your vehicles running smoothly.
              Our parts are precision-engineered and trusted by thousands of customers worldwide.
        </Typography>
      </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper className="paper-contact paper-section" sx={{ height: '100%' }}>
            <Typography variant="h4" gutterBottom sx={{ 
              fontWeight: 800,
              background: 'linear-gradient(135deg, #f093fb 0%, #4facfe 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 2
            }}>
          Contact Us
        </Typography>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={6}>
                <Button 
                  variant="contained" 
                  fullWidth
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    py: 1.5,
                    borderRadius: 2,
                    fontWeight: 600,
                    textTransform: 'none',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
                    }
                  }}
                >
                  📧 Email Us
            </Button>
          </Grid>
              <Grid item xs={12} sm={6}>
                <Button 
                  variant="outlined" 
                  fullWidth
                  sx={{
                    borderColor: '#667eea',
                    color: '#667eea',
                    py: 1.5,
                    borderRadius: 2,
                    fontWeight: 600,
                    textTransform: 'none',
                    borderWidth: 2,
                    '&:hover': {
                      borderWidth: 2,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      transform: 'translateY(-2px)',
                    }
                  }}
                >
                  📞 Call Us (09180000)
            </Button>
          </Grid>
        </Grid>
      </Paper>
        </Grid>
      </Grid>

      <Box 
        display="flex" 
        justifyContent="flex-end" 
        mb={3} 
        alignItems="center"
        sx={{
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(10px)',
          padding: '0.75rem 1.5rem',
          borderRadius: 3,
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
          width: 'fit-content',
          marginLeft: 'auto'
        }}
      >
        <Typography variant="body1" sx={{ mr: 1.5, fontWeight: 600, color: '#2d3748' }}>
          Currency:
        </Typography>
        <Select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          size="small"
          sx={{ 
            backgroundColor: "#fff", 
            borderRadius: 2,
            minWidth: 120,
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: '#667eea',
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#764ba2',
            }
          }}
        >
          <MenuItem value="ETB">Birr (ETB)</MenuItem>
          <MenuItem value="USD">USD ($)</MenuItem>
        </Select>
      </Box>

      <Typography 
        variant="h5" 
        gutterBottom 
        className="section-header"
        sx={{
          fontSize: '2rem',
          fontWeight: 800,
          mb: 3,
          mt: 2
        }}
      >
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

  const navLinks = [
    { name: "Home", icon: <HomeIcon />, path: "/" },
    { name: "Order", icon: <ShoppingBagIcon />, path: "/order" },
    { name: "Cart", icon: <ShoppingCartIcon />, path: "/cart" },
    { name: "Register", icon: <PersonAddIcon />, path: "/register" },
    { 
      name: "Admin", 
      icon: <AdminPanelSettingsIcon />, 
      path: localStorage.getItem('adminToken') ? "/admin" : "/admin/login"
    },
  ];

  // ✅ Fetch products
  const fetchProducts = async () => {
    setLoading(true);
    try {
      // Use central api instance which handles baseURL and errors
      const res = await api.get('/products?limit=1000');
      console.log('App.fetchProducts: /products response', res);
      const productsData = res.data && res.data.success ? res.data.data : (Array.isArray(res.data) ? res.data : []);
      console.log('App.fetchProducts: extracted products length', Array.isArray(productsData) ? productsData.length : typeof productsData);
      setProducts(productsData);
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
    <ThemeProvider>
    <Router>
      {/* AppBar and Drawer stay the same */}
      <AppBar position="sticky" className="appbar glass-navbar" elevation={0}>
        <Toolbar className="toolbar" sx={{ minHeight: { xs: '64px !important', md: '70px !important' } }}>
          <Typography 
            variant="h6" 
            className="logo-text"
            component={Link}
            to="/"
            sx={{ 
              textDecoration: 'none',
              fontSize: { xs: '1.2rem', sm: '1.4rem', md: '1.5rem' },
              fontWeight: 900,
            }}
          >
            🚗 Asfaw Spare Parts
          </Typography>
          <Box className="nav-links" sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
            {navLinks.map((link) => (
              <Button
                key={link.name}
                component={Link}
                to={link.path}
                startIcon={link.icon}
                sx={{
                  color: '#1a202c',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  textTransform: 'none',
                  px: 2.5,
                  py: 1.2,
                  borderRadius: 2,
                  border: '2px solid transparent',
                  '&:hover': {
                    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.15) 0%, rgba(118, 75, 162, 0.15) 100%)',
                    color: '#667eea',
                    transform: 'translateY(-2px)',
                    border: '2px solid rgba(102, 126, 234, 0.3)',
                    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.2)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                {link.name}
              </Button>
            ))}
            {/* Message button: opens live chat if registered, otherwise redirects to register */}
            <Button
              startIcon={<ChatIcon />}
              onClick={() => {
                const stored = localStorage.getItem('customerInfo');
                if (stored) {
                  window.dispatchEvent(new Event('openLiveChat'));
                } else {
                  // prompt registration
                  window.location.href = '/register';
                }
              }}
              sx={{
                color: '#1a202c',
                fontWeight: 700,
                fontSize: '0.95rem',
                textTransform: 'none',
                px: 2.5,
                py: 1.2,
                borderRadius: 2,
                border: '2px solid transparent',
                '&:hover': {
                  background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.15) 0%, rgba(118, 75, 162, 0.15) 100%)',
                  color: '#667eea',
                  transform: 'translateY(-2px)',
                  border: '2px solid rgba(102, 126, 234, 0.3)',
                  boxShadow: '0 4px 12px rgba(102, 126, 234, 0.2)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              Message
            </Button>
            <IconButton 
              component={Link} 
              to="/cart" 
              sx={{ 
                color: '#1a202c',
                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                ml: 1,
                border: '1px solid rgba(102, 126, 234, 0.2)',
                '&:hover': {
                  background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.2) 100%)',
                  transform: 'scale(1.1)',
                  boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              <Badge badgeContent={cart.length} color="error">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
          </Box>

          <Box className="mobile-menu" sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 1 }}>
            <IconButton 
              component={Link} 
              to="/cart"
              sx={{ 
                color: '#1a202c',
                '&:hover': {
                  background: 'rgba(102, 126, 234, 0.1)',
                  transform: 'scale(1.1)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              <Badge badgeContent={cart.length} color="error">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
            <AnimatedMenuIcon 
              onClick={toggleDrawer(true)}
              open={drawerOpen}
            />
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer 
        anchor="right" 
        open={drawerOpen} 
        onClose={toggleDrawer(false)}
        PaperProps={{
          sx: {
            width: 320,
            background: 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          }
        }}
      >
        <Box 
          className="drawer-box" 
          role="presentation"
          sx={{ pt: 2 }}
        >
          {/* Close Button */}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', pr: 2, mb: 1 }}>
            <IconButton
              onClick={toggleDrawer(false)}
              sx={{
                color: '#667eea',
                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.2) 100%)',
                  transform: 'rotate(90deg)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              <CloseIcon />
            </IconButton>
          </Box>

          <List>
            {navLinks.map((link) => (
              <ListItem key={link.name} disablePadding>
                <ListItemButton
                  component={Link}
                  to={link.path}
                  onClick={toggleDrawer(false)}
                  sx={{
                    mx: 1,
                    mb: 0.5,
                    borderRadius: 2,
                    '&:hover': {
                      background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.15) 0%, rgba(118, 75, 162, 0.15) 100%)',
                      transform: 'translateX(8px)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  <Box sx={{ mr: 2, color: '#667eea', display: 'flex', alignItems: 'center' }}>
                    {link.icon}
                  </Box>
                  <ListItemText 
                    primary={link.name}
                    primaryTypographyProps={{
                      fontWeight: 600,
                      color: '#2d3748',
                      fontSize: '1.05rem',
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>

      <Routes>
        <Route
          path="/"
          element={<HomePage addToCart={addToCart} cart={cart} />}
        />
        <Route path="/order" element={<UltimateOrderPage />} />
        <Route path="/cart" element={<CartPage cart={cart} setCart={setCart} />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<EnhancedAdminDashboard />} />
        <Route path="/admin/old" element={<AdminPage />} />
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

      {/* Footer with Social Media */}
      <Footer />
      <LiveChatWidget />
      <ThemeControls />
    </Router>
    </ThemeProvider>
  );
}


export default App;
