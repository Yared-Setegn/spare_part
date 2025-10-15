import React, { useEffect, useState } from "react";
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
import axios from "axios";

const ManageProductsPage = ({ products, setProducts }) => {
  const [form, setForm] = useState({ name: "", price: "", category: "", image: null });
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [refreshing, setRefreshing] = useState(false); // optional spinner

  // Fetch products (only if products prop is empty)
  const fetchProducts = async () => {
    try {
      setRefreshing(true);
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data); // update App.js state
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
      if (editId) {
        await axios.put(`http://localhost:5000/api/products/${editId}`, formData);
      } else {
        await axios.post("http://localhost:5000/api/products", formData);
      }
      setForm({ name: "", price: "", category: "", image: null });
      setEditId(null);
      await fetchProducts(); // refresh App.js state
    } catch (err) {
      console.error("Error saving product:", err);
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
      await axios.delete(`http://localhost:5000/api/products/${id}`);
      await fetchProducts(); // refresh App.js state
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  };

  return (
    <Container sx={{ mt: 10, mb: 8 }}>
      <Typography
        variant="h4"
        gutterBottom
        align="center"
        sx={{
          fontWeight: 700,
          background: "linear-gradient(90deg, #FF512F, #DD2476)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          mb: 5,
        }}
      >
        🧰 Manage Products
      </Typography>

      {/* Form */}
      <Paper sx={{ p: 4, mb: 6, borderRadius: 4, boxShadow: "0 15px 35px rgba(0,0,0,0.15)" }}>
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
                sx={{ background: "linear-gradient(90deg, #FF512F, #DD2476)", color: "#fff" }}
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
                  py: 1.5,
                  fontWeight: 600,
                  fontSize: "1rem",
                  background: "linear-gradient(90deg, #FF512F, #DD2476)",
                  "&:hover": {
                    background: "linear-gradient(90deg, #DD2476, #FF512F)",
                    transform: "translateY(-2px)",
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
          {products.map((p) => (
            <Grid item xs={12} sm={6} md={4} key={p._id}>
              <Card
                sx={{
                  borderRadius: 4,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={p.imageUrl || "https://via.placeholder.com/200"}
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
