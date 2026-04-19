# LCC Website - සම්පූර්ණ Setup සහ Run කරන විදිය

## 📋 අවශ්‍ය දේවල්

1. **Node.js** (version 14 හෝ ඊට වැඩි)
   - Download: https://nodejs.org/
   - Check කරන්න: `node --version`

2. **MongoDB** (Local හෝ Cloud)
   - Option 1: MongoDB Atlas (Cloud - Free) - https://www.mongodb.com/cloud/atlas
   - Option 2: Local MongoDB - https://www.mongodb.com/try/download/community

3. **Text Editor** (VS Code recommended)
   - Download: https://code.visualstudio.com/

4. **Web Browser** (Chrome හෝ Firefox)

---

## 🚀 Step 1: Backend Setup කරන්න

### 1.1 Backend Folder එකට යන්න
```bash
cd "LCC Website New/backend"
```

### 1.2 Dependencies Install කරන්න
```bash
npm install
```

මේකෙන් install වෙන packages:
- express (Web server)
- mongoose (MongoDB connection)
- cors (Cross-origin requests)
- dotenv (Environment variables)
- jsonwebtoken (Authentication)
- bcryptjs (Password hashing)
- multer (File uploads)
- helmet (Security)
- compression (Performance)
- morgan (Logging)
- express-rate-limit (Rate limiting)

### 1.3 Environment Variables Setup කරන්න

`.env` file එක open කරලා මේ විදියට edit කරන්න:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/lcc-website
# හෝ MongoDB Atlas use කරනවා නම්:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/lcc-website

# JWT Secret (ඕනෑම random string එකක්)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Server Port
PORT=5000

# Frontend URL (CORS සඳහා)
FRONTEND_URL=*

# Node Environment
NODE_ENV=development
```

### 1.4 Admin Account Create කරන්න

```bash
node scripts/createAdmin.js
```

මේකෙන් default admin account එකක් create වෙයි:
- Email: `admin@lcc.lk`
- Password: `admin123`

---

## 🎯 Step 2: Backend Server Start කරන්න

### Option 1: Normal Mode
```bash
npm start
```

### Option 2: Development Mode (Auto-restart)
```bash
npm run dev
```

**Success Message පෙන්වයි නම්:**
```
🚀 LCC Server running on port 5000
📍 Environment: development
✅ MongoDB Connected
```

**Backend API Test කරන්න:**
Browser එකේ open කරන්න: http://localhost:5000/api/health

පෙන්වන්න ඕන:
```json
{
  "status": "OK",
  "message": "LCC API is running",
  "timestamp": "2026-04-17T..."
}
```

---

## 🌐 Step 3: Frontend Open කරන්න

### 3.1 Live Server Extension Install කරන්න (VS Code)

1. VS Code open කරන්න
2. Extensions (Ctrl+Shift+X) click කරන්න
3. "Live Server" search කරන්න
4. "Live Server" by Ritwick Dey install කරන්න

### 3.2 Home Page Open කරන්න

**Method 1: Live Server Use කරලා (Recommended)**
1. `home-page.html` file එක right-click කරන්න
2. "Open with Live Server" select කරන්න
3. Browser එකේ automatically open වෙයි: http://127.0.0.1:5500/home-page.html

**Method 2: Direct Browser Open කරලා**
1. `home-page.html` file එක double-click කරන්න
2. Browser එකේ open වෙයි

---

## 🔐 Step 4: Admin Panel Access කරන්න

### 4.1 Admin Login Page Open කරන්න

Browser එකේ open කරන්න:
- Live Server: http://127.0.0.1:5500/admin/login.html
- Direct: `admin/login.html` file එක open කරන්න

### 4.2 Login වෙන්න

```
Email: admin@lcc.lk
Password: admin123
```

### 4.3 Admin Dashboard එකේ Content Manage කරන්න

Login වෙලා ඉවර වුණාම Dashboard එකට redirect වෙයි. එතනින්:

1. **Services** - Add/Edit/Delete services
2. **Projects** - Add/Edit/Delete projects
3. **Templates** - Add/Edit/Delete templates
4. **Reviews** - Add/Edit/Delete client reviews
5. **Offers** - Add/Edit/Delete special offers
6. **Contacts** - View contact form submissions
7. **Visitors** - View visitor analytics
8. **Settings** - Manage site settings

---

## 📱 Step 5: Frontend Pages Test කරන්න

### සියලුම Pages:

1. **Home Page**: `home-page.html`
   - Services section - Admin එකෙන් add කරපු services පෙන්වයි
   - Reviews section - Admin එකෙන් add කරපු reviews පෙන්වයි
   - Auto-refresh every 30 seconds

2. **Software Page**: `frontend/pages/software.html`
   - Software category services පෙන්වයි
   - Software projects පෙන්වයි
   - Reviews පෙන්වයි

3. **Web Design Page**: `frontend/pages/web-design.html`
   - Web design services පෙන්වයි
   - Web projects පෙන්වයි
   - Pricing plans පෙන්වයි

4. **Mobile Page**: `frontend/pages/mobile.html`
   - Mobile app services පෙන්වයි
   - Mobile projects පෙන්වයි

5. **Marketing Page**: `frontend/pages/marketing.html`
   - Marketing services පෙන්වයි
   - Special offers පෙන්වයි

6. **Cloud Page**: `frontend/pages/cloud.html`
   - Cloud storage services පෙන්වයි

---

## ✅ Step 6: Live Updates Test කරන්න

### Test කරන විදිය:

1. **Admin Panel Open කරන්න** (එක browser tab එකක)
   - http://127.0.0.1:5500/admin/login.html

2. **Frontend Page Open කරන්න** (වෙනත් browser tab එකක)
   - http://127.0.0.1:5500/home-page.html

3. **Admin Panel එකෙන් Service එකක් Add කරන්න:**
   - Dashboard → Services → Add New Service
   - Title: "Test Service"
   - Description: "This is a test service"
   - Category: "software"
   - Icon: "💻"
   - Click "Save"

4. **Frontend Page එකේ බලන්න:**
   - 30 seconds wait කරන්න (auto-refresh)
   - නැත්නම් page එක refresh කරන්න
   - New service එක පෙන්වයි!

---

## 🔧 Troubleshooting

### Problem 1: Backend Start වෙන්නේ නැහැ

**Error: `Cannot find module 'express'`**
```bash
cd "LCC Website New/backend"
npm install
```

**Error: `MongoDB connection failed`**
- MongoDB running ද check කරන්න
- `.env` file එකේ `MONGODB_URI` correct ද check කරන්න
- MongoDB Atlas use කරනවා නම් IP whitelist කරලා තියෙනවාද check කරන්න

**Error: `Port 5000 already in use`**
```bash
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# හෝ .env file එකේ PORT එක වෙනස් කරන්න
PORT=5001
```

### Problem 2: Frontend API Calls වැඩ කරන්නේ නැහැ

**CORS Error:**
- Backend `.env` file එකේ `FRONTEND_URL=*` තියෙනවාද check කරන්න
- Backend restart කරන්න

**API Not Available:**
- Backend running ද check කරන්න: http://localhost:5000/api/health
- Browser console එකේ errors check කරන්න (F12)

### Problem 3: Admin Login වෙන්නේ නැහැ

**Invalid Credentials:**
```bash
cd "LCC Website New/backend"
node scripts/createAdmin.js
```

**Token Errors:**
- Browser localStorage clear කරන්න (F12 → Application → Local Storage → Clear)
- Login again

### Problem 4: Live Updates වැඩ කරන්නේ නැහැ

**Check කරන්න:**
1. Backend running ද?
2. Browser console එකේ errors තියෙනවාද?
3. Network tab එකේ API calls යනවාද?
4. 30 seconds wait කරලා තියෙනවාද?

---

## 📊 API Endpoints Reference

### Public Endpoints (Authentication නැතිව)
```
GET  /api/health              - Health check
GET  /api/services            - Get visible services
GET  /api/projects            - Get visible projects
GET  /api/projects?category=software - Filter by category
GET  /api/templates           - Get visible templates
GET  /api/reviews             - Get visible reviews
GET  /api/offers              - Get active offers
POST /api/contacts            - Submit contact form
POST /api/visitors/track      - Track visitor
GET  /api/settings            - Get settings
```

### Protected Endpoints (Authentication ඕන)
```
POST /api/auth/login          - Login
GET  /api/auth/me             - Get current user

GET  /api/services/all        - Get all services (Admin)
POST /api/services            - Create service (Admin)
PUT  /api/services/:id        - Update service (Admin)
DELETE /api/services/:id      - Delete service (Admin)

GET  /api/projects/all        - Get all projects (Admin)
POST /api/projects            - Create project (Admin)
PUT  /api/projects/:id        - Update project (Admin)
DELETE /api/projects/:id      - Delete project (Admin)

... (Similar for templates, reviews, offers, contacts, visitors, settings)
```

---

## 🎨 Features Summary

### ✅ Admin Panel Features:
- 🔐 Secure authentication (JWT)
- 📊 Dashboard with statistics
- 📝 CRUD operations for all content
- 📁 File upload support
- 👥 User management
- 📈 Visitor analytics
- ⚙️ Settings management

### ✅ Frontend Features:
- 🎨 Modern glassmorphism design
- 📱 Fully responsive (mobile, tablet, desktop)
- ⚡ Fast loading with optimized assets
- 🔄 Live updates (30 second refresh)
- 🎭 Smooth animations (AOS)
- 📧 Contact form integration
- 🌐 Multi-page navigation
- 💬 WhatsApp integration
- 📊 Visitor tracking

### ✅ Backend Features:
- 🚀 RESTful API
- 🔒 JWT authentication
- 🛡️ Security (Helmet, Rate limiting)
- 📦 MongoDB database
- 📁 File upload (Multer)
- 🔍 Advanced filtering
- 📊 Analytics tracking
- ⚡ Performance optimization (Compression)

---

## 🎯 Quick Start Commands

```bash
# 1. Backend Setup
cd "LCC Website New/backend"
npm install
node scripts/createAdmin.js
npm start

# 2. Frontend Open
# VS Code එකෙන් home-page.html right-click → Open with Live Server

# 3. Admin Login
# Browser: http://127.0.0.1:5500/admin/login.html
# Email: admin@lcc.lk
# Password: admin123
```

---

## 📞 Support

Issues තියෙනවා නම්:
1. Backend console එකේ errors check කරන්න
2. Browser console එකේ errors check කරන්න (F12)
3. MongoDB connection check කරන්න
4. Port conflicts check කරන්න

---

## 🎉 Success!

සියල්ල හරියට වැඩ කරනවා නම්:
- ✅ Backend running on http://localhost:5000
- ✅ Frontend running on http://127.0.0.1:5500
- ✅ Admin panel accessible
- ✅ Live updates working
- ✅ All pages loading correctly

දැන් ඔබට admin panel එකෙන් content manage කරලා, frontend එකේ live updates බලන්න පුළුවන්! 🚀
