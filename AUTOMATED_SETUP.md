# Automated Setup Instructions

## ✅ What I Can Do Automatically

I've created automation scripts to help you set up the project:

### 1. ✅ Created `server/.env` file
The environment file has been created with default values. You may need to update `MONGO_URI` if using MongoDB Atlas.

### 2. ✅ Created Setup Script
Run this to automatically install dependencies:
```bash
npm run setup
```

### 3. ✅ Created Admin User Script
Run this to create an admin user interactively:
```bash
npm run create-admin
```

---

## 🚫 What I Cannot Do (You Need To Do)

I cannot actually run commands on your system, so you need to:

### Step 1: Install Dependencies
```bash
npm run install:all
```

OR use the automated setup:
```bash
npm run setup
```

### Step 2: Start MongoDB
**Local MongoDB:**
```bash
mongod
```

**OR MongoDB Atlas:**
- Just update `MONGO_URI` in `server/.env` with your Atlas connection string
- No local setup needed

### Step 3: Start the Application
```bash
npm run dev
```

This will start both server and client.

### Step 4: Create Admin User
**Option A - Automated (Recommended):**
```bash
npm run create-admin
```

**Option B - Manual:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin",
    "email": "admin@example.com",
    "password": "admin123",
    "role": "admin"
  }'
```

---

## 📋 Complete Setup Checklist

- [ ] Run `npm run setup` OR `npm run install:all`
- [ ] Start MongoDB (local or update Atlas URI in `.env`)
- [ ] Run `npm run dev`
- [ ] Wait for both server and client to start
- [ ] Run `npm run create-admin` to create admin user
- [ ] Test: Visit http://localhost:3000
- [ ] Test API: http://localhost:5000/api/health

---

## 🎯 Quick Commands Reference

```bash
# Setup everything
npm run setup

# Install all dependencies
npm run install:all

# Start both server + client
npm run dev

# Create admin user
npm run create-admin

# Start only server
npm run server

# Start only client
npm run client
```

---

## ⚠️ Important Notes

1. **`.env` file**: I've created `server/.env` but it may be blocked by gitignore. If it doesn't exist, create it manually with the content from `SETUP_GUIDE.md`

2. **MongoDB**: You must start MongoDB yourself:
   - Local: Run `mongod` command
   - Atlas: Just update the connection string in `.env`

3. **Dependencies**: You must run `npm install` commands yourself (I cannot execute them)

4. **Server Start**: You must start the server yourself with `npm run dev`

---

## 🐛 If Something Doesn't Work

1. **Check MongoDB**: Ensure it's running
2. **Check `.env`**: Verify `server/.env` exists and has correct values
3. **Check Ports**: Ensure ports 3000 and 5000 are available
4. **Check Dependencies**: Run `npm run install:all` again
5. **Check Logs**: Look at terminal output for errors

---

## 📞 Need Help?

- See `QUICK_START.md` for step-by-step guide
- See `README.md` for full documentation
- Check error messages in terminal

**The setup scripts are ready - just run the commands! 🚀**


