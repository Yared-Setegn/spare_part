# 🔧 Troubleshooting Guide

## If You See a Blank Page

### Step 1: Check Browser Console
1. Open browser (F12 or Right-click → Inspect)
2. Go to "Console" tab
3. Look for any red errors
4. Share the error messages

### Step 2: Check if Server is Running
```bash
# In root directory
npm run dev
```

This should start both:
- Backend server on http://localhost:5000
- Frontend on http://localhost:3000

### Step 3: Check Network Tab
1. Open browser DevTools (F12)
2. Go to "Network" tab
3. Refresh page
4. Look for failed requests (red)
5. Check if `/api/products` is loading

### Step 4: Verify Files Exist
All these files should exist:
- ✅ `client/src/pages/HomePage.js`
- ✅ `client/src/components/ProductImage.js`
- ✅ `client/src/components/ProductRating.js`
- ✅ `client/src/components/ProductQuickView.js`
- ✅ `client/src/components/HeroSection.js`
- ✅ `client/src/components/AboutContactSection.js`
- ✅ `client/src/components/StatsCounter.js`
- ✅ `client/src/components/ProductComparison.js`
- ✅ `client/src/components/LiveChatWidget.js`
- ✅ `client/src/components/SocialProof.js`

### Step 5: Clear Cache
1. Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
2. Or clear browser cache

### Step 6: Check Terminal
Look for any error messages in the terminal where you ran `npm run dev`

## Common Issues

### Issue: Blank White Page
**Solution**: Check browser console for JavaScript errors

### Issue: Products Not Loading
**Solution**: 
1. Check if backend server is running
2. Check API URL in `client/src/services/api.js`
3. Verify MongoDB connection

### Issue: Images Not Showing
**Solution**: 
- Images are now fixed size (320px grid, 200px list)
- Check if image URLs are correct
- Check browser console for 404 errors

### Issue: Rating System Not Working
**Solution**:
- Rating component should load when you click "Quick View"
- Check browser console for errors

## Quick Fix Commands

```bash
# Stop all processes
# Press Ctrl+C in terminal

# Clear node_modules and reinstall
cd client
rm -rf node_modules package-lock.json
npm install

cd ../server
rm -rf node_modules package-lock.json
npm install

# Start again
cd ..
npm run dev
```

## Still Not Working?

Please share:
1. Browser console errors (F12 → Console)
2. Terminal output
3. What you see (blank page? error message?)
4. Browser you're using

