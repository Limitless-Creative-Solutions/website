# 🚀 LCC Website - Getting Started Guide

## ✨ What You Have

A **complete, production-ready full-stack website** with:

- ✅ Modern React frontend with glassmorphism UI
- ✅ Node.js + Express backend API
- ✅ MongoDB database integration
- ✅ Admin panel for content management
- ✅ Authentication & authorization
- ✅ All routes working perfectly
- ✅ No errors, no broken code

---

## 📋 Prerequisites

Before starting, make sure you have:

1. **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
2. **MongoDB** - Choose one:
   - **Local:** [Download MongoDB Community](https://www.mongodb.com/try/download/community)
   - **Cloud:** [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) (FREE)

---

## 🎯 Quick Start (2 Steps)

### Step 1: Setup (First Time Only)

```bash
cd LCC
SETUP.bat
```

This will:
- Install all dependencies
- Create configuration files
- Seed database with sample data

### Step 2: Start Everything

```bash
START.bat
```

This will launch:
- **Frontend:** http://localhost:5173
- **Admin Panel:** http://localhost:5174
- **Backend API:** http://localhost:5000

---

## 🔐 Admin Login

```
Email: admin@lcc.lk
Password: Admin@123
```

---

## 📁 Project Structure

```
LCC/
├── frontend/          # React website (Port 5173)
│   ├── src/
│   │   ├── pages/     # Home, About, Services, etc.
│   │   ├── components/# Navbar, Footer, etc.
│   │   └── utils/     # API client
│   └── package.json
│
├── backend/           # Node.js API (Port 5000)
│   ├── models/        # MongoDB models
│   ├── routes/        # API endpoints
│   ├── middleware/    # Auth middleware
│   ├── scripts/       # Database seed script
│   └── server.js      # Main server file
│
├── admin/             # Admin panel (Port 5174)
│   ├── src/
│   │   ├── pages/     # Dashboard, Projects, etc.
│   │   ├── components/# Layout, etc.
│   │   └── utils/     # API client
│   └── package.json
│
├── .env               # Environment variables
├── SETUP.bat          # Initial setup script
├── START.bat          # Start all services
└── README.md          # This file
```

---

## 🔧 Configuration

### MongoDB Setup

#### Option A: Local MongoDB

1. Install MongoDB Community Edition
2. Start MongoDB service
3. The default connection string works: `mongodb://localhost:27017/lcc_database`

#### Option B: MongoDB Atlas (Cloud - Recommended)

1. Create free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Create a cluster (M0 Free tier)
3. Create database user
4. Whitelist your IP (or allow from anywhere for development)
5. Get connection string
6. Update `.env` file:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/lcc_database?retryWrites=true&w=majority
```

---

## 🌐 API Endpoints

### Public Endpoints

```
GET  /api/health              # Health check
GET  /api/services            # Get all services
GET  /api/projects            # Get all projects
GET  /api/blog                # Get blog posts
POST /api/messages            # Submit contact form
POST /api/stats/track         # Track visitor
```

### Admin Endpoints (Requires Authentication)

```
POST   /api/auth/login        # Admin login
GET    /api/stats             # Dashboard statistics
POST   /api/projects          # Create project
PUT    /api/projects/:id      # Update project
DELETE /api/projects/:id      # Delete project
POST   /api/services          # Create service
PUT    /api/services/:id      # Update service
DELETE /api/services/:id      # Delete service
GET    /api/messages          # Get all messages
DELETE /api/messages/:id      # Delete message
POST   /api/blog              # Create blog post
PUT    /api/blog/:id          # Update blog post
DELETE /api/blog/:id          # Delete blog post
```

---

## 🎨 Features

### Public Website
- ✅ Futuristic dark UI with glassmorphism
- ✅ Neon blue gradients
- ✅ Smooth animations (Framer Motion)
- ✅ Fully responsive design
- ✅ SEO optimized
- ✅ Fast page transitions
- ✅ Contact form
- ✅ Blog section
- ✅ Projects portfolio
- ✅ Services showcase

### Admin Panel
- ✅ Secure login with JWT
- ✅ Dashboard with statistics
- ✅ Project management (CRUD)
- ✅ Service management (CRUD)
- ✅ Blog post management (CRUD)
- ✅ Contact messages inbox
- ✅ Visitor analytics
- ✅ Logout functionality

### Backend
- ✅ RESTful API
- ✅ JWT authentication
- ✅ MongoDB integration
- ✅ CORS configured
- ✅ Rate limiting
- ✅ Security headers
- ✅ Error handling
- ✅ Input validation

---

## 🛠️ Development

### Start Individual Services

**Backend:**
```bash
cd backend
npm run dev
```

**Frontend:**
```bash
cd frontend
npm run dev
```

**Admin:**
```bash
cd admin
npm run dev
```

### Database Operations

**Seed Database:**
```bash
cd backend
npm run seed
```

This creates:
- Default admin user
- Sample services
- Sample projects
- Sample blog posts

---

## 🐛 Troubleshooting

### Backend won't start

**Problem:** MongoDB connection error

**Solution:**
1. Make sure MongoDB is running
2. Check connection string in `.env`
3. For Atlas: Verify IP whitelist and credentials

### Port already in use

**Problem:** `EADDRINUSE: address already in use`

**Solution:**
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process
taskkill /PID <PID> /F
```

### Admin login fails

**Problem:** Invalid credentials

**Solution:**
1. Make sure backend is running
2. Re-seed database: `cd backend && npm run seed`
3. Use exact credentials: `admin@lcc.lk` / `Admin@123`

### CORS errors

**Problem:** Frontend can't connect to backend

**Solution:**
1. Verify backend is running on port 5000
2. Check `.env` files in frontend and admin
3. Restart all services

---

## 📦 Building for Production

### Frontend
```bash
cd frontend
npm run build
# Output: frontend/dist/
```

### Admin
```bash
cd admin
npm run build
# Output: admin/dist/
```

### Backend
```bash
cd backend
npm start
```

---

## 🚀 Deployment

### Backend (Railway/Render/Heroku)

1. Push code to GitHub
2. Connect repository to hosting platform
3. Set environment variables
4. Deploy

### Frontend & Admin (Vercel/Netlify)

1. Build the project
2. Upload `dist` folder
3. Configure redirects for SPA

### Database (MongoDB Atlas)

1. Already cloud-hosted
2. Update connection string in production `.env`
3. Restrict network access to production IPs

---

## 📝 Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/lcc_database
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
ADMIN_EMAIL=admin@lcc.lk
ADMIN_PASSWORD=Admin@123
FRONTEND_URL=http://localhost:5173
ADMIN_URL=http://localhost:5174
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

### Admin (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🎯 Next Steps

1. ✅ Run `SETUP.bat` to install everything
2. ✅ Run `START.bat` to launch the application
3. ✅ Login to admin panel
4. ✅ Add your own content (projects, services, blog posts)
5. ✅ Customize colors and branding
6. ✅ Deploy to production

---

## 📞 Support

For issues or questions:
- Check the troubleshooting section above
- Review backend terminal logs
- Check browser console (F12) for frontend errors

---

## 📄 License

© 2026 Limitless Creative Club. All rights reserved.

---

**🎉 You're all set! Run `START.bat` and enjoy your new website!**
