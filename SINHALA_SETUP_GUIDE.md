# 🇱🇰 LCC Website - සම්පූර්ණ Setup මාර්ගෝපදේශය

## 📌 ප්‍රධාන ගැටලුව
Backend server එක MongoDB database එකට connect වෙන්නේ නැහැ. ඒක නිසා API calls වැඩ කරන්නේ නැහැ.

---

## ✅ STEP 1: MongoDB Setup කරන්න

### **Option A: MongoDB Atlas (Cloud - නිර්දේශිත)**

1. **MongoDB Atlas Account එකක් හදාගන්න:**
   - https://www.mongodb.com/cloud/atlas/register වෙබ් අඩවියට යන්න
   - Email එකෙන් account එකක් හදාගන්න (FREE)

2. **Cluster එකක් Create කරන්න:**
   - "Create a Cluster" button එක click කරන්න
   - FREE tier (M0) එක select කරන්න
   - Region එක "Singapore" හෝ "Mumbai" select කරන්න (Sri Lanka වලට වේගවත්)
   - "Create Cluster" click කරන්න

3. **Database User එකක් හදාගන්න:**
   - Left menu එකේ "Database Access" click කරන්න
   - "Add New Database User" click කරන්න
   - Username: `lccadmin`
   - Password: ශක්තිමත් password එකක් දාන්න (උදා: `LCC@2026Secure`)
   - "Built-in Role" එක "Read and write to any database" select කරන්න
   - "Add User" click කරන්න

4. **Network Access Allow කරන්න:**
   - Left menu එකේ "Network Access" click කරන්න
   - "Add IP Address" click කරන්න
   - "Allow Access from Anywhere" click කරන්න (0.0.0.0/0)
   - "Confirm" click කරන්න

5. **Connection String එක Copy කරන්න:**
   - "Database" tab එකට යන්න
   - "Connect" button එක click කරන්න
   - "Connect your application" select කරන්න
   - Connection string එක copy කරන්න (මේ වගේ දෙයක්):
     ```
     mongodb+srv://lccadmin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```

---

### **Option B: Local MongoDB (ඔයාගේ Computer එකේ)**

1. **MongoDB Download කරන්න:**
   - https://www.mongodb.com/try/download/community වෙබ් අඩවියට යන්න
   - Windows version එක download කරන්න
   - Install කරන්න (default settings වලින්)

2. **MongoDB Service Start කරන්න:**
   - Windows Services open කරන්න (Win + R → `services.msc`)
   - "MongoDB Server" service එක හොයාගන්න
   - Right click → "Start" click කරන්න

---

## ✅ STEP 2: Backend Configuration කරන්න

1. **`.env` file එක update කරන්න:**

**MongoDB Atlas භාවිතා කරනවා නම්:**
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database - MongoDB Atlas
MONGODB_URI=mongodb+srv://lccadmin:YOUR_PASSWORD_HERE@cluster0.xxxxx.mongodb.net/lcc_database?retryWrites=true&w=majority

# JWT Secret
JWT_SECRET=lcc_super_secret_key_2026_change_in_production
JWT_EXPIRE=7d

# Admin Credentials
ADMIN_EMAIL=admin@lcc.lk
ADMIN_PASSWORD=Admin@123

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

**Local MongoDB භාවිතා කරනවා නම්:**
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database - Local MongoDB
MONGODB_URI=mongodb://localhost:27017/lcc_database

# JWT Secret
JWT_SECRET=lcc_super_secret_key_2026_change_in_production
JWT_EXPIRE=7d

# Admin Credentials
ADMIN_EMAIL=admin@lcc.lk
ADMIN_PASSWORD=Admin@123

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

**⚠️ වැදගත්:** 
- MongoDB Atlas භාවිතා කරනවා නම් `<password>` කොටස ඔයාගේ actual password එකෙන් replace කරන්න
- `@` character එක password එකේ තියෙනවා නම් `%40` කියලා දාන්න

---

## ✅ STEP 3: Dependencies Install කරන්න

```bash
cd backend
npm install
```

---

## ✅ STEP 4: Admin User එකක් Create කරන්න

```bash
npm run create-admin
```

මේකෙන් admin account එකක් create වෙයි:
- Email: `admin@lcc.lk`
- Password: `Admin@123`

---

## ✅ STEP 5: Backend Server Start කරන්න

### **Option A: PowerShell Script භාවිතා කරලා (Easy)**
```bash
./START_BACKEND.ps1
```

### **Option B: Command Line එකෙන්**
```bash
cd backend
npm start
```

### **Option C: Development Mode (Auto-restart)**
```bash
cd backend
npm run dev
```

---

## ✅ STEP 6: Backend එක Test කරන්න

Browser එකේ මේ URL එක open කරන්න:
```
http://localhost:5000/api/health
```

**Success Response:**
```json
{
  "status": "OK",
  "message": "LCC API is running",
  "timestamp": "2026-04-18T..."
}
```

---

## ✅ STEP 7: Frontend Start කරන්න

### **Option A: Live Server Extension (VS Code)**
1. VS Code එකේ `home-page.html` file එක open කරන්න
2. Right click → "Open with Live Server"

### **Option B: Simple HTTP Server**
```bash
# Python installed නම්
python -m http.server 3000

# හෝ Node.js http-server
npx http-server -p 3000
```

### **Option C: Direct File Open**
- `home-page.html` file එක double click කරලා browser එකේ open කරන්න

---

## ✅ STEP 8: Admin Panel Access කරන්න

1. Browser එකේ open කරන්න:
   ```
   http://localhost:3000/admin/login.html
   ```
   (හෝ file path: `file:///path/to/admin/login.html`)

2. Login Details:
   - Email: `admin@lcc.lk`
   - Password: `Admin@123`

---

## 🔧 Common Issues & Solutions

### **Issue 1: MongoDB Connection Failed**
**Error:** `MongooseServerSelectionError`

**Solution:**
- MongoDB Atlas නම්: Network Access settings check කරන්න
- Local MongoDB නම්: MongoDB service running ද බලන්න
- Connection string එක හරියටම copy කරලා තියෙනවද බලන්න

### **Issue 2: Port Already in Use**
**Error:** `EADDRINUSE: address already in use :::5000`

**Solution:**
```bash
# Port 5000 භාවිතා කරන process එක kill කරන්න
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# හෝ .env file එකේ PORT එක change කරන්න
PORT=5001
```

### **Issue 3: CORS Error**
**Error:** `Access to fetch blocked by CORS policy`

**Solution:**
- Backend server එක running ද බලන්න
- `.env` file එකේ `FRONTEND_URL` එක correct ද බලන්න

### **Issue 4: Admin Login Not Working**
**Solution:**
```bash
# Admin user එක re-create කරන්න
cd backend
npm run create-admin
```

---

## 📊 System Architecture

```
┌─────────────────────────────────────────────────────┐
│                   FRONTEND                          │
│  (home-page.html, admin panel, service pages)       │
│              ↓ API Calls (fetch)                    │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│              BACKEND SERVER                         │
│         (Express.js on Port 5000)                   │
│  Routes: /api/auth, /api/services, etc.             │
│              ↓ Mongoose ODM                         │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│              MONGODB DATABASE                       │
│  (Cloud: MongoDB Atlas OR Local: localhost:27017)   │
│  Collections: users, services, projects, etc.       │
└─────────────────────────────────────────────────────┘
```

---

## 🎯 Quick Start Commands (Summary)

```bash
# 1. Backend Setup
cd backend
npm install
npm run create-admin
npm start

# 2. Frontend (separate terminal)
# Just open home-page.html in browser
# OR use Live Server in VS Code

# 3. Admin Panel
# Open: admin/login.html
# Login: admin@lcc.lk / Admin@123
```

---

## 📞 Support

ගැටලුවක් තියෙනවා නම්:
1. Backend terminal එකේ error messages බලන්න
2. Browser console (F12) එකේ errors බලන්න
3. MongoDB connection string එක හරියටම තියෙනවද verify කරන්න

---

## ✨ Features After Setup

✅ Full website with all pages working
✅ Admin panel for content management
✅ Service pages (Web Design, Marketing, Cloud Storage)
✅ Contact form with database storage
✅ Visitor tracking
✅ File upload functionality
✅ Authentication & Authorization
✅ API rate limiting & security

---

**🎉 Setup Complete! ඔයාගේ LCC website එක දැන් fully functional!**
