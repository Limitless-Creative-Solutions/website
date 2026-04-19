# 🚀 LCC Website - මෙතනින් පටන් ගන්න

## 📋 ඔයාට තියෙන්නේ මොනවද?

✅ **Full-Stack Website:**
- Frontend: Modern responsive website (HTML/CSS/JS)
- Backend: Node.js + Express API server
- Database: MongoDB (Atlas හෝ Local)
- Admin Panel: Content management system

---

## 🎯 3 Simple Steps

### **STEP 1: System Check කරන්න**

```bash
CHECK_SYSTEM.bat
```

මේකෙන් check වෙන්නේ:
- Node.js installed ද?
- MongoDB setup ද?
- Port 5000 available ද?
- Required files තියෙනවද?

---

### **STEP 2: MongoDB Setup කරන්න**

**Option A: MongoDB Atlas (Cloud - නිර්දේශිත) ☁️**

විස්තරාත්මක guide එක:
```
MONGODB_ATLAS_SETUP_SINHALA.md
```

Quick steps:
1. https://www.mongodb.com/cloud/atlas/register - Account එකක් හදාගන්න
2. FREE cluster එකක් create කරන්න
3. Database user එකක් හදාගන්න
4. Connection string එක copy කරන්න
5. `backend/.env` file එකේ paste කරන්න

**Option B: Local MongoDB 💻**

1. https://www.mongodb.com/try/download/community - Download කරන්න
2. Install කරන්න
3. MongoDB service start කරන්න
4. `backend/.env` file එකේ:
   ```
   MONGODB_URI=mongodb://localhost:27017/lcc_database
   ```

---

### **STEP 3: Website Start කරන්න**

```bash
QUICK_START_SINHALA.bat
```

මේකෙන් automatically:
- Dependencies install වෙයි
- Admin user එකක් create වෙයි
- Backend server start වෙයි

---

## 📚 සම්පූර්ණ Documentation

### **සිංහලෙන්:**
- `SINHALA_SETUP_GUIDE.md` - සම්පූර්ණ setup මාර්ගෝපදේශය
- `MONGODB_ATLAS_SETUP_SINHALA.md` - MongoDB Atlas setup
- `START_HERE_SINHALA.md` - මෙම file එක

### **English:**
- `README.md` - Project overview
- `COMPLETE_SETUP_GUIDE.md` - Detailed setup instructions
- `MONGODB_SETUP.md` - MongoDB configuration

---

## 🌐 Access Points

### **Frontend (Public Website):**
```
http://localhost:3000/home-page.html
```
හෝ file එක directly open කරන්න

### **Admin Panel:**
```
http://localhost:3000/admin/login.html
```

**Login Details:**
- Email: `admin@lcc.lk`
- Password: `Admin@123`

### **Backend API:**
```
http://localhost:5000/api/health
```

---

## 🔧 Troubleshooting

### **Backend Start වෙන්නේ නැහැ?**

1. MongoDB connection check කරන්න:
   ```bash
   CHECK_SYSTEM.bat
   ```

2. Port 5000 free ද බලන්න:
   ```bash
   netstat -ano | findstr :5000
   ```

3. `.env` file එක හරියටම configure වෙලා තියෙනවද බලන්න

### **Admin Login වැඩ කරන්නේ නැහැ?**

```bash
cd backend
npm run create-admin
```

### **Frontend Backend එකට connect වෙන්නේ නැහැ?**

1. Backend server running ද බලන්න
2. Browser console (F12) එකේ errors බලන්න
3. `frontend/js/api-client.js` එකේ API URL එක check කරන්න:
   ```javascript
   const API_BASE_URL = 'http://localhost:5000/api';
   ```

---

## 📂 Project Structure

```
lcc-website/
├── frontend/
│   ├── css/                    # Styles
│   ├── js/
│   │   ├── api-client.js      # Backend API calls
│   │   ├── navigation.js      # Navigation logic
│   │   └── lcc-utils.js       # Utilities
│   └── pages/                 # Service pages
│       ├── web-design.html
│       ├── marketing.html
│       ├── cloud.html
│       └── ...
├── admin/
│   ├── login.html             # Admin login
│   ├── dashboard.html         # Admin dashboard
│   └── js/
│       ├── admin.js           # Admin logic
│       └── api.js             # Admin API calls
├── backend/
│   ├── server.js              # Express server
│   ├── routes/                # API routes
│   ├── models/                # Database models
│   ├── middleware/            # Auth middleware
│   └── .env                   # Configuration
├── home-page.html             # Main homepage
├── index.html                 # Redirects to home-page.html
└── Documentation files...
```

---

## 🎨 Features

### **Public Website:**
- ✅ Modern responsive design
- ✅ Service pages (Web Design, Marketing, Cloud, etc.)
- ✅ Contact form
- ✅ Blog section
- ✅ Visitor tracking
- ✅ Smooth animations

### **Admin Panel:**
- ✅ Secure authentication
- ✅ Service management
- ✅ Project portfolio management
- ✅ Review management
- ✅ Contact form submissions
- ✅ Visitor analytics
- ✅ Settings management

### **Backend API:**
- ✅ RESTful API
- ✅ JWT authentication
- ✅ File upload
- ✅ Rate limiting
- ✅ CORS enabled
- ✅ Security headers
- ✅ Error handling

---

## 🚀 Development Workflow

### **1. Start Backend (Terminal 1):**
```bash
cd backend
npm run dev
```

### **2. Start Frontend (Terminal 2):**
```bash
# VS Code Live Server භාවිතා කරන්න
# හෝ
python -m http.server 3000
```

### **3. Make Changes:**
- Frontend changes: Refresh browser
- Backend changes: Auto-restart (nodemon)

---

## 📊 API Endpoints

### **Public Endpoints:**
```
GET  /api/health              - Health check
GET  /api/services            - Get all services
GET  /api/projects            - Get all projects
GET  /api/reviews             - Get all reviews
GET  /api/offers              - Get active offers
POST /api/contacts            - Submit contact form
POST /api/visitors/track      - Track visitor
```

### **Admin Endpoints (Auth Required):**
```
POST /api/auth/login          - Admin login
POST /api/auth/register       - Register admin
GET  /api/auth/me             - Get current user

POST /api/services            - Create service
PUT  /api/services/:id        - Update service
DELETE /api/services/:id      - Delete service

POST /api/projects            - Create project
PUT  /api/projects/:id        - Update project
DELETE /api/projects/:id      - Delete project

... (more endpoints)
```

---

## 🔐 Security

### **Environment Variables:**
- `.env` file එක git ignore කරලා තියෙනවා
- Production එකේ strong secrets භාවිතා කරන්න

### **JWT Authentication:**
- Token expiry: 7 days (configurable)
- Secure HTTP-only cookies (production)

### **Rate Limiting:**
- 100 requests per 15 minutes per IP

### **CORS:**
- Configured for frontend URL
- Production එකේ specific origins විතරක් allow කරන්න

---

## 📈 Next Steps

### **After Setup:**
1. ✅ Admin panel එකෙන් services add කරන්න
2. ✅ Projects portfolio එක update කරන්න
3. ✅ Reviews add කරන්න
4. ✅ Settings customize කරන්න

### **Before Production:**
1. ⚠️ `.env` file එකේ secrets change කරන්න
2. ⚠️ MongoDB Atlas network access restrict කරන්න
3. ⚠️ CORS specific origins විතරක් allow කරන්න
4. ⚠️ Rate limiting adjust කරන්න
5. ⚠️ SSL/HTTPS enable කරන්න

---

## 💡 Tips

### **Development:**
- Browser DevTools (F12) භාවිතා කරන්න
- Backend logs monitor කරන්න
- MongoDB Compass භාවිතා කරලා database view කරන්න

### **Performance:**
- Images optimize කරන්න
- CDN භාවිතා කරන්න (production)
- Database indexes add කරන්න
- Caching implement කරන්න

### **Backup:**
- Database regular backups ගන්න
- `.env` file එක secure location එකක save කරන්න
- Code version control (Git) භාවිතා කරන්න

---

## 📞 Support & Resources

### **Documentation:**
- MongoDB: https://docs.mongodb.com/
- Express.js: https://expressjs.com/
- Mongoose: https://mongoosejs.com/
- Node.js: https://nodejs.org/docs/

### **Tools:**
- MongoDB Compass: Database GUI
- Postman: API testing
- VS Code: Code editor
- Git: Version control

---

## ✅ Quick Checklist

**Setup Complete කරන්න කලින්:**

- [ ] Node.js installed (v14+)
- [ ] MongoDB setup (Atlas හෝ Local)
- [ ] `backend/.env` file configured
- [ ] Dependencies installed (`npm install`)
- [ ] Admin user created
- [ ] Backend server starts successfully
- [ ] Frontend loads in browser
- [ ] Admin login works
- [ ] API endpoints respond

---

## 🎉 Ready to Go!

ඔයාගේ LCC website එක දැන් fully functional!

### **Quick Start:**
```bash
# 1. System check
CHECK_SYSTEM.bat

# 2. Start everything
QUICK_START_SINHALA.bat

# 3. Open browser
# Frontend: home-page.html
# Admin: admin/login.html
```

---

**Questions? Issues?**

1. Check `SINHALA_SETUP_GUIDE.md` for detailed instructions
2. Run `CHECK_SYSTEM.bat` to diagnose problems
3. Review backend terminal logs for errors
4. Check browser console (F12) for frontend errors

**Good luck with your LCC website! 🚀**
