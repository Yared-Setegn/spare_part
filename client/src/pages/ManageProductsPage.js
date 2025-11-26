import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Box,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import api from "../services/api";

const ManageProductsPage = ({ products, setProducts }) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", price: "", category: "", image: null });
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [refreshing, setRefreshing] = useState(false); // optional spinner

  // Fetch products (only if products prop is empty)
  const fetchProducts = async () => {
    try {
      setRefreshing(true);
      const res = await api.get("/products");
      const productsData = res.data && res.data.success ? res.data.data : (Array.isArray(res.data) ? res.data : []);
      setProducts(productsData); // update App.js state with array
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (!products || products.length === 0) fetchProducts();
  }, []);

  // Handle image preview
  useEffect(() => {
    if (form.image) {
      const url = URL.createObjectURL(form.image);
      setPreview(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setPreview(null);
    }
  }, [form.image]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("price", form.price);
    formData.append("category", form.category);
    if (form.image) formData.append("image", form.image);

    try {
      let response;
      if (editId) {
        response = await api.put(`/products/${editId}`, formData, {
          headers: { 
            'Content-Type': 'multipart/form-data'
          }
        });
      } else {
        response = await api.post("/products", formData, {
          headers: { 
            'Content-Type': 'multipart/form-data'
          }
        });
      }
      
      console.log('Product saved successfully:', response.data);
      alert(editId ? 'Product updated successfully!' : 'Product added successfully!');
      setForm({ name: "", price: "", category: "", image: null });
      setEditId(null);
      await fetchProducts(); // refresh App.js state
    } catch (err) {
      console.error("Error saving product:", err);
      console.error("Error response:", err.response?.data);
      console.error("Error status:", err.response?.status);
      const errorMsg = err.response?.data?.message || err.response?.data?.error || err.message;
      alert(`Failed to save product: ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (p) => {
    setForm({ name: p.name, price: p.price, category: p.category, image: null });
    setEditId(p._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await api.delete(`/products/${id}`);
      await fetchProducts(); // refresh App.js state
    } catch (err) {
      console.error("Error deleting product:", err);
      alert("Failed to delete product. Please check console for details.");
    }
  };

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
        gutterBottom
        align="center"
        sx={{
          fontWeight: 900,
          fontSize: "2.5rem",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          mb: 5,
        }}
      >
        🧰 Manage Products
      </Typography>

      {/* Form */}
      <Paper sx={{ 
        p: 4, 
        mb: 6, 
        borderRadius: 4, 
        boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.2)",
        background: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(20px) saturate(180%)",
        border: "1px solid rgba(255, 255, 255, 0.3)",
      }}>
        <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
          {editId ? "✏️ Edit Product" : "➕ Add Product"}
        </Typography>
        <form onSubmit={handleSubmit} encType="multipart/form-data">
          <Grid container spacing={3}>
            <Grid item xs={12} sm={3}>
              <TextField
                label="Name"
                fullWidth
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                label="Price"
                type="number"
                fullWidth
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                label="Category"
                fullWidth
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <Button
                variant="contained"
                component="label"
                fullWidth
                sx={{ 
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "#fff",
                  py: 1.5,
                  borderRadius: 2,
                  fontWeight: 600,
                  textTransform: "none",
                  boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: "0 8px 25px rgba(102, 126, 234, 0.5)",
                  },
                  transition: "all 0.3s ease",
                }}
              >
                Upload Image
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={(e) => setForm({ ...form, image: e.target.files[0] })}
                />
              </Button>
              {preview && (
                <Box mt={2} textAlign="center">
                  <img
                    src={preview}
                    alt="Preview"
                    style={{ maxHeight: 100, borderRadius: 8, boxShadow: "0 5px 15px rgba(0,0,0,0.2)" }}
                  />
                </Box>
              )}
            </Grid>
            <Grid item xs={12}>
              <Button
                variant="contained"
                color="primary"
                type="submit"
                fullWidth
                sx={{
                  py: 1.75,
                  fontWeight: 700,
                  fontSize: "1.1rem",
                  textTransform: "none",
                  borderRadius: 2,
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: "0 8px 25px rgba(102, 126, 234, 0.5)",
                  },
                  transition: "all 0.3s ease",
                  "&:disabled": {
                    background: "rgba(102, 126, 234, 0.5)",
                  },
                }}
                disabled={loading}
              >
                {editId ? "Update Product" : "Add Product"}
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>

      {/* Product list */}
      {refreshing ? (
        <Typography align="center" sx={{ mt: 4 }}>
          🔄 Refreshing products...
        </Typography>
      ) : (
        <Grid container spacing={4}>
          {(products || []).map((p) => (
            <Grid item xs={12} sm={6} md={4} key={p._id}>
              <Card
                sx={{
                  borderRadius: 4,
                  boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.2)",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  background: "rgba(255, 255, 255, 0.95)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(255, 255, 255, 0.3)",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0 20px 60px 0 rgba(102, 126, 234, 0.4)",
                  },
                }}
              >
                <CardMedia
                    component="img"
                    height="200"
                    image={(function(){
                      try {
                        if (!p.imageUrl) return 'https://via.placeholder.com/200';
                        const parsed = new URL(p.imageUrl);
                        if (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1') return parsed.pathname + (parsed.search || '');
                      } catch(e) {
                        // not absolute URL
                      }
                      return p.imageUrl || 'https://via.placeholder.com/200';
                    })()}
                    alt={p.name}
                    sx={{ borderTopLeftRadius: 16, borderTopRightRadius: 16 }}
                  />
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>{p.name}</Typography>
                  <Typography color="text.secondary">{p.category}</Typography>
                  <Typography fontWeight={700} sx={{ mt: 1 }}>${p.price}</Typography>
                </CardContent>
                <CardActions sx={{ justifyContent: "space-between", px: 2, pb: 2 }}>
                  <Button color="primary" onClick={() => handleEdit(p)}>Edit</Button>
                  <Button color="error" onClick={() => handleDelete(p._id)}>Delete</Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default ManageProductsPage;
