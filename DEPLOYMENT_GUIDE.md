# Deployment Guide
## Spare Parts E-Commerce Platform

---

## Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account (or local MongoDB)
- Git repository
- Accounts on hosting platforms (Render/Heroku for backend, Vercel for frontend)

---

## Backend Deployment (Render/Heroku)

### Option 1: Render

1. **Create Render Account**
   - Go to https://render.com
   - Sign up/login

2. **Create New Web Service**
   - Click "New +" → "Web Service"
   - Connect your Git repository
   - Select the repository

3. **Configure Service**
   - **Name**: `spare-parts-api` (or your choice)
   - **Environment**: `Node`
   - **Build Command**: `cd server && npm install`
   - **Start Command**: `cd server && npm start`
   - **Root Directory**: Leave empty (or set to repository root)

4. **Environment Variables**
   Add these in Render dashboard:
   ```
   NODE_ENV=production
   PORT=10000
   MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/spareparts?retryWrites=true&w=majority
   JWT_SECRET=your_super_secret_jwt_key_production
   JWT_REFRESH_SECRET=your_super_secret_refresh_key_production
   CLIENT_URL=https://your-frontend-domain.vercel.app
   MAX_FILE_SIZE=5242880
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Render will build and deploy automatically

### Option 2: Heroku

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku App**
   ```bash
   heroku create spare-parts-api
   ```

4. **Set Environment Variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set MONGO_URI=mongodb+srv://...
   heroku config:set JWT_SECRET=your_secret
   heroku config:set JWT_REFRESH_SECRET=your_refresh_secret
   heroku config:set CLIENT_URL=https://your-frontend.vercel.app
   ```

5. **Set Buildpack**
   ```bash
   heroku buildpacks:set heroku/nodejs
   ```

6. **Create Procfile**
   Create `server/Procfile`:
   ```
   web: node server.js
   ```

7. **Deploy**
   ```bash
   git push heroku main
   ```

---

## Frontend Deployment (Vercel)

1. **Create Vercel Account**
   - Go to https://vercel.com
   - Sign up/login with GitHub

2. **Import Project**
   - Click "New Project"
   - Import your Git repository
   - Select the repository

3. **Configure Project**
   - **Framework Preset**: Create React App
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`

4. **Environment Variables**
   Add these in Vercel dashboard:
   ```
   REACT_APP_API_URL=https://your-backend.render.com
   ```

5. **Update Frontend API Calls**
   Update `client/src` files to use `process.env.REACT_APP_API_URL` instead of hardcoded URLs

6. **Deploy**
   - Click "Deploy"
   - Vercel will build and deploy automatically

---

## MongoDB Atlas Setup

1. **Create Cluster**
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up/login
   - Create a new cluster (free tier available)

2. **Create Database User**
   - Go to "Database Access"
   - Add new database user
   - Save username and password

3. **Whitelist IP Addresses**
   - Go to "Network Access"
   - Add IP address: `0.0.0.0/0` (for all IPs) or specific IPs

4. **Get Connection String**
   - Go to "Clusters" → "Connect"
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` with your database user password

5. **Update Environment Variables**
   - Use the connection string in your backend `MONGO_URI`

---

## Post-Deployment Checklist

### Backend
- [ ] Health endpoint works: `https://your-api.render.com/api/health`
- [ ] MongoDB connection successful
- [ ] Environment variables set correctly
- [ ] CORS allows frontend domain
- [ ] File uploads working (check uploads directory)

### Frontend
- [ ] API calls point to production backend
- [ ] Environment variables set
- [ ] Build completes successfully
- [ ] All routes work correctly
- [ ] Images load from backend

### Security
- [ ] JWT secrets are strong and unique
- [ ] CORS only allows your frontend domain
- [ ] Rate limiting is active
- [ ] Helmet security headers enabled
- [ ] No sensitive data in client code

---

## Environment Variables Summary

### Backend (.env)
```env
NODE_ENV=production
PORT=10000
MONGO_URI=mongodb+srv://...
JWT_SECRET=strong_secret_here
JWT_REFRESH_SECRET=strong_refresh_secret_here
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d
CLIENT_URL=https://your-frontend.vercel.app
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

### Frontend (.env)
```env
REACT_APP_API_URL=https://your-backend.render.com
```

---

## Troubleshooting

### Backend Issues

**MongoDB Connection Failed**
- Check MongoDB Atlas network access (IP whitelist)
- Verify connection string format
- Check username/password

**CORS Errors**
- Ensure `CLIENT_URL` matches frontend domain exactly
- Check for trailing slashes

**File Upload Issues**
- Verify uploads directory exists
- Check file size limits
- Ensure write permissions

### Frontend Issues

**API Calls Fail**
- Verify `REACT_APP_API_URL` is set correctly
- Check CORS settings on backend
- Verify backend is running

**Build Fails**
- Check Node version compatibility
- Verify all dependencies installed
- Check for TypeScript/ESLint errors

---

## Monitoring

### Recommended Tools
- **Uptime Monitoring**: UptimeRobot, Pingdom
- **Error Tracking**: Sentry
- **Logs**: Render/Heroku logs, or external service like Logtail
- **Analytics**: Google Analytics for frontend

### Health Checks
Set up monitoring to ping:
- `https://your-api.render.com/api/health`
- Should return `{"status":"ok"}`

---

## Scaling Considerations

1. **Database**: Upgrade MongoDB Atlas tier as needed
2. **File Storage**: Consider cloud storage (AWS S3, Cloudinary) for images
3. **CDN**: Use Vercel's CDN for frontend assets
4. **Caching**: Add Redis for session/token caching
5. **Load Balancing**: Use multiple backend instances if needed

---

## Backup Strategy

1. **Database**: MongoDB Atlas provides automatic backups
2. **Code**: Git repository serves as code backup
3. **Environment Variables**: Store securely (use password manager)
4. **Uploads**: Consider cloud storage with versioning

---

## Support

For issues:
1. Check application logs
2. Verify environment variables
3. Test endpoints with Postman/curl
4. Check MongoDB Atlas dashboard
5. Review deployment platform status pages


