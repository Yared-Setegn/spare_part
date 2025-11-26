import React, { useEffect } from "react";
import { Container, Box } from "@mui/material";
import AdminDashboard from "./AdminDashboard";

const AdminPage = () => {
  // In development mode, automatically set admin token and user info
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      localStorage.setItem('adminToken', 'dev-admin-token');
      if (!localStorage.getItem('userInfo')) {
        localStorage.setItem('userInfo', JSON.stringify({ 
          name: 'Admin', 
          email: 'admin@example.com',
          role: 'admin' 
        }));
      }
    }
  }, []);

  return (
    <Container sx={{ mt: 2, mb: 4 }}>
      <AdminDashboard />
    </Container>
  );
};

export default AdminPage;
