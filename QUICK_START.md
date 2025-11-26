# Quick Start Guide
## Get Up and Running in 3 Steps

---

## 🚀 Automated Setup (Recommended)

### Option 1: One-Command Setup
```bash
npm run setup
```

This will:
- ✅ Create `server/.env` file
- ✅ Install all dependencies
- ✅ Create uploads directory
- ✅ Verify setup

### Option 2: Manual Setup

#### Step 1: Install Dependencies
```bash
npm run install:all
```

#### Step 2: Create Environment File
The `server/.env` file should already exist. If not, create it with:
```env
MONGO_URI=mongodb://127.0.0.1:27017/spareparts
PORT=5000
NODE_ENV=development
JWT_SECRET=spare_parts_super_secret_jwt_key_change_in_production_2024
JWT_REFRESH_SECRET=spare_parts_super_secret_refresh_key_change_in_production_2024
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d
CLIENT_URL=http://localhost:3000
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

#### Step 3: Start MongoDB
```bash
# Local MongoDB
mongod

# OR use MongoDB Atlas (update MONGO_URI in .env)
```

---

## 🏃 Start the Application

### Start Both Server + Client
```bash
npm run dev
```

This starts:
- Backend: http://localhost:5000
- Frontend: http://localhost:3000

### Or Start Separately
```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm run client
```

---

## 👤 Create Admin User

### Automated (Recommended)
```bash
npm run create-admin
```

Follow the prompts to create an admin user.

### Manual (via API)
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "admin123",
    "role": "admin"
  }'
```

### Login to Get Token
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123"
  }'
```

Save the token from the response!

---

## ✅ Verify Everything Works

### 1. Check Health
```bash
curl http://localhost:5000/api/health
```

Should return: `{"status":"ok",...}`

### 2. Test Products (Public)
```bash
curl http://localhost:5000/api/products
```

### 3. Test Admin Route (Requires Token)
```bash
curl -X GET http://localhost:5000/api/products \
  -H "Authorization: Bearer <your_token>"
```

### 4. Open Frontend
Visit: http://localhost:3000

---

## 🎯 You're Ready!

The platform is now running. You can:
- Browse products on the frontend
- Create products via admin panel (with token)
- Create orders
- Manage everything through the API

---

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Or update `MONGO_URI` in `server/.env` for Atlas

### Port Already in Use
- Change `PORT` in `server/.env`
- Update `CLIENT_URL` accordingly

### Dependencies Error
- Delete `node_modules` folders
- Run `npm run install:all` again

### Server Not Starting
- Check `server/.env` exists
- Verify MongoDB connection
- Check logs for errors

---

## 📚 Next Steps

- Read [README.md](./README.md) for full documentation
- Check [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for API details
- See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for production deployment

**Happy coding! 🎉**


