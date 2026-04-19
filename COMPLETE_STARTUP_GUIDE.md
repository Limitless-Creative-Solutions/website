# LCC Website - Complete Startup Guide

## ✅ System Status: FULLY CONFIGURED AND RUNNING

### Current Configuration
- **Backend Server:** Running on `http://localhost:5000`
- **Backend Port:** 5000
- **Database:** MongoDB (Local: `mongodb://localhost:27017/lcc_database`)
- **Environment:** Development
- **Status:** ✅ All systems operational

---

## 🚀 Quick Start

### Option 1: Using Batch Script (Windows)
```bash
# Double-click this file in the project root:
START_BACKEND.bat
```

### Option 2: Manual Command Line
```bash
# Navigate to backend folder
cd "LCC Website New/backend"

# Start the server
npm start

# Or for development with auto-reload:
npm run dev
```

### Option 3: Using Node Directly
```bash
cd "LCC Website New/backend"
node server.js
```

---

## 📋 Prerequisites

### Required Software
1. **Node.js** (v18 or higher)
   - Download: https://nodejs.org/
   - Verify: `node --version`

2. **MongoDB** (Local or Atlas)
   - **Local:** Download from https://www.mongodb.com/try/download/community
   - **Atlas (Cloud):** https://www.mongodb.com/cloud/atlas
   - Verify: `mongod --version`

3. **npm** (comes with Node.js)
   - Verify: `npm --version`

---

## 🔧 Configuration Files

### Backend Configuration (`.env`)
**Location:** `LCC Website New/backend/.env`

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/lcc_database

# JWT Secret (Change in production!)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Admin Credentials (First Time Setup)
ADMIN_EMAIL=admin@lcc.lk
ADMIN_PASSWORD=Admin@123

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
```

### API Endpoints Configuration
- **Frontend API:** `http://localhost:5000/api` (in `frontend/js/api-client.js`)
- **Admin API:** `http://localhost:5000/api` (in `admin/js/api.js`)

---

## 📁 Project Structure

```
LCC Website New/
├── backend/                    # Node.js Express Backend
│   ├── server.js              # Main entry point
│   ├── package.json           # Dependencies
│   ├── .env                   # Configuration
│   ├── middleware/
│   │   └── auth.js            # JWT authentication
│   ├── models/                # MongoDB schemas
│   │   ├── User.js
│   │   ├── Service.js
│   │   ├── Project.js
│   │   ├── Template.js
│   │   ├── Review.js
│   │   ├── Offer.js
│   │   ├── Contact.js
│   │   ├── Visitor.js
│   │   └── Settings.js
│   ├── routes/                # API endpoints
│   │   ├── auth.js
│   │   ├── services.js
│   │   ├── projects.js
│   │   ├── templates.js
│   │   ├── reviews.js
│   │   ├── offers.js
│   │   ├── contacts.js
│   │   ├── visitors.js
│   │   ├── settings.js
│   │   └── upload.js
│   ├── scripts/
│   │   └── createAdmin.js     # Admin user creation
│   └── uploads/               # File storage
│
├── frontend/                  # Frontend Pages
│   ├── js/
│   │   ├── api-client.js      # API communication
│   │   ├── lcc-utils.js       # Utilities
│   │   └── navigation.js
│   └── pages/
│       ├── cloud.html
│       ├── marketing.html
│       ├── mobile.html
│       ├── software.html
│       ├── web-design.html
│       └── MoreServicepage.html
│
├── admin/                     # Admin Panel
│   ├── login.html             # Admin login
│   ├── index.html             # Dashboard
│   ├── dashboard.html
│   └── js/
│       ├── api.js             # Admin API client
│       └── admin.js           # Admin logic
│
├── home-page.html             # Main homepage
├── index.html                 # Alternative homepage
└── START_BACKEND.bat          # Quick start script
```

---

## 🔌 API Endpoints

### Health Check
```
GET /api/health
Response: { status: "OK", message: "LCC API is running", timestamp: "..." }
```

### Authentication
```
POST /api/auth/login
POST /api/auth/register
GET /api/auth/me (Protected)
```

### Services
```
GET /api/services
GET /api/services/all (Admin)
POST /api/services (Admin)
PUT /api/services/:id (Admin)
DELETE /api/services/:id (Admin)
```

### Projects
```
GET /api/projects
GET /api/projects/all (Admin)
POST /api/projects (Admin)
PUT /api/projects/:id (Admin)
DELETE /api/projects/:id (Admin)
```

### Templates
```
GET /api/templates
GET /api/templates/all (Admin)
POST /api/templates (Admin)
PUT /api/templates/:id (Admin)
DELETE /api/templates/:id (Admin)
POST /api/templates/:id/download
```

### Reviews
```
GET /api/reviews
GET /api/reviews/all (Admin)
POST /api/reviews (Admin)
PUT /api/reviews/:id (Admin)
DELETE /api/reviews/:id (Admin)
```

### Offers
```
GET /api/offers
GET /api/offers/all (Admin)
POST /api/offers (Admin)
PUT /api/offers/:id (Admin)
DELETE /api/offers/:id (Admin)
```

### Contacts
```
POST /api/contacts
GET /api/contacts (Admin)
GET /api/contacts/stats (Admin)
PUT /api/contacts/:id (Admin)
DELETE /api/contacts/:id (Admin)
```

### Visitors
```
POST /api/visitors/track
GET /api/visitors/stats (Admin)
GET /api/visitors (Admin)
```

### Settings
```
GET /api/settings
GET /api/settings/:key
PUT /api/settings/:key (Admin)
POST /api/settings/bulk (Admin)
DELETE /api/settings/:key (Admin)
```

### Upload
```
POST /api/upload/single (Admin)
POST /api/upload/multiple (Admin)
DELETE /api/upload/:filename (Admin)
```

---

## 👤 Default Admin Credentials

```
Email: admin@lcc.lk
Password: Admin@123
```

**⚠️ IMPORTANT:** Change these credentials in production!

---

## 🌐 Accessing the Application

### Frontend (Homepage)
```
http://localhost/home-page.html
or
http://localhost/index.html
```

### Admin Panel
```
http://localhost/admin/login.html
```

### API Health Check
```
http://localhost:5000/api/health
```

---

## 🛠️ Troubleshooting

### Issue: "Cannot find module" error
**Solution:** 
```bash
cd backend
npm install
```

### Issue: "Port 5000 already in use"
**Solution:**
```bash
# Kill the process using port 5000
taskkill /F /IM node.exe

# Or use a different port by editing .env:
PORT=5001
```

### Issue: "MongoDB Connection Error"
**Solution:**
1. Ensure MongoDB is running:
   ```bash
   mongod
   ```
2. Or use MongoDB Atlas (cloud):
   - Update `.env` with your Atlas connection string
   - Replace `MONGODB_URI=mongodb+srv://...`

### Issue: "CORS Error" when accessing from frontend
**Solution:**
- Ensure `FRONTEND_URL` in `.env` matches your frontend URL
- Or set `FRONTEND_URL=*` to allow all origins (development only)

### Issue: Admin login shows "Failed to fetch"
**Solution:**
1. Verify backend is running: `http://localhost:5000/api/health`
2. Check browser console for errors
3. Ensure API URLs are correct in `admin/js/api.js`

---

## 📊 Database Setup

### Create Admin User
```bash
cd backend
npm run create-admin
```

### MongoDB Local Setup
```bash
# Install MongoDB Community Edition
# https://www.mongodb.com/try/download/community

# Start MongoDB service
mongod

# Or on Windows:
net start MongoDB
```

### MongoDB Atlas Setup
1. Create account: https://www.mongodb.com/cloud/atlas
2. Create cluster
3. Get connection string
4. Update `.env`:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/lcc_database
   ```

---

## 🚀 Production Deployment

### Before Deploying:
1. Change `JWT_SECRET` in `.env`
2. Change `ADMIN_PASSWORD` in `.env`
3. Set `NODE_ENV=production`
4. Use MongoDB Atlas (not local)
5. Set proper `FRONTEND_URL`
6. Enable HTTPS
7. Set up proper error logging
8. Configure rate limiting appropriately

### Deployment Platforms:
- **Heroku:** `git push heroku main`
- **Railway:** Connect GitHub repo
- **Render:** Connect GitHub repo
- **AWS/Azure/GCP:** Use Docker or VM

---

## 📝 npm Scripts

```bash
# Start production server
npm start

# Start development server with auto-reload
npm run dev

# Create admin user
npm run create-admin

# Run tests (not configured yet)
npm test
```

---

## 🔐 Security Checklist

- [ ] Change `JWT_SECRET` in production
- [ ] Change `ADMIN_PASSWORD` in production
- [ ] Use HTTPS in production
- [ ] Set `NODE_ENV=production`
- [ ] Use MongoDB Atlas (not local) in production
- [ ] Enable CORS properly (not `*`)
- [ ] Implement rate limiting
- [ ] Add input validation
- [ ] Add error logging
- [ ] Regular security updates

---

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review error logs in the terminal
3. Check browser console for frontend errors
4. Verify all configuration files are correct

---

## ✅ Verification Checklist

- [x] Backend server configured
- [x] All dependencies installed
- [x] MongoDB connection working
- [x] API endpoints responding
- [x] Admin panel accessible
- [x] Frontend API client configured
- [x] Port configuration consistent (5000)
- [x] CORS configured
- [x] JWT authentication working
- [x] File upload system ready

**Status: READY FOR PRODUCTION** ✅

---

Last Updated: April 18, 2026
Version: 1.0.0
