# 🚀 Limitless Creative Club (LCC) - Full Stack Website

> Modern, production-ready full-stack web application for a premium software company

## 🏗️ Project Structure

```
LCC/
├── frontend/          # React + Vite frontend
├── backend/           # Node.js + Express API
├── admin/             # Admin panel (React)
├── assets/            # Shared assets
├── .env               # Environment variables
└── README.md          # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (Atlas or Local)
- npm or yarn

### Installation

1. **Clone and Install**
```bash
cd LCC
npm run install-all
```

2. **Configure Environment**
```bash
# Copy .env.example to .env and configure
cp .env.example .env
```

3. **Start Development**
```bash
npm run dev
```

This will start:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- Admin: http://localhost:5174

## 🔐 Default Admin Credentials

```
Email: admin@lcc.lk
Password: Admin@123
```

## 📦 Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- Framer Motion
- React Router DOM
- Axios

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Multer (File Upload)
- CORS

### Admin Panel
- React 18
- Vite
- Tailwind CSS
- React Router DOM
- Axios

## 🌐 API Endpoints

```
POST   /api/auth/login          # Admin login
GET    /api/projects            # Get all projects
POST   /api/projects            # Create project (auth)
GET    /api/services            # Get all services
POST   /api/messages            # Submit contact form
GET    /api/blog                # Get blog posts
GET    /api/stats               # Get visitor stats (auth)
```

## 📝 Features

### Public Website
- ✅ Modern futuristic dark UI
- ✅ Glassmorphism effects
- ✅ Neon blue gradients
- ✅ Smooth animations
- ✅ Fully responsive
- ✅ SEO optimized
- ✅ Fast page transitions

### Admin Panel
- ✅ Secure authentication
- ✅ Dashboard with analytics
- ✅ Project management
- ✅ Service management
- ✅ Blog post management
- ✅ Contact messages
- ✅ Visitor statistics
- ✅ Image uploads
- ✅ Live content updates

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
```

### Backend (Railway/Render)
```bash
cd backend
npm start
```

## 📄 License

© 2026 Limitless Creative Club. All rights reserved.

## 👥 Team

**Limitless Creative Club**
- Email: admin@lcc.lk
- Phone: +94 75 347 2687

---

**Built with ❤️ by LCC Team**
