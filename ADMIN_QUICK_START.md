# Admin Quick Start Guide

## 🚀 Getting Started

### Step 1: Access Admin Login
Navigate to: **http://localhost:3000/admin/login**

### Step 2: Login with Default Credentials
```
Email: aa@gmail.com
Password: qwer1234
```

### Step 3: Change Your Credentials (IMPORTANT!)
1. After login, you'll see a security warning
2. Click on the **"Security"** tab in the admin dashboard
3. Fill in the form:
   - **Current Password:** qwer1234 (required)
   - **New Email:** your-email@example.com (optional)
   - **New Password:** your-secure-password (optional)
   - **Name:** Your Name (optional)
4. Click **"Save Changes"**
5. If you changed the password, you'll be logged out automatically

### Step 4: Login with New Credentials
Use your new email and password to login

## 📋 Admin Dashboard Features

### Available Tabs:
1. **Dashboard** - Overview and statistics
2. **Products** - Manage products (add, edit, delete)
3. **Orders** - View and manage customer orders
4. **Messages** - Live chat with customers
5. **Profile Settings** - Business info, hours, social media
6. **Security** - Change email and password

## 🔐 Security Tips

✅ **DO:**
- Change default credentials immediately
- Use a strong password (8+ characters)
- Use a unique email address
- Logout when done
- Change password regularly

❌ **DON'T:**
- Share your admin credentials
- Use simple passwords
- Leave admin panel open on shared computers
- Forget to logout

## 🆘 Troubleshooting

### Can't Access Admin Dashboard?
- Make sure you're logged in at `/admin/login`
- Check if your token is valid (tokens expire after 7 days)
- Clear browser cache and try again

### Forgot Password?
Contact the system administrator to reset via database

### Getting "Not Authorized" Error?
- Your session may have expired
- Login again at `/admin/login`

## 📞 Support

For technical issues, check:
- Server logs in terminal
- Browser console (F12)
- `ADMIN_AUTH_GUIDE.md` for detailed documentation
