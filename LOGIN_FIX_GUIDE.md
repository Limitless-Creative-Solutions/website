# Admin Login Issue Fix - සිංහලෙන්

## Problem: Login වෙන්න බැහැ

Login page එකේ email සහ password දාලා login කරද්දී වැඩ කරන්නේ නැත්නම් මේ steps follow කරන්න.

---

## Step 1: Backend Running ද Check කරන්න

### Backend Start කරන්න:
```bash
cd "LCC Website New/backend"
npm start
```

### Success Message පෙන්වන්න ඕන:
```
🚀 LCC Server running on port 5000
📍 Environment: development
✅ MongoDB Connected
```

### Backend Test කරන්න:
Browser එකේ open කරන්න: http://localhost:5000/api/health

**පෙන්වන්න ඕන:**
```json
{
  "status": "OK",
  "message": "LCC API is running",
  "timestamp": "2026-04-17T..."
}
```

**❌ Backend running නැත්නම්:**
- Terminal එකේ errors check කරන්න
- Port 5000 already in use නම් `.env` file එකේ PORT වෙනස් කරන්න

---

## Step 2: MongoDB Connected ද Check කරන්න

### MongoDB Connection Error නම්:

**Error Message:**
```
❌ MongoDB Connection Error: connect ECONNREFUSED
```

**Fix:**

#### Option A: MongoDB Atlas Use කරන්න (Recommended)

1. **MongoDB Atlas Account එකක් හදාගන්න:**
   - https://www.mongodb.com/cloud/atlas/register

2. **Free Cluster Create කරන්න**

3. **Connection String Copy කරන්න**

4. **`.env` File Update කරන්න:**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/lcc_database?retryWrites=true&w=majority
   ```

5. **Backend Restart කරන්න:**
   ```bash
   npm start
   ```

#### Option B: Local MongoDB Install කරන්න

1. Download: https://www.mongodb.com/try/download/community
2. Install කරන්න (Complete installation)
3. Service start කරන්න:
   - Windows Search → "Services"
   - "MongoDB Server" → Right-click → Start
4. Backend restart කරන්න

---

## Step 3: Admin User Create කරන්න

Backend running සහ MongoDB connected නම්, admin user create කරන්න:

```bash
cd "LCC Website New/backend"
node scripts/createAdmin.js
```

**Success Message:**
```
✅ Admin user created successfully!
Email: admin@lcc.lk
Password: Admin@123
```

**❌ Error නම්:**

### Error: "User already exists"
Admin user දැනටමත් create කරලා තියෙනවා. Login credentials use කරන්න:
- Email: `admin@lcc.lk`
- Password: `Admin@123`

### Error: "Cannot find module"
```bash
npm install
node scripts/createAdmin.js
```

---

## Step 4: Login Page Test කරන්න

### 1. Login Page Open කරන්න:
- Path: `admin/login.html`
- Live Server: http://127.0.0.1:5500/admin/login.html

### 2. Credentials Enter කරන්න:
```
Email: admin@lcc.lk
Password: Admin@123
```

### 3. "Sign In" Click කරන්න

### 4. Browser Console Check කරන්න (F12):

**Success නම්:**
```
Login successful
Redirecting to dashboard...
```

**Error නම්:**
```
API Error: Failed to fetch
```
හෝ
```
Invalid credentials
```

---

## Common Errors & Fixes

### Error 1: "Failed to fetch" / "Network Error"

**Reason:** Backend running නැහැ හෝ wrong URL

**Fix:**
1. Backend running ද check කරන්න: http://localhost:5000/api/health
2. `admin/js/api.js` file එකේ API_URL check කරන්න:
   ```javascript
   const API_URL = 'http://localhost:5000/api';
   ```

### Error 2: "Invalid credentials"

**Reason:** Wrong email/password හෝ user නැහැ

**Fix:**
1. Admin user create කරන්න:
   ```bash
   node scripts/createAdmin.js
   ```
2. Correct credentials use කරන්න:
   - Email: `admin@lcc.lk`
   - Password: `Admin@123`

### Error 3: "CORS Error"

**Reason:** Backend CORS configuration issue

**Fix:**
1. `.env` file එකේ check කරන්න:
   ```env
   FRONTEND_URL=*
   ```
2. Backend restart කරන්න

### Error 4: "Account is deactivated"

**Reason:** User account deactivated කරලා තියෙනවා

**Fix:**
MongoDB එකේ user document එකේ `isActive: true` set කරන්න හෝ new admin user create කරන්න.

---

## Step 5: Manual Admin User Creation (Advanced)

createAdmin.js script එක වැඩ කරන්නේ නැත්නම්, manually create කරන්න:

### Method 1: MongoDB Compass Use කරලා

1. MongoDB Compass open කරන්න
2. Connect: `mongodb://localhost:27017`
3. Database: `lcc_database`
4. Collection: `users`
5. "Insert Document" click කරන්න
6. මේ data paste කරන්න:
   ```json
   {
     "name": "Admin",
     "email": "admin@lcc.lk",
     "password": "$2a$10$YourHashedPasswordHere",
     "role": "admin",
     "isActive": true,
     "createdAt": "2026-04-17T00:00:00.000Z"
   }
   ```

### Method 2: MongoDB Shell Use කරලා

```bash
mongosh

use lcc_database

db.users.insertOne({
  name: "Admin",
  email: "admin@lcc.lk",
  password: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi",
  role: "admin",
  isActive: true,
  createdAt: new Date()
})
```

**Note:** Password hash එක `Admin@123` සඳහා

---

## Step 6: Test Complete Flow

### 1. Backend Check:
```bash
# Terminal 1:
cd "LCC Website New/backend"
npm start

# පෙන්වන්න ඕන:
✅ MongoDB Connected
🚀 LCC Server running on port 5000
```

### 2. Health Check:
Browser: http://localhost:5000/api/health
```json
{"status": "OK"}
```

### 3. Login Test:
Browser: http://127.0.0.1:5500/admin/login.html
- Email: `admin@lcc.lk`
- Password: `Admin@123`
- Click "Sign In"

### 4. Success:
- Redirect to dashboard: `admin/index.html`
- Dashboard loads with statistics

---

## Quick Debug Checklist

✅ Backend running? → `npm start`
✅ MongoDB connected? → Check terminal for "MongoDB Connected"
✅ Admin user exists? → `node scripts/createAdmin.js`
✅ Correct credentials? → `admin@lcc.lk` / `Admin@123`
✅ Browser console errors? → Press F12 and check Console tab
✅ Network requests? → Press F12 → Network tab → Check API calls

---

## Still Not Working?

### Get Detailed Error Info:

1. **Backend Terminal:**
   - Copy complete error message
   - Check for MongoDB connection errors
   - Check for port conflicts

2. **Browser Console (F12):**
   - Check Console tab for JavaScript errors
   - Check Network tab for failed API requests
   - Look for CORS errors

3. **Test API Directly:**
   ```bash
   # Using curl (Git Bash):
   curl -X POST http://localhost:5000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"admin@lcc.lk","password":"Admin@123"}'
   ```

   **Expected Response:**
   ```json
   {
     "success": true,
     "message": "Login successful",
     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
     "user": {
       "id": "...",
       "name": "Admin",
       "email": "admin@lcc.lk",
       "role": "admin"
     }
   }
   ```

---

## Alternative: Reset Everything

සියල්ල reset කරලා fresh start කරන්න:

```bash
# 1. Stop backend (Ctrl+C)

# 2. Clear database (MongoDB Compass හෝ mongosh):
use lcc_database
db.dropDatabase()

# 3. Restart backend:
npm start

# 4. Create admin user:
node scripts/createAdmin.js

# 5. Try login again
```

---

## Summary

Login වැඩ කරන්න ඕන:
1. ✅ Backend running (`npm start`)
2. ✅ MongoDB connected (Atlas හෝ Local)
3. ✅ Admin user created (`node scripts/createAdmin.js`)
4. ✅ Correct credentials (`admin@lcc.lk` / `Admin@123`)
5. ✅ No CORS errors (`.env` file එකේ `FRONTEND_URL=*`)

මේ steps follow කරලා තවමත් issue එකක් තියෙනවා නම්, error message එක copy කරලා මට show කරන්න! 🚀
