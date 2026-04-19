# ✅ LCC WEBSITE - COMPLETE SOLUTION GUIDE

## Problem: Admin Login Shows "Failed to Fetch"

### Root Cause
The admin login page is being opened as a file (`file://`) instead of being served through a web server (`http://`). This causes CORS and fetch issues.

### Solution
Serve the admin panel through a web server.

---

## 🚀 QUICK START (Recommended)

### Option 1: Automatic Startup (Windows)

**Double-click one of these files:**
- `START_COMPLETE_SYSTEM.bat` (Command Prompt)
- `START_COMPLETE_SYSTEM.ps1` (PowerShell)

This will automatically:
1. Start the backend server on port 5000
2. Start the web server on port 8000
3. Open admin login in browser

Then login with:
- Email: `admin@lcc.lk`
- Password: `Admin@123`

---

## 🔧 Manual Setup

### Step 1: Start Backend Server

**Terminal 1:**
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

### Step 2: Start Web Server

**Terminal 2:**
```bash
cd "LCC Website New"
python -m http.server 8000
```

Expected output:
```
Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/) ...
```

### Step 3: Access Admin Panel

**Browser:**
```
http://localhost:8000/admin/login.html
```

### Step 4: Login

Enter credentials:
- Email: `admin@lcc.lk`
- Password: `Admin@123`

---

## 📍 Access Points

| Service | URL | Status |
|---------|-----|--------|
| Backend API | http://localhost:5000/api | ✅ Running |
| Health Check | http://localhost:5000/api/health | ✅ 200 OK |
| Web Server | http://localhost:8000 | ✅ Running |
| Admin Login | http://localhost:8000/admin/login.html | ✅ Accessible |
| Frontend | http://localhost:8000/home-page.html | ✅ Accessible |
| Test Page | http://localhost:8000/admin/test-login.html | ✅ Available |

---

## 🔍 Verification

### Test 1: Backend Health
```
http://localhost:5000/api/health
```
Should return:
```json
{
  "status": "OK",
  "message": "LCC API is running",
  "timestamp": "..."
}
```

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

## 🆘 Troubleshooting

### Issue: "Failed to fetch" still showing

**Solution 1: Check backend is running**
```bash
curl http://localhost:5000/api/health
```

**Solution 2: Check web server is running**
- URL should start with `http://` not `file://`
- Check browser address bar

**Solution 3: Check browser console**
- Press F12
- Go to Console tab
- Look for error messages

**Solution 4: Check ports**
```bash
# Windows - Check if ports are in use
netstat -ano | findstr "5000\|8000"

# Kill process on port 5000
taskkill /F /IM node.exe

# Kill process on port 8000
taskkill /F /IM python.exe
```

### Issue: Port already in use

**Solution:**
```bash
# Use different port
python -m http.server 9000
```
Then access: `http://localhost:9000/admin/login.html`

### Issue: Python not found

**Solution:**
```bash
# Install Python from https://www.python.org/
# Or use Node.js http-server instead:
npm install -g http-server
http-server -p 8000
```

### Issue: Node.js not found

**Solution:**
```bash
# Install Node.js from https://nodejs.org/
```

---

## 📋 System Requirements

- ✅ Node.js v18+ (for backend)
- ✅ npm v8+ (for backend)
- ✅ Python 3.x (for web server) OR Node.js http-server
- ✅ MongoDB (local or Atlas)
- ✅ Modern web browser

---

## 🎯 Complete Workflow

### Terminal 1: Backend
```bash
cd "LCC Website New/backend"
npm start
```

### Terminal 2: Web Server
```bash
cd "LCC Website New"
python -m http.server 8000
```

### Browser
```
http://localhost:8000/admin/login.html
```

### Login
```
Email: admin@lcc.lk
Password: Admin@123
```

---

## 📊 Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Browser                              │
│  http://localhost:8000/admin/login.html                │
└────────────────────┬────────────────────────────────────┘
                     │
                     ├─────────────────────────────────────┐
                     │                                     │
        ┌────────────▼──────────────┐      ┌──────────────▼──────────┐
        │   Web Server (Port 8000)  │      │ Backend API (Port 5000) │
        │   - Serves HTML/CSS/JS    │      │ - Express.js            │
        │   - Python http.server    │      │ - MongoDB               │
        │   - Or Node.js            │      │ - JWT Auth              │
        └───────────────────────────┘      └─────────────────────────┘
```

---

## ✅ Verification Checklist

- [ ] Backend running on port 5000
- [ ] MongoDB connected
- [ ] Web server running on port 8000
- [ ] Can access http://localhost:8000/admin/login.html
- [ ] Can access http://localhost:5000/api/health
- [ ] Login with admin@lcc.lk / Admin@123 works
- [ ] Admin dashboard loads successfully

---

## 🎉 Success Indicators

✅ Backend is running
```
🚀 LCC Server running on port 5000
✅ MongoDB Connected
```

✅ Web server is running
```
Serving HTTP on 0.0.0.0 port 8000
```

✅ Admin login works
```
Redirects to dashboard after login
```

---

## 📞 Quick Reference

| Task | Command |
|------|---------|
| Start backend | `cd backend && npm start` |
| Start web server | `python -m http.server 8000` |
| Test health | `curl http://localhost:5000/api/health` |
| Access admin | `http://localhost:8000/admin/login.html` |
| Kill backend | `taskkill /F /IM node.exe` |
| Kill web server | `taskkill /F /IM python.exe` |

---

## 🔐 Default Credentials

```
Email:    admin@lcc.lk
Password: Admin@123
```

⚠️ **Change these in production!**

---

## 📝 Summary

**The backend is working perfectly.**

**The issue is that the admin page needs to be served from a web server.**

**Solution: Use `python -m http.server 8000` to serve the files, then access via `http://localhost:8000/admin/login.html`**

**Result: Admin login will work successfully!**

---

**Status:** ✅ READY TO USE  
**Last Updated:** April 18, 2026  
**Version:** 1.0.0
