import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Grid,
  Paper,
  Box,
  Avatar,
  Button,
  TextField,
  InputAdornment,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Card,
  CardContent,
  CardMedia,
  Chip,
  CircularProgress,
  Fade,
  IconButton,
  Badge,
  Tooltip,
  Zoom,
  Fab,
  Autocomplete,
  Tabs,
  Tab,
  Rating,
} from '@mui/material';
import {
  Search,
  FilterList,
  ShoppingCart,
  LocalOffer,
  Star,
  TrendingUp,
  Favorite,
  FavoriteBorder,
  Visibility,
  Share,
  DarkMode,
  LightMode,
  ArrowUpward,
  Clear,
} from '@mui/icons-material';
import axios from 'axios';
import api from '../services/api';
import { useTheme } from '../contexts/ThemeContext';
import ProductQuickView from '../components/ProductQuickView';
import FeaturedCarousel from '../components/FeaturedCarousel';
import { ProductGridSkeleton } from '../components/SkeletonLoader';
import Toast from '../components/Toast';
import HeroSection from '../components/HeroSection';
import AboutContactSection from '../components/AboutContactSection';
import ProductImage from '../components/ProductImage';
import ProductBadge from '../components/ProductBadge';
import StatsCounter from '../components/StatsCounter';
import ProductComparison from '../components/ProductComparison';
import LiveChatWidget from '../components/LiveChatWidget';
import SocialProof from '../components/SocialProof';
import ProductRating from '../components/ProductRating';
import VoiceSearch from '../components/VoiceSearch';
import RecentlyViewed from '../components/RecentlyViewed';
import NewsletterSubscription from '../components/NewsletterSubscription';
import ProductRecommendations from '../components/ProductRecommendations';
import ParticlesBackground from '../components/ParticlesBackground';
import Product3DCard from '../components/Product3DCard';
import TestimonialsCarousel from '../components/TestimonialsCarousel';
import FloatingActionMenu from '../components/FloatingActionMenu';
import AnimatedStatsSection from '../components/AnimatedStatsSection';
import OwnerProfileSection from '../components/OwnerProfileSection';
import ScrollProgressBar from '../components/ScrollProgressBar';
import CursorFollower from '../components/CursorFollower';
import LoadingScreen from '../components/LoadingScreen';
import BackToTopButton from '../components/BackToTopButton';
import SectionDivider from '../components/SectionDivider';
import AnimatedCar from '../components/AnimatedCar';

const HomePage = ({ addToCart, cart = [] }) => {
  const navigate = useNavigate();
  let darkMode = false;
  let toggleDarkMode = () => {};
  
  try {
    const theme = useTheme();
    darkMode = theme?.darkMode || false;
    toggleDarkMode = theme?.toggleDarkMode || (() => {});
  } catch (error) {
    console.error('Error accessing theme context:', error);
  }
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [currency, setCurrency] = useState('ETB');
  const [categories, setCategories] = useState([]);
  const [ownerProfile, setOwnerProfile] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [toast, setToast] = useState({ open: false, message: '', type: 'success' });
  const [viewMode, setViewMode] = useState('grid'); // grid or list
  const [visibleCount, setVisibleCount] = useState(10); // Show 10 products initially
  const [loadingMore, setLoadingMore] = useState(false);
  const [compareProducts, setCompareProducts] = useState([]);
  const [showComparison, setShowComparison] = useState(false);
  const exchangeRate = 0.018;

  const fetchOwnerProfile = async () => {
    try {
      const res = await api.get('/auth/me');
      if (res.data && res.data.success) {
        setOwnerProfile(res.data.data);
      }
    } catch (err) {
      // silently ignore if not available
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
    fetchOwnerProfile();
    
    // Scroll to top button visibility
    const handleScrollTop = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScrollTop);
    return () => window.removeEventListener('scroll', handleScrollTop);
  }, []);


  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/products?limit=1000');
      console.log('HomePage: /products response:', response);
      const data = response.data.success ? response.data.data : (Array.isArray(response.data) ? response.data : []);
      console.log('HomePage: extracted products count:', Array.isArray(data) ? data.length : typeof data, data && data.slice ? data.slice(0,3) : data);
      setProducts(data || []);
    } catch (error) {
      console.error('Error fetching products:', error);
      // Fallback strategy: try direct fetch to multiple local ports
      const ports = [5000, 5001, 5002, 5003];
      let got = false;
      for (const port of ports) {
        try {
          const url = `http://localhost:${port}/api/products`;
          const res = await fetch(url, { method: 'GET' });
          if (!res.ok) throw new Error(`Status ${res.status}`);
          const json = await res.json();
          const list = json?.data || (Array.isArray(json) ? json : []);
          setProducts(Array.isArray(list) ? list : []);
          console.info('HomePage: fallback success from', url);
          got = true;
          break;
        } catch (err) {
          console.warn('HomePage fallback failed for port', port, err.message || err);
        }
      }
      if (!got) {
        setProducts([]);
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await api.get('/products/categories');
      const data = response.data.success ? response.data.data : [];
      setCategories(data);
    } catch (error) {
      const uniqueCategories = [...new Set((products || []).map(p => p.category))];
      setCategories(uniqueCategories);
    }
  };

  const convertPrice = (price) => {
    if (currency === 'USD') return (price * exchangeRate).toFixed(2);
    return price.toFixed(2);
  };

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products;

    if (searchTerm) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    switch (sortBy) {
      case 'price-low':
        filtered = [...filtered].sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered = [...filtered].sort((a, b) => b.price - a.price);
        break;
      case 'name':
        filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'popular':
        filtered = [...filtered].sort((a, b) => (b.views || 0) - (a.views || 0));
        break;
      case 'newest':
      default:
        filtered = [...filtered].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
        break;
    }

    return filtered;
  }, [products, searchTerm, selectedCategory, sortBy]);

  // Separate useEffect for infinite scroll (after filteredAndSortedProducts is defined)
  useEffect(() => {
    if (!filteredAndSortedProducts || filteredAndSortedProducts.length === 0) return;
    
    const handleInfiniteScroll = () => {
      try {
        // Infinite scroll: Load more when near bottom
        if (
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 300 &&
          !loadingMore &&
          visibleCount < filteredAndSortedProducts.length
        ) {
          setLoadingMore(true);
          // Simulate loading delay for smooth UX
          setTimeout(() => {
            setVisibleCount(prev => Math.min(prev + 10, filteredAndSortedProducts.length));
            setLoadingMore(false);
          }, 500);
        }
      } catch (err) {
        console.error('Scroll handler error:', err);
      }
    };
    
    window.addEventListener('scroll', handleInfiniteScroll);
    return () => window.removeEventListener('scroll', handleInfiniteScroll);
  }, [filteredAndSortedProducts.length, visibleCount, loadingMore]);

  // Ensure products are visible when they load (after filteredAndSortedProducts is defined)
  useEffect(() => {
    if (filteredAndSortedProducts.length > 0 && (visibleCount === 0 || visibleCount > filteredAndSortedProducts.length)) {
      setVisibleCount(Math.min(10, filteredAndSortedProducts.length));
    }
  }, [filteredAndSortedProducts.length, visibleCount]);

  // Reset visible count when filters change
  useEffect(() => {
    if (filteredAndSortedProducts.length > 0) {
      setVisibleCount(Math.min(10, filteredAndSortedProducts.length));
    }
  }, [searchTerm, selectedCategory, sortBy, filteredAndSortedProducts.length]);

  // Safety check for cart - define early
  const safeCart = Array.isArray(cart) ? cart : [];
  const cartItemCount = safeCart.reduce((sum, item) => sum + (item.quantity || 0), 0);

  const toggleFavorite = (productId) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
    setToast({
      open: true,
      message: favorites.includes(productId) ? 'Removed from favorites' : 'Added to favorites',
      type: 'success',
    });
  };

  const handleShare = async (product) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: `Check out ${product.name} - ${currency === 'ETB' ? 'Br' : '$'}${convertPrice(product.price)}`,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      setToast({ open: true, message: 'Link copied to clipboard!', type: 'success' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const trackRecentlyViewed = (product) => {
    const recent = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
    const filtered = recent.filter(p => p._id !== product._id);
    filtered.unshift(product);
    localStorage.setItem('recentlyViewed', JSON.stringify(filtered.slice(0, 10)));
  };

  const searchSuggestions = useMemo(() => {
    if (!searchTerm) return [];
    const suggestions = products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.category.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .slice(0, 5)
      .map((p) => p?.name || '');
    return [...new Set(suggestions)];
  }, [searchTerm, products]);

  // Safety check - ensure we always have a valid array
  const safeFilteredProducts = Array.isArray(filteredAndSortedProducts) 
    ? filteredAndSortedProducts 
    : [];

  // Early return if critical props are missing
  if (!addToCart) {
    console.error('HomePage: addToCart prop is missing!');
    return (
      <Container maxWidth="xl" sx={{ mt: 10, mb: 8, textAlign: 'center' }}>
        <Typography variant="h5" color="error">
          Error: addToCart function is missing. Please refresh the page.
        </Typography>
      </Container>
    );
  }

  return (
    <>
      <LoadingScreen />
      <ScrollProgressBar />
      <CursorFollower />
      <ParticlesBackground />
      <BackToTopButton />
      <AnimatedCar />
      <Container maxWidth="xl" sx={{ mt: 10, mb: 8, position: 'relative', zIndex: 1 }}>
      {/* Floating Action Buttons */}
      <Box
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          zIndex: 1000,
        }}
      >
        <Zoom in={showScrollTop}>
          <Tooltip title="Scroll to top">
            <Fab
              onClick={scrollToTop}
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                '&:hover': {
                  transform: 'scale(1.1)',
                  boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              <ArrowUpward />
            </Fab>
          </Tooltip>
        </Zoom>
        <Tooltip title={darkMode ? 'Light Mode' : 'Dark Mode'}>
          <Fab
            onClick={toggleDarkMode}
            sx={{
              background: darkMode
                ? 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)'
                : 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
              color: 'white',
              '&:hover': {
                transform: 'scale(1.1) rotate(180deg)',
                boxShadow: '0 8px 25px rgba(0,0,0,0.3)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            {darkMode ? <LightMode /> : <DarkMode />}
          </Fab>
        </Tooltip>
      </Box>

      {/* Animated Statistics Section - SPECTACULAR! */}
      <AnimatedStatsSection />

      <SectionDivider variant="dots" />

      {/* Owner Profile Section - AMAZING! */}
      <OwnerProfileSection />

      <SectionDivider variant="wave" />

      {ownerProfile && (
        <Paper sx={{ p: 3, mb: 4, borderRadius: 3, display: 'flex', gap: 2, alignItems: 'center' }}>
          <Avatar src={ownerProfile.profileImage || ''} sx={{ width: 96, height: 96 }} />
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>{ownerProfile.name || 'Owner'}</Typography>
            {ownerProfile.bio && <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{ownerProfile.bio}</Typography>}
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              {ownerProfile.phone || ''} {ownerProfile.address ? `• ${ownerProfile.address}` : ''}
            </Typography>
          </Box>
        </Paper>
      )}

      {/* Hero Section with Search */}
      <HeroSection
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onCategoryClick={(category) => {
          setSelectedCategory(category);
          window.scrollTo({ top: 600, behavior: 'smooth' });
        }}
        categories={categories}
      />

      {/* Featured Carousel */}
      <FeaturedCarousel products={products} onOrder={(p) => {
        addToCart(p);
        setToast({ open: true, message: 'Added to cart!', type: 'success' });
        window.scrollTo({ top: 500, behavior: 'smooth' });
      }} />

      {/* Enhanced Filters and Controls */}
      <Paper
        sx={{
          p: 3,
          mb: 4,
          borderRadius: 4,
          background: darkMode ? 'rgba(26, 31, 58, 0.95)' : 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
          border: darkMode ? '1px solid rgba(102, 126, 234, 0.3)' : '1px solid rgba(255, 255, 255, 0.3)',
        }}
      >
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Category</InputLabel>
              <Select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                label="Category"
                startAdornment={<FilterList sx={{ mr: 1, color: '#667eea' }} />}
              >
                <MenuItem value="all">All Categories</MenuItem>
                {(categories || []).map((cat) => (
                  <MenuItem key={cat} value={cat}>
                    {cat}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Sort By</InputLabel>
              <Select value={sortBy} onChange={(e) => setSortBy(e.target.value)} label="Sort By">
                <MenuItem value="newest">Newest First</MenuItem>
                <MenuItem value="price-low">Price: Low to High</MenuItem>
                <MenuItem value="price-high">Price: High to Low</MenuItem>
                <MenuItem value="name">Name A-Z</MenuItem>
                <MenuItem value="popular">Most Popular</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Currency</InputLabel>
              <Select value={currency} onChange={(e) => setCurrency(e.target.value)} label="Currency">
                <MenuItem value="ETB">Birr (ETB)</MenuItem>
                <MenuItem value="USD">USD ($)</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Tabs
              value={viewMode}
              onChange={(e, newValue) => setViewMode(newValue)}
              sx={{ minHeight: 'auto' }}
            >
              <Tab label="Grid" value="grid" />
              <Tab label="List" value="list" />
            </Tabs>
          </Grid>
          <Grid item xs={12} md={3}>
            <Box display="flex" alignItems="center" justifyContent="flex-end" gap={1}>
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                {safeFilteredProducts.length} products
              </Typography>
              <VoiceSearch onSearch={setSearchTerm} />
              <Tooltip title="View Cart">
                <IconButton
                  onClick={() => navigate('/cart')}
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    '&:hover': {
                      transform: 'scale(1.1)',
                      boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  <Badge badgeContent={cartItemCount} color="error">
                    <ShoppingCart />
                  </Badge>
                </IconButton>
              </Tooltip>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Registration Prominent Section */}
      <Paper
        sx={{
          p: 5,
          mb: 6,
          borderRadius: 4,
          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 50%, rgba(240, 147, 251, 0.1) 100%)',
          border: '3px solid',
          borderImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%) 1',
          boxShadow: '0 12px 40px rgba(102, 126, 234, 0.2)',
          textAlign: 'center',
        }}
      >
        <Typography
          variant="h3"
          sx={{
            fontWeight: 900,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            mb: 2,
            fontSize: { xs: '2rem', md: '2.5rem' },
          }}
        >
          👤 Create Your Account
        </Typography>
        <Typography
          variant="h6"
          sx={{
            color: 'text.secondary',
            mb: 4,
            fontSize: { xs: '1rem', md: '1.2rem' },
            maxWidth: 600,
            mx: 'auto',
          }}
        >
          Register now to access live chat support, track your orders, and enjoy exclusive benefits!
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/register')}
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            py: 2,
            px: 6,
            borderRadius: 3,
            fontWeight: 800,
            fontSize: { xs: '1.1rem', md: '1.3rem' },
            textTransform: 'none',
            boxShadow: '0 8px 30px rgba(102, 126, 234, 0.4)',
            '&:hover': {
              background: 'linear-gradient(135deg, #764ba2 0%, #f093fb 100%)',
              transform: 'translateY(-4px) scale(1.05)',
              boxShadow: '0 12px 40px rgba(102, 126, 234, 0.5)',
            },
            transition: 'all 0.3s ease',
          }}
        >
          Register Now →
        </Button>
      </Paper>

      {/* About Us Section - Merged and Enhanced */}
      <AboutContactSection />

      {/* AI-Powered Product Recommendations */}
      <ProductRecommendations
        products={products}
        onAddToCart={(product) => {
          addToCart(product);
          setToast({ open: true, message: 'Added to cart!', type: 'success' });
        }}
        currency={currency}
        exchangeRate={exchangeRate}
      />

      <SectionDivider />

      {/* Recently Viewed Products */}
      <RecentlyViewed
        onAddToCart={(product) => {
          addToCart(product);
          setToast({ open: true, message: 'Added to cart!', type: 'success' });
        }}
        currency={currency}
        exchangeRate={exchangeRate}
      />

      <SectionDivider variant="dots" />

      {/* Newsletter Subscription */}
      <NewsletterSubscription />

      <SectionDivider />

      {/* Testimonials Carousel - AMAZING! */}
      <TestimonialsCarousel />

      <SectionDivider variant="wave" />

      {/* Products Grid/List */}
      {loading ? (
        <ProductGridSkeleton count={8} />
      ) : safeFilteredProducts.length === 0 ? (
        <Paper
          sx={{
            p: 8,
            textAlign: 'center',
            borderRadius: 4,
            background: darkMode ? 'rgba(26, 31, 58, 0.95)' : 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <Search sx={{ fontSize: 80, color: '#667eea', mb: 2, opacity: 0.5 }} />
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 700 }}>
            No products found
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Try adjusting your search or filters
          </Typography>
        </Paper>
      ) : (
        <>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 800,
              mb: 3,
              display: 'flex',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <LocalOffer sx={{ color: '#667eea' }} />
            Available Products ({safeFilteredProducts.length} total)
          </Typography>
          <Grid container spacing={3}>
            {safeFilteredProducts.slice(0, Math.max(visibleCount || 10, Math.min(10, safeFilteredProducts.length))).map((product, index) => (
              <Grid item xs={12} sm={viewMode === 'list' ? 12 : 6} md={viewMode === 'list' ? 12 : 4} lg={viewMode === 'list' ? 12 : 3} key={product._id}>
                <Fade in={true} timeout={300 + index * 50}>
                  <Card
                    className={viewMode === 'grid' ? 'product-card-grid' : 'product-card-list'}
                    sx={{
                      height: '100%',
                      minHeight: viewMode === 'list' ? 220 : 480,
                      display: 'flex',
                      flexDirection: viewMode === 'list' ? 'row' : 'column',
                      borderRadius: 4,
                      overflow: 'hidden',
                      background: darkMode ? 'rgba(26, 31, 58, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(20px)',
                      boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                      border: darkMode ? '1px solid rgba(102, 126, 234, 0.3)' : '1px solid rgba(226, 232, 240, 0.5)',
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      position: 'relative',
                      '&:hover': {
                        transform: 'translateY(-12px) scale(1.02)',
                        boxShadow: '0 20px 60px rgba(102, 126, 234, 0.4)',
                      },
                      '&:hover .shine-effect': {
                        left: '100%',
                      },
                    }}
                  >
                    <Box sx={{ position: 'relative', height: viewMode === 'list' ? 200 : 320, width: viewMode === 'list' ? 300 : '100%', overflow: 'hidden' }}>
                      <ProductImage
                        imageUrl={product.imageUrl}
                        productName={product.name}
                        category={product.category}
                        height={viewMode === 'list' ? 200 : 320}
                        width={viewMode === 'list' ? 300 : '100%'}
                        viewMode={viewMode}
                        onClick={() => setQuickViewProduct(product)}
                      />
                      <ProductBadge product={product} createdAt={product.createdAt} />
                    </Box>
                    <CardContent sx={{ flexGrow: 1, p: 3, position: 'relative' }}>
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 16,
                          right: 16,
                          display: 'flex',
                          gap: 1,
                        }}
                      >
                        <Tooltip title={favorites.includes(product._id) ? 'Remove from favorites' : 'Add to favorites'}>
                          <IconButton
                            size="small"
                            onClick={() => toggleFavorite(product._id)}
                            sx={{
                              background: 'rgba(255,255,255,0.9)',
                              '&:hover': {
                                background: 'rgba(229, 62, 62, 0.1)',
                                transform: 'scale(1.1)',
                              },
                            }}
                          >
                            {favorites.includes(product._id) ? (
                              <Favorite sx={{ color: '#e53e3e' }} />
                            ) : (
                              <FavoriteBorder />
                            )}
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Quick View">
                          <IconButton
                            size="small"
                            onClick={() => setQuickViewProduct(product)}
                            sx={{
                              background: 'rgba(255,255,255,0.9)',
                              '&:hover': {
                                background: 'rgba(102, 126, 234, 0.1)',
                                transform: 'scale(1.1)',
                              },
                            }}
                          >
                            <Visibility />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Share">
                          <IconButton
                            size="small"
                            onClick={() => handleShare(product)}
                            sx={{
                              background: 'rgba(255,255,255,0.9)',
                              '&:hover': {
                                background: 'rgba(102, 126, 234, 0.1)',
                                transform: 'scale(1.1)',
                              },
                            }}
                          >
                            <Share />
                          </IconButton>
                        </Tooltip>
                      </Box>
                      <Box display="flex" justifyContent="space-between" alignItems="start" mb={1}>
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 700,
                            fontSize: '1.2rem',
                            flex: 1,
                            pr: 8,
                          }}
                        >
                          {product.name}
                        </Typography>
                      </Box>
                      <Chip
                        label={product.category}
                        size="small"
                        sx={{
                          mb: 1,
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          fontWeight: 600,
                        }}
                      />
                      {/* Rating Display on Product Card */}
                      <Box display="flex" alignItems="center" gap={1} mb={1}>
                        <Rating
                          value={product.rating || 4.5}
                          readOnly
                          size="small"
                          precision={0.1}
                          sx={{
                            '& .MuiRating-iconFilled': {
                              color: '#ffc107',
                            },
                          }}
                        />
                        <Typography variant="caption" color="text.secondary">
                          ({product.reviewCount || 24})
                        </Typography>
                      </Box>
                      <Typography
                        variant="h5"
                        sx={{
                          fontWeight: 800,
                          color: '#667eea',
                          mb: 2,
                        }}
                      >
                        {currency === 'ETB' ? 'Br ' : '$'}
                        {convertPrice(product.price)}
                      </Typography>
                      <Box display="flex" gap={1} mt="auto">
                        <Button
                          variant="contained"
                          fullWidth
                          startIcon={<ShoppingCart />}
                          onClick={() => {
                            addToCart(product);
                            setToast({ open: true, message: 'Added to cart!', type: 'success' });
                          }}
                          sx={{
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            fontWeight: 600,
                            py: 1.2,
                            borderRadius: 2,
                            '&:hover': {
                              transform: 'translateY(-2px)',
                              boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
                            },
                            transition: 'all 0.3s ease',
                          }}
                        >
                          Add to Cart
                        </Button>
                        <Button
                          variant="outlined"
                          onClick={() => {
                            trackRecentlyViewed(product);
                            navigate('/order', {
                              state: { product, currency, exchangeRate },
                            });
                          }}
                          sx={{
                            borderColor: '#667eea',
                            color: '#667eea',
                            minWidth: 'auto',
                            px: 2,
                            borderRadius: 2,
                            '&:hover': {
                              borderWidth: 2,
                              background: 'rgba(102, 126, 234, 0.1)',
                            },
                          }}
                        >
                          Order
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </Fade>
              </Grid>
            ))}
          </Grid>
          
          {/* Loading More Indicator */}
          {loadingMore && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, mb: 4 }}>
              <CircularProgress 
                sx={{ 
                  color: '#667eea',
                  '& .MuiCircularProgress-circle': {
                    strokeLinecap: 'round',
                  },
                }} 
              />
            </Box>
          )}
          
          {/* Load More Button (Alternative to infinite scroll) */}
          {!loadingMore && visibleCount < safeFilteredProducts.length && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, mb: 4 }}>
              <Button
                variant="contained"
                size="large"
                onClick={() => {
                  setLoadingMore(true);
                  setTimeout(() => {
                    setVisibleCount(prev => Math.min(prev + 10, safeFilteredProducts.length));
                    setLoadingMore(false);
                  }, 500);
                }}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  px: 4,
                  py: 1.5,
                  borderRadius: 3,
                  fontWeight: 700,
                  fontSize: '1rem',
                  textTransform: 'none',
                  boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 12px 35px rgba(102, 126, 234, 0.5)',
                    background: 'linear-gradient(135deg, #764ba2 0%, #f093fb 100%)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Load More Products ({safeFilteredProducts.length - visibleCount} remaining)
              </Button>
            </Box>
          )}
          
          {/* End of Results Message */}
          {visibleCount >= safeFilteredProducts.length && safeFilteredProducts.length > 0 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, mb: 4 }}>
              <Paper
                sx={{
                  p: 3,
                  borderRadius: 3,
                  background: darkMode 
                    ? 'rgba(102, 126, 234, 0.1)' 
                    : 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
                  border: `1px solid ${darkMode ? 'rgba(102, 126, 234, 0.3)' : 'rgba(102, 126, 234, 0.2)'}`,
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    color: darkMode ? 'rgba(255,255,255,0.8)' : '#667eea',
                    fontWeight: 600,
                    textAlign: 'center',
                  }}
                >
                  ✨ You've seen all {safeFilteredProducts.length} products!
                </Typography>
              </Paper>
            </Box>
          )}
        </>
      )}

      {/* Quick View Modal */}
      <ProductQuickView
        open={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        product={quickViewProduct}
        onAddToCart={addToCart}
        currency={currency}
        exchangeRate={exchangeRate}
      />

      {/* Toast Notifications */}
      <Toast
        open={toast.open}
        onClose={() => setToast({ ...toast, open: false })}
        message={toast.message}
        type={toast.type}
      />

      {/* Product Comparison Modal */}
      <ProductComparison
        open={showComparison}
        onClose={() => setShowComparison(false)}
        products={compareProducts}
      />

      {/* Compare Products Button */}
      {compareProducts.length > 0 && (
        <Fab
          color="primary"
          sx={{
            position: 'fixed',
            bottom: 100,
            left: 24,
            zIndex: 1000,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            '&:hover': {
              transform: 'scale(1.1)',
              boxShadow: '0 8px 25px rgba(102, 126, 234, 0.5)',
            },
          }}
          onClick={() => setShowComparison(true)}
        >
          <Badge badgeContent={compareProducts.length} color="error">
            <TrendingUp />
          </Badge>
        </Fab>
      )}

      {/* Live Chat Widget */}
      <LiveChatWidget />

      {/* Floating Action Menu - SPECTACULAR! */}
      <FloatingActionMenu 
        cartCount={cartItemCount} 
        favoritesCount={favorites.length}
      />
    </Container>
    </>
  );
};

export default HomePage;
