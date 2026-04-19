# 🌟 LCC Website - Limitless Creative Solutions

> Full-stack web application with admin panel, built with Node.js, Express, MongoDB, and modern frontend technologies.

---

## 🚀 Quick Start (3 Steps)

### 1️⃣ System Check
```bash
CHECK_SYSTEM.bat
```

### 2️⃣ MongoDB Setup
- **Cloud (නිර්දේශිත):** [MongoDB Atlas Setup Guide](MONGODB_ATLAS_SETUP_SINHALA.md)
- **Local:** Install MongoDB Community Edition

### 3️⃣ Start Website
```bash
QUICK_START_SINHALA.bat
```

---

## 📚 Documentation (සිංහලෙන්)

| File | Description |
|------|-------------|
| **START_HERE_SINHALA.md** | 👈 **මෙතනින් පටන් ගන්න** - Quick overview |
| **SINHALA_SETUP_GUIDE.md** | සම්පූර්ණ setup මාර්ගෝපදේශය |
| **MONGODB_ATLAS_SETUP_SINHALA.md** | MongoDB Atlas cloud setup |

---

## 🌐 Access Points

| Service | URL | Credentials |
|---------|-----|-------------|
| **Frontend** | `home-page.html` | Public access |
| **Admin Panel** | `admin/login.html` | admin@lcc.lk / Admin@123 |
| **Backend API** | `http://localhost:5000/api` | - |
| **Health Check** | `http://localhost:5000/api/health` | - |

---

## 🛠️ Tech Stack

### **Frontend:**
- HTML5, CSS3, JavaScript (ES6+)
- Tailwind CSS
- Font Awesome Icons
- AOS (Animate On Scroll)

### **Backend:**
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- Multer (File Upload)
- Helmet (Security)
- Express Rate Limit

### **Admin Panel:**
- Vanilla JavaScript
- RESTful API Integration
- JWT Token Management

---

## 📂 Project Structure

```
lcc-website/
│
├── 📁 frontend/              # Public website
│   ├── css/                  # Stylesheets
│   ├── js/                   # JavaScript files
│   │   ├── api-client.js     # Backend API integration
│   │   ├── navigation.js     # Navigation logic
│   │   └── lcc-utils.js      # Utility functions
│   └── pages/                # Service pages
│
├── 📁 admin/                 # Admin panel
│   ├── login.html            # Admin login
│   ├── dashboard.html        # Admin dashboard
│   └── js/                   # Admin scripts
│
├── 📁 backend/               # Backend API
│   ├── server.js             # Express server
│   ├── routes/               # API routes
│   ├── models/               # Mongoose models
│   ├── middleware/           # Auth middleware
│   ├── .env                  # Environment config
│   └── package.json          # Dependencies
│
├── 📄 home-page.html         # Main homepage
├── 📄 index.html             # Redirect to home
│
└── 📚 Documentation/         # Setup guides
    ├── START_HERE_SINHALA.md
    ├── SINHALA_SETUP_GUIDE.md
    └── MONGODB_ATLAS_SETUP_SINHALA.md
```

---

## ✨ Features

### **Public Website:**
✅ Responsive modern design  
✅ Service pages (Web Design, Marketing, Cloud Storage, etc.)  
✅ Contact form with backend integration  
✅ Blog section  
✅ Visitor tracking  
✅ Smooth animations & transitions  

### **Admin Panel:**
✅ Secure JWT authentication  
✅ Service management (CRUD)  
✅ Project portfolio management  
✅ Review management  
✅ Contact form submissions view  
✅ Visitor analytics  
✅ Settings management  
✅ File upload functionality  

### **Backend API:**
✅ RESTful API architecture  
✅ JWT token-based authentication  
✅ MongoDB database integration  
✅ File upload support  
✅ Rate limiting (100 req/15min)  
✅ CORS enabled  
✅ Security headers (Helmet)  
✅ Comprehensive error handling  

---

## 🔧 Configuration

### **Environment Variables (backend/.env):**

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/lcc_database

# JWT
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d

# Admin
ADMIN_EMAIL=admin@lcc.lk
ADMIN_PASSWORD=Admin@123

# Upload
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads

# CORS
FRONTEND_URL=http://localhost:3000
```

---

## 📡 API Endpoints

### **Public:**
```
GET    /api/health              Health check
GET    /api/services            Get all services
GET    /api/projects            Get all projects
GET    /api/reviews             Get all reviews
GET    /api/offers              Get active offers
POST   /api/contacts            Submit contact form
POST   /api/visitors/track      Track visitor
```

### **Admin (Auth Required):**
```
POST   /api/auth/login          Admin login
POST   /api/auth/register       Register admin
GET    /api/auth/me             Get current user

POST   /api/services            Create service
PUT    /api/services/:id        Update service
DELETE /api/services/:id        Delete service

POST   /api/projects            Create project
PUT    /api/projects/:id        Update project
DELETE /api/projects/:id        Delete project

POST   /api/reviews             Create review
PUT    /api/reviews/:id         Update review
DELETE /api/reviews/:id         Delete review

GET    /api/contacts            Get all contacts
DELETE /api/contacts/:id        Delete contact

GET    /api/visitors            Get visitor stats
```

---

## 🔐 Security Features

- ✅ JWT token authentication
- ✅ Password hashing (bcrypt)
- ✅ Rate limiting (100 req/15min)
- ✅ Helmet security headers
- ✅ CORS configuration
- ✅ Input validation
- ✅ Environment variable protection
- ✅ MongoDB injection prevention

---

## 🚀 Development

### **Start Backend (Development Mode):**
```bash
cd backend
npm install
npm run dev          # Auto-restart on changes
```

### **Start Frontend:**
```bash
# Option 1: VS Code Live Server
# Right-click home-page.html → Open with Live Server

# Option 2: Python HTTP Server
python -m http.server 3000

# Option 3: Node.js HTTP Server
npx http-server -p 3000
```

### **Create Admin User:**
```bash
cd backend
npm run create-admin
```

---

## 🧪 Testing

### **Backend Health Check:**
```bash
curl http://localhost:5000/api/health
```

### **Test API Endpoints:**
Use Postman or curl:
```bash
# Get services
curl http://localhost:5000/api/services

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@lcc.lk","password":"Admin@123"}'
```

---

## 📊 Database Models

### **User:**
- email, password, role, createdAt

### **Service:**
- title, description, icon, category, features, pricing, isActive

### **Project:**
- title, description, category, image, technologies, link, featured

### **Review:**
- name, company, rating, comment, image, isApproved

### **Contact:**
- name, email, phone, subject, message, status, createdAt

### **Visitor:**
- page, referrer, device, browser, ipAddress, timestamp

### **Offer:**
- title, description, discount, validUntil, isActive

### **Settings:**
- category, key, value, description

---

## 🐛 Troubleshooting

### **Backend won't start:**
```bash
# Check system
CHECK_SYSTEM.bat

# Check port
netstat -ano | findstr :5000

# Check MongoDB
# Atlas: Verify connection string
# Local: Check MongoDB service status
```

### **Admin login fails:**
```bash
cd backend
npm run create-admin
```

### **Frontend can't connect to backend:**
1. Verify backend is running
2. Check browser console (F12)
3. Verify API URL in `frontend/js/api-client.js`

---

## 📈 Performance Tips

- ✅ Use MongoDB indexes for frequently queried fields
- ✅ Implement caching (Redis) for production
- ✅ Optimize images (WebP format)
- ✅ Use CDN for static assets
- ✅ Enable gzip compression
- ✅ Implement lazy loading for images

---

## 🚢 Deployment

### **Backend (Heroku/Railway/Render):**
1. Set environment variables
2. Update MongoDB connection string
3. Set `NODE_ENV=production`
4. Deploy from Git repository

### **Frontend (Netlify/Vercel):**
1. Update API URL in `api-client.js`
2. Deploy static files
3. Configure redirects

### **Database (MongoDB Atlas):**
1. Restrict network access to production IPs
2. Enable backups
3. Set up monitoring alerts

---

## 📝 License

This project is proprietary software for Limitless Creative Solutions (LCC).

---

## 👥 Team

**Limitless Creative Solutions**  
📧 Email: admin@lcc.lk  
📞 Phone: +94 75 347 2687  
🌐 Website: [Coming Soon]

---

## 🙏 Acknowledgments

- Tailwind CSS for styling framework
- Font Awesome for icons
- MongoDB for database
- Express.js for backend framework
- All open-source contributors

---

## 📞 Support

**ගැටලුවක් තියෙනවා නම්:**

1. 📖 Read: `START_HERE_SINHALA.md`
2. 🔍 Run: `CHECK_SYSTEM.bat`
3. 📋 Check: Backend terminal logs
4. 🌐 Check: Browser console (F12)
5. 📚 Review: `SINHALA_SETUP_GUIDE.md`

---

**Made with ❤️ by LCC Team**

🚀 **Let's build something limitless!**
