# Spare Parts E-Commerce Platform

A full-stack e-commerce platform for managing and selling automotive spare parts, built with React, Node.js, Express, and MongoDB.

## 🚀 Features

- **Product Management**: CRUD operations for products with image uploads
- **Order Management**: Complete order lifecycle management
- **Authentication**: JWT-based authentication with role-based access control
- **Search & Filter**: Advanced product search and filtering
- **Pagination**: Efficient data pagination
- **Security**: Helmet.js, rate limiting, input validation
- **Admin Panel**: Full admin interface for managing products and orders
- **Responsive Design**: Modern, mobile-friendly UI

## 📋 Prerequisites

- Node.js 18+ 
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## 🛠️ Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd spare_part
```

### 2. Install dependencies
```bash
# Install all dependencies (root + server + client)
npm run install:all

# OR manually:
npm install                    # Root dependencies
cd server && npm install       # Backend dependencies
cd ../client && npm install   # Frontend dependencies
```

### 3. Environment Setup

Create `server/.env` file:
```env
MONGO_URI=mongodb://127.0.0.1:27017/spareparts
PORT=5000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_REFRESH_SECRET=your_super_secret_refresh_key_change_this
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d
CLIENT_URL=http://localhost:3000
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

For MongoDB Atlas, use:
```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/spareparts?retryWrites=true&w=majority
```

### 4. Start MongoDB

**Local MongoDB:**
```bash
mongod
```

**MongoDB Atlas:**
- No local setup needed, just update `MONGO_URI` in `.env`

## 🏃 Running the Application

### Development Mode (Both Server + Client)
```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend app on `http://localhost:3000`

### Run Separately

**Backend only:**
```bash
npm run server
# OR
cd server && npm run dev
```

**Frontend only:**
```bash
npm run client
# OR
cd client && npm start
```

## 📁 Project Structure

```
spare_part/
├── client/                 # React frontend
│   ├── src/
│   │   ├── App.js         # Main app component
│   │   ├── pages/         # Page components
│   │   └── components/    # Reusable components
│   └── package.json
│
├── server/                 # Express backend
│   ├── controllers/       # Request handlers
│   ├── services/          # Business logic
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── middlewares/       # Custom middlewares
│   ├── validators/        # Zod validation schemas
│   ├── utils/             # Utility functions
│   ├── tests/             # Test files
│   ├── uploads/           # Image uploads
│   ├── server.js          # Entry point
│   └── package.json
│
├── package.json           # Root package.json
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Products
- `GET /api/products` - Get all products (with search, filter, pagination)
- `GET /api/products/:id` - Get single product
- `GET /api/products/categories` - Get all categories
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get all orders (Admin only)
- `GET /api/orders/:id` - Get single order (Admin only)
- `PUT /api/orders/:id` - Update order status (Admin only)
- `DELETE /api/orders/:id` - Delete order (Admin only)

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for detailed API documentation.

## 🧪 Testing

```bash
cd server
npm test
```

## 🔒 Security Features

- JWT authentication with refresh tokens
- Password hashing with bcrypt
- Role-based access control (admin/user)
- Input validation with Zod
- Helmet.js security headers
- Rate limiting
- CORS configuration
- Environment variable protection

## 📝 Available Scripts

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
- `npm test` - Run tests

### Client
- `npm start` - Run development server
- `npm run build` - Build for production

## 🚀 Deployment

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed deployment instructions.

### Quick Deploy

**Backend (Render/Heroku):**
1. Push code to GitHub
2. Connect repository to Render/Heroku
3. Set environment variables
4. Deploy

**Frontend (Vercel):**
1. Import repository to Vercel
2. Set root directory to `client`
3. Set environment variables
4. Deploy

## 📚 Documentation

- [Architecture Analysis](./ARCHITECTURE_ANALYSIS.md) - Project architecture and migration plan
- [API Documentation](./API_DOCUMENTATION.md) - Complete API reference
- [Deployment Guide](./DEPLOYMENT_GUIDE.md) - Deployment instructions
- [Setup Guide](./SETUP_GUIDE.md) - Detailed setup instructions

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally, or
- Verify MongoDB Atlas connection string
- Check network access in MongoDB Atlas

### Port Already in Use
- Change `PORT` in `server/.env`
- Update `CLIENT_URL` accordingly

### CORS Errors
- Verify `CLIENT_URL` in `server/.env` matches frontend URL
- Check for trailing slashes

### Module Not Found
- Run `npm run install:all` to ensure all dependencies are installed
- Delete `node_modules` and reinstall if needed

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

ISC

## 👤 Author

Yared

---

## 🎯 Next Steps

After setup:
1. Create an admin user via `/api/auth/register` with `role: "admin"`
2. Login to get JWT token
3. Use token to access admin routes
4. Start adding products and managing orders!

For more information, see the documentation files in the root directory.


