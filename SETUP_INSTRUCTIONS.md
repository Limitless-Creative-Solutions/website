# 🚀 Complete Setup Instructions - LCC Website System

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Quick Setup (10 minutes)](#quick-setup)
3. [Detailed Setup](#detailed-setup)
4. [Verification](#verification)
5. [Troubleshooting](#troubleshooting)
6. [Next Steps](#next-steps)

---

## Prerequisites

### Required Software:
- ✅ **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- ✅ **MongoDB** (local or Atlas account) - [Download](https://www.mongodb.com/try/download/community)
- ✅ **Git** (optional) - [Download](https://git-scm.com/)
- ✅ **Code Editor** (VS Code recommended) - [Download](https://code.visualstudio.com/)

### Check if installed:
```bash
node --version    # Should show v16.x.x or higher
npm --version     # Should show 8.x.x or higher
mongo --version   # Should show MongoDB version (if local)
```

---

## Quick Setup (10 Minutes)

### Step 1: Extract Project
```bash
# Extract the ZIP file to your desired location
# Navigate to the project folder
cd lcc-website
```

### Step 2: Backend Setup
```bash
# Navigate to backend
cd backend

# Install dependencies (takes 2-3 minutes)
npm install

# Create environment file
cp .env.example .env

# Edit .env file with your settings
# Minimum required:
# - MONGODB_URI (your database connection)
# - JWT_SECRET (any random 32+ character string)
```

### Step 3: Start MongoDB
```bash
# Windows:
net start MongoDB

# Mac/Linux:
sudo systemctl start mongod

# Or use MongoDB Atlas (cloud) - no local installation needed
```

### Step 4: Create Admin User
```bash
# Still in backend folder
npm run create-admin

# You should see:
# ✅ Admin user created successfully
# Email: admin@lcc.lk
# Password: Admin@123
```

### Step 5: Start Backend
```bash
# Start the server
npm run dev

# You should see:
# 🚀 LCC Server running on port 5000
# ✅ MongoDB Connected
```

### Step 6: Start Frontend (New Terminal)
```bash
# Open new terminal, go to project root
cd /path/to/lcc-website

# Option A: Python
python -m http.server 3000

# Option B: Node.js
npx http-server -p 3000

# Option C: VS Code Live Server
# Right-click home-page.html → Open with Live Server
```

### Step 7: Access the System
- **Homepage**: http://localhost:3000/home-page.html
- **Admin Login**: http://localhost:3000/admin/login.html
- **Admin Credentials**: admin@lcc.lk / Admin@123

---

## Detailed Setup

### 1. MongoDB Setup

#### Option A: Local MongoDB

**Windows:**
1. Download MongoDB Community Server
2. Install with default settings
3. MongoDB runs as a service automatically
4. Connection string: `mongodb://localhost:27017/lcc_database`

**Mac:**
```bash
# Install via Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Connection string: mongodb://localhost:27017/lcc_database
```

**Linux:**
```bash
# Ubuntu/Debian
sudo apt-get install mongodb

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Connection string: mongodb://localhost:27017/lcc_database
```

#### Option B: MongoDB Atlas (Cloud - Recommended)

1. **Create Account**:
   - Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up for free

2. **Create Cluster**:
   - Click "Build a Database"
   - Choose "FREE" tier (M0)
   - Select region closest to you
   - Click "Create Cluster" (takes 3-5 minutes)

3. **Create Database User**:
   - Go to "Database Access"
   - Click "Add New Database User"
   - Username: `lccadmin`
   - Password: Generate secure password
   - Database User Privileges: "Read and write to any database"
   - Click "Add User"

4. **Configure Network Access**:
   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
   - Click "Confirm"

5. **Get Connection String**:
   - Go to "Database" → Click "Connect"
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` with your database user password
   - Replace `<dbname>` with `lcc_database`

   Example:
   ```
   mongodb+srv://lccadmin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/lcc_database?retryWrites=true&w=majority
   ```

### 2. Environment Configuration

Edit `backend/.env`:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database (Choose one)
# Local MongoDB:
MONGODB_URI=mongodb://localhost:27017/lcc_database

# OR MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/lcc_database

# JWT Secret (IMPORTANT: Change this!)
# Generate a random 32+ character string
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_min_32_chars
JWT_EXPIRE=7d

# Admin Credentials (Change after first login!)
ADMIN_EMAIL=admin@lcc.lk
ADMIN_PASSWORD=Admin@123

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
```

### 3. Generate Secure JWT Secret

```bash
# Option 1: Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Option 2: OpenSSL
openssl rand -hex 32

# Option 3: Online
# Visit: https://www.grc.com/passwords.htm
# Copy the "63 random alpha-numeric characters" string
```

### 4. Install Dependencies

```bash
cd backend
npm install

# This installs:
# - express (web framework)
# - mongoose (MongoDB ODM)
# - jsonwebtoken (authentication)
# - bcryptjs (password hashing)
# - multer (file uploads)
# - cors (cross-origin requests)
# - helmet (security)
# - and more...
```

### 5. Create Admin User

```bash
# Make sure MongoDB is running
# Make sure .env is configured

npm run create-admin

# Expected output:
# ✅ Connected to MongoDB
# ✅ Admin user created successfully
# Email: admin@lcc.lk
# Password: Admin@123
# ⚠️  Please change the password after first login!
```

### 6. Start Backend Server

```bash
# Development mode (auto-restart on changes)
npm run dev

# Production mode
npm start

# Expected output:
# 🚀 LCC Server running on port 5000
# 📍 Environment: development
# ✅ MongoDB Connected
```

### 7. Test Backend API

Open browser or use curl:

```bash
# Health check
curl http://localhost:5000/api/health

# Expected response:
# {"status":"OK","message":"LCC API is running","timestamp":"2026-04-12T..."}

# Get services
curl http://localhost:5000/api/services

# Expected response:
# {"success":true,"count":0,"data":[]}
```

### 8. Frontend Configuration

Update API URLs in frontend files:

**File: `frontend/js/api-client.js`**
```javascript
// Development
const API_BASE_URL = 'http://localhost:5000/api';

// Production (update when deploying)
// const API_BASE_URL = 'https://your-backend-url.com/api';
```

**File: `admin/js/api.js`**
```javascript
// Development
const API_URL = 'http://localhost:5000/api';

// Production (update when deploying)
// const API_URL = 'https://your-backend-url.com/api';
```

### 9. Start Frontend Server

**Option A: Python (Simplest)**
```bash
# Navigate to project root
cd /path/to/lcc-website

# Start server
python -m http.server 3000

# Or specify Python 3 explicitly
python3 -m http.server 3000

# Server runs at: http://localhost:3000
```

**Option B: Node.js http-server**
```bash
# Install globally (one time)
npm install -g http-server

# Start server
http-server -p 3000

# Server runs at: http://localhost:3000
```

**Option C: VS Code Live Server**
```bash
# Install "Live Server" extension in VS Code
# Right-click on home-page.html
# Select "Open with Live Server"

# Server runs at: http://127.0.0.1:5500
```

**Option D: Node.js Express (Custom)**
```bash
# Create simple server
# File: server.js in project root

const express = require('express');
const app = express();
app.use(express.static('.'));
app.listen(3000, () => console.log('Frontend running on port 3000'));

# Run: node server.js
```

---

## Verification

### 1. Backend Verification

✅ **Server Running**:
```bash
# Check terminal output
# Should see: "🚀 LCC Server running on port 5000"
```

✅ **Database Connected**:
```bash
# Check terminal output
# Should see: "✅ MongoDB Connected"
```

✅ **API Responding**:
```bash
# Visit in browser:
http://localhost:5000/api/health

# Should see JSON response with status "OK"
```

✅ **Admin User Created**:
```bash
# Check MongoDB
# Collection: users
# Should have one document with email: admin@lcc.lk
```

### 2. Frontend Verification

✅ **Homepage Loading**:
```bash
# Visit: http://localhost:3000/home-page.html
# Should see LCC homepage with animations
```

✅ **Admin Login**:
```bash
# Visit: http://localhost:3000/admin/login.html
# Should see login form
```

✅ **Admin Dashboard**:
```bash
# Login with: admin@lcc.lk / Admin@123
# Should redirect to admin dashboard
# Should see statistics (all zeros initially)
```

### 3. Integration Verification

✅ **Contact Form**:
```bash
# On homepage, scroll to contact section
# Fill out form and submit
# Check admin panel → Messages
# Should see your message
```

✅ **Visitor Tracking**:
```bash
# Visit homepage
# Check admin panel → Analytics
# Should see visitor count increase
```

✅ **Content Management**:
```bash
# In admin panel, go to Services
# Click "Add Service"
# Fill form and save
# Check homepage → Services section
# Should see new service
```

---

## Troubleshooting

### Problem: "Cannot connect to MongoDB"

**Solution 1: Check if MongoDB is running**
```bash
# Windows:
sc query MongoDB

# Mac/Linux:
sudo systemctl status mongod

# If not running, start it:
# Windows: net start MongoDB
# Mac/Linux: sudo systemctl start mongod
```

**Solution 2: Check connection string**
```bash
# In .env file, verify MONGODB_URI
# Local: mongodb://localhost:27017/lcc_database
# Atlas: mongodb+srv://user:pass@cluster.mongodb.net/lcc_database
```

**Solution 3: Check MongoDB Atlas IP whitelist**
```bash
# Go to MongoDB Atlas → Network Access
# Ensure 0.0.0.0/0 is added (allow all IPs)
```

### Problem: "Port 5000 already in use"

**Solution:**
```bash
# Option 1: Change port in .env
PORT=5001

# Option 2: Kill process using port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:5000 | xargs kill -9
```

### Problem: "Admin login not working"

**Solution 1: Recreate admin user**
```bash
cd backend
npm run create-admin
```

**Solution 2: Check JWT secret**
```bash
# In .env, ensure JWT_SECRET is set
# Must be at least 32 characters
JWT_SECRET=your_very_long_secret_key_here_min_32_characters
```

**Solution 3: Clear browser storage**
```bash
# Open browser DevTools (F12)
# Go to Application → Local Storage
# Clear all data
# Try logging in again
```

### Problem: "CORS error in browser"

**Solution:**
```javascript
// In backend/server.js, update CORS:
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

// Restart backend server
```

### Problem: "Frontend can't connect to backend"

**Solution 1: Check API URL**
```javascript
// In frontend/js/api-client.js
const API_BASE_URL = 'http://localhost:5000/api';

// In admin/js/api.js
const API_URL = 'http://localhost:5000/api';
```

**Solution 2: Check backend is running**
```bash
# Visit: http://localhost:5000/api/health
# Should see JSON response
```

**Solution 3: Check browser console**
```bash
# Open DevTools (F12) → Console
# Look for error messages
# Check Network tab for failed requests
```

### Problem: "npm install fails"

**Solution 1: Clear npm cache**
```bash
npm cache clean --force
npm install
```

**Solution 2: Delete node_modules**
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

**Solution 3: Use different registry**
```bash
npm install --registry=https://registry.npmjs.org/
```

### Problem: "File upload not working"

**Solution:**
```bash
# Check uploads folder exists
cd backend
mkdir uploads

# Check file size limit in .env
MAX_FILE_SIZE=10485760

# Check file type in upload route
# backend/routes/upload.js
```

---

## Next Steps

### 1. Change Default Credentials
```bash
# Login to admin panel
# Go to Settings (or create user management)
# Change admin password
# Update .env file
```

### 2. Add Your Content
```bash
# In admin panel:
# 1. Add services
# 2. Add projects
# 3. Add reviews
# 4. Add offers
# 5. Update settings
```

### 3. Customize Design
```bash
# In admin panel → Settings:
# - Change theme colors
# - Update homepage content
# - Modify branding
```

### 4. Test Everything
```bash
# Test all features:
# - Contact form
# - Service pages
# - Project showcase
# - Admin CRUD operations
# - File uploads
# - Analytics
```

### 5. Prepare for Deployment
```bash
# Follow DEPLOYMENT.md for:
# - Backend deployment (Render/Railway)
# - Frontend deployment (Vercel/Netlify)
# - Database setup (MongoDB Atlas)
# - Domain configuration
# - SSL setup
```

---

## Development Workflow

### Daily Development:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
# Leave running
```

**Terminal 2 (Frontend):**
```bash
cd /path/to/lcc-website
python -m http.server 3000
# Leave running
```

**Browser:**
```bash
# Homepage: http://localhost:3000/home-page.html
# Admin: http://localhost:3000/admin/login.html
```

### Making Changes:

**Backend Changes:**
- Edit files in `backend/`
- Server auto-restarts (nodemon)
- Check terminal for errors

**Frontend Changes:**
- Edit HTML/CSS/JS files
- Refresh browser to see changes
- Check browser console for errors

**Database Changes:**
- Use admin panel for content
- Or use MongoDB Compass for direct access
- Or use MongoDB shell

---

## Useful Commands

### Backend:
```bash
cd backend

# Install dependencies
npm install

# Start development server
npm run dev

# Start production server
npm start

# Create admin user
npm run create-admin

# Check for errors
npm run test
```

### Frontend:
```bash
# Start Python server
python -m http.server 3000

# Start Node.js server
npx http-server -p 3000

# Or use VS Code Live Server
```

### MongoDB:
```bash
# Start MongoDB (local)
# Windows: net start MongoDB
# Mac/Linux: sudo systemctl start mongod

# Stop MongoDB
# Windows: net stop MongoDB
# Mac/Linux: sudo systemctl stop mongod

# MongoDB Shell
mongo
# or
mongosh

# Show databases
show dbs

# Use LCC database
use lcc_database

# Show collections
show collections

# Find all users
db.users.find()
```

### Git (Optional):
```bash
# Initialize repository
git init

# Add files
git add .

# Commit
git commit -m "Initial commit"

# Add remote
git remote add origin <your-repo-url>

# Push
git push -u origin main
```

---

## Support

### Documentation:
- **README.md** - Main documentation
- **QUICKSTART.md** - Quick setup guide
- **DEPLOYMENT.md** - Production deployment
- **PROJECT_OVERVIEW.md** - System architecture
- **FEATURES.md** - Complete feature list

### Contact:
- **Email**: lcc.official.club@gmail.com
- **Phone**: +94 75 347 2687
- **Website**: https://lcc.lk

---

## 🎉 Congratulations!

Your LCC Website System is now set up and running!

**What you have:**
✅ Backend API running
✅ Frontend website live
✅ Admin panel accessible
✅ Database connected
✅ Admin user created

**Next:**
1. Customize your content
2. Test all features
3. Deploy to production
4. Launch your website!

---

**Built with ❤️ by Limitless Creative Club**
**Version 1.0.0 - April 2026**
