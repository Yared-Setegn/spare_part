# 🚨 Quick Fix for Blank Page

## Immediate Steps:

### 1. **Check if servers are running:**
```bash
# Open TWO terminals:

# Terminal 1 - Backend
cd server
npm start

# Terminal 2 - Frontend  
cd client
npm start
```

### 2. **Check Browser Console:**
- Press `F12` in your browser
- Go to "Console" tab
- Look for red errors
- Share any errors you see

### 3. **Check Network:**
- In browser DevTools (F12)
- Go to "Network" tab
- Refresh page
- Check if requests to `/api/products` are failing

### 4. **Verify URL:**
- Make sure you're visiting: `http://localhost:3000`
- NOT `http://localhost:5000` (that's the backend)

### 5. **Hard Refresh:**
- Press `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- This clears cache

## Most Common Issue:

**Backend server not running!**

The frontend needs the backend API to load products. Make sure:
1. Backend is running on port 5000
2. MongoDB is connected
3. No errors in backend terminal

## Test if it's working:

1. Open browser console (F12)
2. Type: `window.location.href`
3. Should show: `http://localhost:3000`
4. Check console for any errors

## If Still Blank:

Please share:
1. **Browser console errors** (F12 → Console → Copy errors)
2. **Terminal output** (from both client and server)
3. **What you see** (completely blank? any text? error message?)

This will help me fix the exact issue!

