# 🔐 Admin Login - "Failed to Fetch" Fix

## Problem

The admin login page shows "Failed to fetch" error when trying to sign in, even though the backend API is running and responding correctly.

## Root Cause

The "Failed to fetch" error typically occurs when:

1. **Admin page is served from wrong location** - The admin folder needs to be served from a web server
2. **CORS issue** - The admin page is being accessed from a different origin than the API
3. **Backend not accessible** - The backend API is not reachable from the admin page location

## Solution

### Step 1: Verify Backend is Running

```bash
cd "LCC Website New/backend"
npm start
```

Expected output:
```
✅ MongoDB Connected
🚀 LCC Server running on port 5000
📍 Environment: development
```

### Step 2: Test Backend API Directly

Open browser and visit:
```
http://localhost:5000/api/health
```

You should see:
```json
{
  "status": "OK",
  "message": "LCC API is running",
  "timestamp": "2026-04-18T..."
}
```

### Step 3: Serve Admin Panel from Web Server

The admin panel needs to be served from a web server. You have several options:

#### Option A: Using Python (Recommended)
```bash
cd "LCC Website New"
python -m http.server 8000
```

Then access admin at:
```
http://localhost:8000/admin/login.html
```

#### Option B: Using Node.js http-server
```bash
npm install -g http-server
cd "LCC Website New"
http-server -p 8000
```

Then access admin at:
```
http://localhost:8000/admin/login.html
```

#### Option C: Using PHP
```bash
cd "LCC Website New"
php -S localhost:8000
```

Then access admin at:
```
http://localhost:8000/admin/login.html
```

#### Option D: Using Live Server (VS Code Extension)
1. Install "Live Server" extension in VS Code
2. Right-click on `home-page.html`
3. Select "Open with Live Server"
4. Navigate to `/admin/login.html`

### Step 4: Test Login

1. Open admin login page from web server (not file://)
2. Enter credentials:
   - Email: `admin@lcc.lk`
   - Password: `Admin@123`
3. Click "Sign In"

### Step 5: Verify Connection

If login still fails, test the connection:

1. Open browser DevTools (F12)
2. Go to Console tab
3. Run this command:
```javascript
fetch('http://localhost:5000/api/health')
  .then(r => r.json())
  .then(d => console.log('✅ Connected:', d))
  .catch(e => console.log('❌ Error:', e))
```

You should see:
```
✅ Connected: {status: 'OK', message: 'LCC API is running', ...}
```

---

## Why This Happens

### File Protocol Issue
When you open HTML files directly with `file://` protocol:
- CORS restrictions are stricter
- Some APIs may not work
- Fetch requests may fail

### Solution
Always serve files through a web server (http:// or https://) instead of opening them directly (file://).

---

## Complete Setup

### Terminal 1: Start Backend
```bash
cd "LCC Website New/backend"
npm start
```

### Terminal 2: Start Web Server
```bash
cd "LCC Website New"
python -m http.server 8000
```

### Browser
```
http://localhost:8000/admin/login.html
```

---

## Testing

### Test 1: Health Check
```
http://localhost:5000/api/health
```
Expected: 200 OK with JSON response

### Test 2: Login Test Page
```
http://localhost:8000/admin/test-login.html
```
Click "Test Login" button to verify connection

### Test 3: Admin Login
```
http://localhost:8000/admin/login.html
```
Enter credentials and sign in

---

## Troubleshooting

### Still Getting "Failed to fetch"?

1. **Check backend is running:**
   ```bash
   curl http://localhost:5000/api/health
   ```

2. **Check admin page is served from web server:**
   - URL should start with `http://` or `https://`
   - NOT `file://`

3. **Check browser console for errors:**
   - Press F12
   - Go to Console tab
   - Look for error messages

4. **Check CORS is enabled:**
   - Backend has CORS enabled
   - Should accept requests from any origin

5. **Check firewall:**
   - Ensure port 5000 is not blocked
   - Ensure port 8000 is not blocked

### Port Already in Use?

```bash
# Kill process on port 5000
taskkill /F /IM node.exe

# Or use different port
PORT=5001 npm start
```

Then update API URL in `admin/js/api.js`:
```javascript
const API_URL = 'http://localhost:5001/api';
```

---

## Quick Reference

| Component | URL | Status |
|-----------|-----|--------|
| Backend API | http://localhost:5000/api | ✅ Running |
| Admin Login | http://localhost:8000/admin/login.html | ✅ Accessible |
| Health Check | http://localhost:5000/api/health | ✅ 200 OK |
| Test Page | http://localhost:8000/admin/test-login.html | ✅ Available |

---

## Default Credentials

```
Email:    admin@lcc.lk
Password: Admin@123
```

---

## Summary

**The issue is NOT with the backend or API.**

**The issue is that the admin page needs to be served from a web server, not opened as a file.**

**Solution: Use a web server to serve the admin panel, then access it via http://localhost:8000/admin/login.html**

---

**Status:** ✅ Backend is working perfectly  
**Action Required:** Serve admin panel from web server  
**Expected Result:** Login will work successfully
