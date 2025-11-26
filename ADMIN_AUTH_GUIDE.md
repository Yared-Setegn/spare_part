# Admin Authentication System

## Overview
Secure admin authentication system with default credentials and the ability to change email and password after login.

## Default Credentials
- **Email:** aa@gmail.com
- **Password:** qwer1234

⚠️ **Important:** Change these credentials immediately after first login for security!

## Features

### 1. Admin Login
- Dedicated admin login page at `/admin/login`
- Secure JWT-based authentication
- Password visibility toggle
- Error handling with user-friendly messages

### 2. Authentication Protection
- Admin dashboard requires login
- Automatic redirect to login page if not authenticated
- Token stored in localStorage
- Session persists across page refreshes

### 3. Credentials Management
- Change email address
- Change password (requires current password)
- Update admin name
- Security warning for default password
- Automatic logout after password change

### 4. Security Features
- Passwords hashed with bcrypt (10 salt rounds)
- JWT tokens with 7-day expiration
- Current password required for any changes
- Email uniqueness validation
- Password minimum length (6 characters)
- Separate Admin model from User model

## Usage

### First Time Setup
1. Start the server - default admin is created automatically
2. Navigate to `/admin/login`
3. Login with default credentials:
   - Email: aa@gmail.com
   - Password: qwer1234
4. You'll see a security warning about the default password
5. Go to the "Security" tab in the admin dashboard
6. Change your email and password

### Changing Credentials
1. Login to admin dashboard
2. Click on the "Security" tab
3. Fill in the form:
   - Update name (optional)
   - Update email (optional)
   - Enter current password (required)
   - Enter new password (optional)
   - Confirm new password
4. Click "Save Changes"
5. If password was changed, you'll be logged out and redirected to login

### Logout
- Click the "Logout" button in the top right of the admin dashboard
- This clears your session and redirects to login page

## API Endpoints

### POST /api/admin/login
Login as admin
```json
{
  "email": "aa@gmail.com",
  "password": "qwer1234"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "token": "jwt-token-here",
    "admin": {
      "id": "admin-id",
      "email": "aa@gmail.com",
      "name": "Admin",
      "isDefaultPassword": true
    }
  }
}
```

### GET /api/admin/profile
Get admin profile (requires authentication)

Headers:
```
Authorization: Bearer <token>
```

### PUT /api/admin/credentials
Update admin credentials (requires authentication)

Headers:
```
Authorization: Bearer <token>
```

Body:
```json
{
  "currentPassword": "current-password",
  "email": "newemail@example.com",
  "password": "newpassword123",
  "name": "New Name"
}
```

## Files Created/Modified

### Backend
- `server/models/Admin.js` - Admin model with password hashing
- `server/services/adminAuthService.js` - Admin authentication business logic
- `server/controllers/adminAuthController.js` - Admin auth HTTP handlers
- `server/routes/adminAuth.js` - Admin auth routes
- `server/middlewares/auth.js` - Updated to support admin tokens
- `server/server.js` - Added admin routes and initialization

### Frontend
- `client/src/pages/AdminLoginPage.js` - Admin login page
- `client/src/components/AdminCredentialsSettings.js` - Credentials management
- `client/src/pages/EnhancedAdminDashboard.js` - Added auth check and security tab
- `client/src/App.js` - Added admin login route

## Security Best Practices

1. **Change Default Credentials:** Always change the default email and password immediately
2. **Strong Passwords:** Use passwords with at least 6 characters (longer is better)
3. **Unique Email:** Use a unique email address for admin access
4. **Regular Updates:** Change your password periodically
5. **Logout:** Always logout when done, especially on shared computers

## Troubleshooting

### Can't Login
- Verify you're using the correct credentials
- Check if the server is running
- Check browser console for errors
- Verify MongoDB is connected

### Forgot Password
- If you forgot the password, you can reset it via MongoDB:
  1. Connect to MongoDB
  2. Delete the admin document from the `admins` collection
  3. Restart the server (default admin will be recreated)

### Token Expired
- Tokens expire after 7 days
- Simply login again to get a new token

## Development Notes

- Default admin is created automatically on server start if no admin exists
- Admin tokens are separate from user tokens
- Admin role is stored in JWT payload
- Middleware checks for admin role on protected routes
