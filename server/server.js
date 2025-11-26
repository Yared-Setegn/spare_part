import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import path from "path";
import { fileURLToPath } from "url";
import http from 'http';
import { Server as IOServer } from 'socket.io';
import products from "./routes/products.js";
import orders from "./routes/orders.js";
import auth from "./routes/auth.js";
import adminAuth from "./routes/adminAuth.js";
import chats from "./routes/chats.js";
import dashboard from "./routes/dashboard.js";
import payments from "./routes/payments.js";
import errorHandler from "./middlewares/errorHandler.js";
import notFound from "./middlewares/notFound.js";
import logger from "./utils/logger.js";
import adminAuthService from "./services/adminAuthService.js";

// Load environment variables
dotenv.config();

const app = express();
let PORT = parseInt(process.env.PORT, 10) || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/spareparts";
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Security Middleware
app.use(helmet());

// Rate Limiting - More permissive in development
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 500, // 500 requests per minute
  message: 'Too many requests from this IP, please try again later.'
});

// Only enable rate limiting in production
if (process.env.NODE_ENV === 'production') {
  app.use('/api/', limiter);
}

// More permissive auth rate limit
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50, // 50 requests per 15 minutes
  message: 'Too many login attempts, please try again later.'
});

// CORS Configuration - Allow multiple origins for development
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:3001',
  'http://localhost:3002',
  CLIENT_URL
];

app.use(cors({
  origin: function(origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) !== -1 || process.env.NODE_ENV !== 'production') {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  exposedHeaders: ['Content-Range', 'X-Content-Range']
}));

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(logger);

// Static files with proper headers
const uploadsPath = process.env.UPLOAD_PATH || path.join(__dirname, "uploads");
app.use("/uploads", (req, res, next) => {
  res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
  res.setHeader('Access-Control-Allow-Origin', '*');
  next();
}, express.static(uploadsPath));

// Routes
app.get("/api/health", (req, res) => {
  res.json({ 
    status: "ok", 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development"
  });
});

// Register auth routes
console.log("📝 Registering auth routes...");
console.log("   Auth router type:", typeof auth);
console.log("   Auth router exists:", auth ? "✅ Yes" : "❌ No");

if (!auth) {
  console.error("❌ ERROR: Auth router is undefined! Cannot register routes.");
  process.exit(1);
}

try {
  app.use("/api/auth", authLimiter, auth);
  console.log("✅ Auth routes registered at /api/auth");
  console.log("   Available endpoints:");
  console.log("     - POST /api/auth/register");
  console.log("     - POST /api/auth/login");
  console.log("     - GET  /api/auth/test");
  console.log("     - GET  /api/auth/me (protected)");
} catch (error) {
  console.error("❌ Error registering auth routes:", error);
  console.error("   Error message:", error.message);
  console.error("   Error stack:", error.stack);
  process.exit(1);
}
app.use("/api/admin", adminAuth);
app.use("/api/products", products);
app.use("/api/orders", orders);
app.use("/api/chats", chats);
app.use("/api/dashboard", dashboard);
app.use("/api/payments", payments);

// Serve empty response for favicon requests to avoid noisy 404s from browsers
app.get('/favicon.ico', (req, res) => {
  return res.sendStatus(204);
});

// 404 Handler
app.use(notFound);

// Error Handler (must be last)
app.use(errorHandler);

// MongoDB Connection
mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log("✅ MongoDB connected successfully");
    // Initialize default admin
    await adminAuthService.initializeDefaultAdmin();
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  });

// Error handling for unhandled promise rejections
process.on("unhandledRejection", (err) => {
  console.error("Unhandled Rejection:", err);
  process.exit(1);
});

// Create HTTP server and attach Socket.IO
const httpServer = http.createServer(app);
const io = new IOServer(httpServer, {
  cors: {
    origin: CLIENT_URL,
    methods: ['GET', 'POST'],
    credentials: true,
  }
});

// Make io available to request handlers
app.set('io', io);

// Handle socket connections
io.on('connection', (socket) => {
  console.log('Socket connected:', socket.id);

  socket.on('join_room', ({ room }) => {
    try {
      if (room) {
        socket.join(room);
        console.log(`Socket ${socket.id} joined room ${room}`);
      }
    } catch (err) {
      console.error('Error joining room:', err);
    }
  });

  socket.on('disconnect', () => {
    console.log('Socket disconnected:', socket.id);
  });
});

httpServer.listen(PORT);

httpServer.on('listening', () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📦 Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(`🌐 Client URL: ${CLIENT_URL}`);
  console.log(`\n📋 Available routes:`);
  console.log(`   GET  /api/health`);
  console.log(`   GET  /api/auth/test`);
  console.log(`   POST /api/auth/register`);
  console.log(`   POST /api/auth/login`);
  console.log(`\n✅ Server ready to accept requests!`);
});

httpServer.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {
    console.warn(`Port ${PORT} is in use. Attempting to listen on port ${PORT + 1}...`);
    PORT = PORT + 1;
    setTimeout(() => {
      try {
        httpServer.listen(PORT);
      } catch (e) {
        console.error('Failed to bind to fallback port:', e.message || e);
        process.exit(1);
      }
    }, 500);
    return;
  }
  console.error('Server error:', err);
  process.exit(1);
});
