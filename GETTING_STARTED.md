# 🎯 LCC SYSTEM - GETTING STARTED GUIDE

Welcome to the Limitless Creative Club (LCC) Full-Stack Website System! This guide will help you get up and running in minutes.

---

## 📋 WHAT YOU HAVE

Your complete LCC system includes:

✅ **Frontend** - 6 beautiful pages with glassmorphism design  
✅ **Admin Panel** - Professional dashboard with 8 management sections  
✅ **Backend API** - 50+ endpoints for complete functionality  
✅ **Database** - MongoDB with 9 collections and sample data  
✅ **Authentication** - JWT-based login system  
✅ **Real-time Updates** - Auto-refresh every 5 seconds  
✅ **Documentation** - Complete guides and references  

---

## 🚀 QUICK START (3 STEPS)

### Step 1: Start Backend (Terminal 1)
```bash
cd backend
npm run dev
```

**Expected Output:**
```
✅ MongoDB Connected
🚀 LCC Server running on port 5000
📍 Environment: development
```

### Step 2: Start Frontend (Terminal 2)
```bash
python -m http.server 3000
```

**Expected Output:**
```
Serving HTTP on 0.0.0.0 port 3000 (http://0.0.0.0:3000/) ...
```

### Step 3: Open Browser
```
http://localhost:3000/home-page.html
```

**That's it! Your system is running! 🎉**

---

## 🌐 ACCESSING YOUR SYSTEM

### Public Pages (No Login Required)
| Page | URL |
|------|-----|
| Homepage | `http://localhost:3000/home-page.html` |
| Software Development | `http://localhost:3000/frontend/pages/software.html` |
| Web Design | `http://localhost:3000/frontend/pages/web-design.html` |
| Mobile Apps | `http://localhost:3000/frontend/pages/mobile.html` |
| Digital Marketing | `http://localhost:3000/frontend/pages/marketing.html` |
| Cloud Storage | `http://localhost:3000/frontend/pages/cloud.html` |

### Admin Pages (Login Required)
| Page | URL | Credentials |
|------|-----|-------------|
| Admin Login | `http://localhost:3000/admin/login.html` | - |
| Admin Dashboard | `http://localhost:3000/admin/dashboard.html` | `admin@lcc.lk` / `Admin@123` |

### API Endpoints
| Endpoint | URL |
|----------|-----|
| Health Check | `http://localhost:5000/api/health` |
| Services | `http://localhost:5000/api/services` |
| Projects | `http://localhost:5000/api/projects` |
| Templates | `http://localhost:5000/api/templates` |
| Reviews | `http://localhost:5000/api/reviews` |
| Offers | `http://localhost:5000/api/offers` |
| Contacts | `http://localhost:5000/api/contacts` |

---

## 🔐 ADMIN LOGIN

### First Time Login
1. Go to `http://localhost:3000/admin/login.html`
2. Enter email: `admin@lcc.lk`
3. Enter password: `Admin@123`
4. Click "LOGIN"
5. You'll be redirected to the admin dashboard

### Admin Dashboard Features
- **Dashboard** - View statistics and analytics
- **Services** - Manage all services
- **Projects** - Manage all projects
- **Templates** - Manage all templates
- **Reviews** - Manage client reviews
- **Offers** - Manage special offers
- **Messages** - View contact messages
- **Settings** - Configure system settings

---

## 📁 PROJECT STRUCTURE

```
lcc-website/
├── home-page.html                    ← Homepage
├── admin/
│   ├── login.html                    ← Admin login
│   └── dashboard.html                ← Admin dashboard
├── frontend/
│   ├── pages/
│   │   ├── software.html             ← Software page
│   │   ├── web-design.html           ← Web design page
│   │   ├── mobile.html               ← Mobile page
│   │   ├── marketing.html            ← Marketing page
│   │   └── cloud.html                ← Cloud page
│   └── js/
│       ├── api-client.js             ← API client
│       └── navigation.js             ← Navigation system
└── backend/
    ├── server.js                     ← Main server
    ├── .env                          ← Configuration
    ├── models/                       ← Database models
    ├── routes/                       ← API routes
    └── package.json                  ← Dependencies
```

---

## 🎨 WHAT'S INCLUDED

### Frontend Features
- ✅ Modern glassmorphism design
- ✅ Smooth animations and transitions
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Dark theme with blue accents
- ✅ Real-time API integration
- ✅ Connection status indicator
- ✅ Loading states and error handling

### Admin Features
- ✅ Professional dashboard
- ✅ 8 management sections
- ✅ Real-time data loading
- ✅ Auto-refresh every 5 seconds
- ✅ CRUD operations (Create, Read, Update, Delete)
- ✅ Statistics and analytics
- ✅ User authentication
- ✅ Role-based access control

### Backend Features
- ✅ Express.js server
- ✅ MongoDB database
- ✅ JWT authentication
- ✅ 50+ API endpoints
- ✅ CORS enabled
- ✅ Rate limiting
- ✅ Error handling
- ✅ File upload support

### Database Features
- ✅ 9 collections (User, Service, Project, Template, Review, Offer, Contact, Visitor, Settings)
- ✅ Sample data pre-loaded
- ✅ Automatic data seeding
- ✅ Proper relationships
- ✅ Indexed queries

---

## 🔧 COMMON TASKS

### Add a New Service
1. Go to Admin Dashboard
2. Click "Services"
3. Click "Add Service"
4. Fill in details
5. Click "Save"

### Add a New Project
1. Go to Admin Dashboard
2. Click "Projects"
3. Click "Add Project"
4. Fill in details
5. Upload image
6. Click "Save"

### Add a New Review
1. Go to Admin Dashboard
2. Click "Reviews"
3. Click "Add Review"
4. Fill in details
5. Click "Save"

### View Contact Messages
1. Go to Admin Dashboard
2. Click "Messages"
3. View all contact submissions
4. Delete if needed

### Change Settings
1. Go to Admin Dashboard
2. Click "Settings"
3. Update configuration
4. Click "Save"

---

## 🐛 TROUBLESHOOTING

### Backend won't start
**Problem**: `Error: connect ECONNREFUSED`

**Solution**:
1. Make sure MongoDB is running
2. Check `MONGODB_URI` in `backend/.env`
3. Verify port 5000 is not in use

### Frontend won't load
**Problem**: `Cannot GET /home-page.html`

**Solution**:
1. Make sure HTTP server is running on port 3000
2. Check you're using correct URL
3. Clear browser cache (Ctrl+Shift+Delete)

### Admin login fails
**Problem**: `Invalid credentials`

**Solution**:
1. Check email: `admin@lcc.lk`
2. Check password: `Admin@123`
3. Make sure backend is running
4. Check MongoDB connection

### API not responding
**Problem**: `Failed to fetch`

**Solution**:
1. Check backend is running
2. Check `API_BASE_URL` in `frontend/js/api-client.js`
3. Check CORS is enabled in `backend/server.js`
4. Check port 5000 is not blocked

---

## 📊 SYSTEM ARCHITECTURE

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND (Port 3000)                 │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Homepage + 5 Service Pages + Admin Pages        │  │
│  │  (HTML, CSS, JavaScript)                         │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                          ↓ (HTTP Requests)
┌─────────────────────────────────────────────────────────┐
│                    BACKEND (Port 5000)                  │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Express.js Server + 50+ API Endpoints           │  │
│  │  (Node.js, Express, Middleware)                  │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                          ↓ (Database Queries)
┌─────────────────────────────────────────────────────────┐
│                    DATABASE (MongoDB)                   │
│  ┌──────────────────────────────────────────────────┐  │
│  │  9 Collections with Sample Data                  │  │
│  │  (User, Service, Project, Template, etc.)        │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

## 🔐 SECURITY

Your system includes:
- ✅ JWT authentication
- ✅ Password hashing (bcryptjs)
- ✅ CORS configuration
- ✅ Rate limiting
- ✅ Security headers (Helmet)
- ✅ Input validation
- ✅ Error handling
- ✅ Environment variables

---

## 📈 PERFORMANCE

Your system is optimized for:
- ✅ Fast load times (< 2 seconds)
- ✅ Smooth animations
- ✅ Responsive design
- ✅ Efficient API calls
- ✅ Database optimization
- ✅ Compression enabled
- ✅ Caching ready

---

## 🚀 NEXT STEPS

### Today
1. ✅ Start backend and frontend
2. ✅ Test all pages
3. ✅ Test admin login
4. ✅ Verify API endpoints

### This Week
1. Add your own content
2. Customize branding
3. Upload projects
4. Add reviews
5. Configure offers

### This Month
1. Deploy to production
2. Configure custom domain
3. Set up monitoring
4. Configure email notifications
5. Add analytics

### This Quarter
1. Scale infrastructure
2. Add more features
3. Optimize performance
4. Expand to new markets
5. Build mobile app

---

## 📚 DOCUMENTATION

### Quick References
- **QUICK_REFERENCE.md** - Common commands and links
- **SYSTEM_STATUS_REPORT.md** - Complete system status
- **PAGE_LINKS_GUIDE.md** - Navigation reference
- **COMPLETE_SYSTEM_READY.md** - System overview

### Detailed Guides
- **README.md** - Project documentation
- **SETUP_INSTRUCTIONS.md** - Setup guide
- **DEPLOYMENT.md** - Deployment guide
- **FEATURES.md** - Features list

---

## 💡 TIPS & TRICKS

### Tip 1: Use Admin Dashboard
The admin dashboard is your control center. Use it to manage all content without touching code.

### Tip 2: Check Browser Console
Press F12 to open developer tools. Check the Console tab for any errors or messages.

### Tip 3: Monitor Backend Logs
Watch the backend terminal for logs. It shows all API requests and errors.

### Tip 4: Test API Endpoints
Use Postman or curl to test API endpoints directly.

### Tip 5: Keep Backups
Always backup your database before making major changes.

---

## 🎯 SUCCESS CHECKLIST

- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Homepage loads without errors
- [ ] All service pages load
- [ ] Admin login works
- [ ] Admin dashboard shows data
- [ ] API health check works
- [ ] No console errors
- [ ] Responsive on mobile
- [ ] All links work

---

## 📞 NEED HELP?

### Documentation
- Read `QUICK_REFERENCE.md` for common tasks
- Read `SYSTEM_STATUS_REPORT.md` for system details
- Read `PAGE_LINKS_GUIDE.md` for navigation

### Contact
- **Email**: lcc.official.club@gmail.com
- **Phone**: +94 75 347 2687
- **WhatsApp**: +94 75 347 2687

### Social Media
- **Facebook**: [Limitless Creative Club](https://facebook.com)
- **YouTube**: [Limitless Creative Club](https://youtube.com/@limitlesscreativeclub)
- **TikTok**: [@lcc_official](https://tiktok.com/@lcc_offitial)

---

## 🎊 YOU'RE ALL SET!

Your LCC system is ready to use. Start the backend and frontend, then explore the amazing features we've built for you.

**Happy coding! 🚀**

---

**Last Updated**: April 16, 2026  
**Version**: 1.0.0  
**Status**: ✅ Ready to Use

