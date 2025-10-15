import React, { useState } from "react"; 
import { useNavigate } from "react-router-dom";
import {
  Typography,
  Container,
  TextField,
  Button,
  Paper,
  Box,
  Grid,
} from "@mui/material";

const AdminPage = () => {
  const navigate = useNavigate();
  const [storedPassword, setStoredPassword] = useState(localStorage.getItem("adminPassword") || "admin123");
  const [inputPassword, setInputPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (inputPassword === storedPassword) {
      setAuthenticated(true);
      setMessage("");
    } else {
      setMessage("❌ Incorrect password. Try again.");
    }
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setMessage("⚠️ Passwords do not match!");
      return;
    }
    localStorage.setItem("adminPassword", newPassword);
    setStoredPassword(newPassword);
    setNewPassword("");
    setConfirmPassword("");
    setMessage("✅ Password changed successfully!");
  };

  return (
    <Container sx={{ mt: 6, mb: 8 }}>
      {!authenticated ? (
        <Paper
          sx={{
            p: 5,
            maxWidth: 400,
            margin: "auto",
            borderRadius: 4,
            textAlign: "center",
            boxShadow: "0 15px 35px rgba(0,0,0,0.15)",
            background: "linear-gradient(145deg, #f5f7fa, #e4e7ec)",
          }}
        >
          <Typography
            variant="h5"
            gutterBottom
            sx={{
              fontWeight: 700,
              background: "linear-gradient(90deg, #FF512F, #DD2476)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              mb: 4,
            }}
          >
            🔐 Admin Login
          </Typography>

          <form onSubmit={handleLogin}>
            <TextField
              type="password"
              label="Enter Admin Password"
              fullWidth
              variant="outlined"
              sx={{ mb: 3 }}
              value={inputPassword}
              onChange={(e) => setInputPassword(e.target.value)}
              required
            />
            <Button
              type="submit"
              variant="contained"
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
            >
              Login
            </Button>
          </form>

          {message && (
            <Typography
              color={message.includes("✅") ? "primary" : "error"}
              sx={{ mt: 2 }}
            >
              {message}
            </Typography>
          )}
        </Paper>
      ) : (
        <Box>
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
            👨‍💼 Admin Dashboard
          </Typography>

          <Grid container spacing={4}>
            {/* Dashboard Cards */}
            {[
              {
                title: "📦 Manage Products",
                desc: "Add, update, or remove products.",
                btnColor: "primary",
                onClick: () => navigate("/admin/products"),
              },
              {
                title: "🛍️ Manage Orders",
                desc: "View and update customer orders.",
                btnColor: "secondary",
                onClick: () => navigate("/admin/orders"),
              },
              {
                title: "🔑 Change Password",
                desc: "Update your admin password securely.",
                btnColor: "success",
                form: true,
              },
            ].map((card, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Paper
                  sx={{
                    p: 4,
                    borderRadius: 4,
                    boxShadow: "0 15px 35px rgba(0,0,0,0.15)",
                    transition: "0.3s",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: "0 25px 50px rgba(0,0,0,0.25)",
                    },
                    background: "linear-gradient(145deg, #f5f7fa, #e4e7ec)",
                  }}
                >
                  <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>
                    {card.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {card.desc}
                  </Typography>

                  {card.form ? (
                    <form onSubmit={handleChangePassword}>
                      <TextField
                        label="New Password"
                        type="password"
                        fullWidth
                        sx={{ mb: 2 }}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                      />
                      <TextField
                        label="Confirm Password"
                        type="password"
                        fullWidth
                        sx={{ mb: 2 }}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                      />
                      <Button
                        variant="contained"
                        type="submit"
                        fullWidth
                        sx={{
                          py: 1.2,
                          fontWeight: 600,
                          background: "linear-gradient(90deg, #FF512F, #DD2476)",
                          "&:hover": {
                            background: "linear-gradient(90deg, #DD2476, #FF512F)",
                            transform: "translateY(-2px)",
                          },
                        }}
                      >
                        Change Password
                      </Button>
                      {message && (
                        <Typography
                          color={message.includes("✅") ? "primary" : "error"}
                          sx={{ mt: 2 }}
                        >
                          {message}
                        </Typography>
                      )}
                    </form>
                  ) : (
                    <Button
                      variant="contained"
                      fullWidth
                      sx={{
                        py: 1.5,
                        fontWeight: 600,
                        background: `linear-gradient(90deg, #FF512F, #DD2476)`,
                        "&:hover": {
                          background: "linear-gradient(90deg, #DD2476, #FF512F)",
                          transform: "translateY(-2px)",
                        },
                      }}
                      onClick={card.onClick}
                    >
                      Go
                    </Button>
                  )}
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Container>
  );
};

export default AdminPage;
