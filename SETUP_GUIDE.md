# Setup Guide - Spare Parts E-Commerce Platform

## Quick Start

### 1. Install Dependencies
```bash
# Install root dependencies
npm install

# Install all dependencies (server + client)
npm run install:all
```

### 2. Create Environment File

Create `server/.env` with the following content:

```env
# MongoDB Configuration
MONGO_URI=mongodb://127.0.0.1:27017/spareparts
# For MongoDB Atlas: mongodb+srv://<username>:<password>@cluster0.mongodb.net/spareparts?retryWrites=true&w=majority

# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Configuration (for future auth features)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_REFRESH_SECRET=your_super_secret_refresh_key_change_this_in_production
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d

# CORS Configuration
CLIENT_URL=http://localhost:3000

# File Upload Configuration
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

### 3. Start MongoDB

**Local MongoDB:**
```bash
# Ensure MongoDB is running locally
mongod
```

**MongoDB Atlas:**
- Update `MONGO_URI` in `server/.env` with your Atlas connection string

### 4. Run the Application

**Option A: Run Both Together (Recommended)**
```bash
npm run dev
```

**Option B: Run Separately**
```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm run client
```

### 5. Verify

- Backend: http://localhost:5000/api/health
- Frontend: http://localhost:3000
- API Products: http://localhost:5000/api/products

---

## Project Structure

```
spare_part/
├── client/              # React frontend
│   ├── src/
│   │   ├── App.js
│   │   ├── pages/
│   │   └── components/
│   └── package.json
│
├── server/              # Express backend
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── server.js        # Entry point
│   ├── .env            # Environment variables (create this)
│   └── package.json
│
└── package.json         # Root package.json (new)

```

---

## Available Scripts

### Root Level
- `npm run install:all` - Install all dependencies
- `npm run dev` - Run server + client concurrently
- `npm run server` - Run backend only
- `npm run client` - Run frontend only
- `npm run build` - Build frontend for production
- `npm test` - Run backend tests

### Server
- `npm run dev` - Run with nodemon (auto-restart)
- `npm start` - Run in production mode

### Client
- `npm start` - Run development server
- `npm run build` - Build for production

---

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod` or check MongoDB service
- Verify `MONGO_URI` in `server/.env` is correct
- For Atlas: Check network access and credentials

### Port Already in Use
- Change `PORT` in `server/.env` (default: 5000)
- Update `CLIENT_URL` if you change the port
- Update `proxy` in `client/package.json` if backend port changes

### Module Not Found Errors
- Run `npm run install:all` to ensure all dependencies are installed
- Delete `node_modules` and reinstall if issues persist

### CORS Errors
- Ensure `CLIENT_URL` in `server/.env` matches your frontend URL
- Check that backend is running before starting frontend

---

## Next Steps

After setup, the following features are ready to be implemented:
1. Error handling middleware
2. Authentication (JWT)
3. Validation (Zod)
4. Security middleware (Helmet, rate limiting)
5. Search & filter endpoints
6. Tests

See `ARCHITECTURE_ANALYSIS.md` for the full migration plan.


