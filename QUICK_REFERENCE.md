# 🚀 LCC SYSTEM - QUICK REFERENCE GUIDE

## ⚡ QUICK START (30 seconds)

### Terminal 1: Start Backend
```bash
cd backend
npm run dev
```

### Terminal 2: Start Frontend
```bash
python -m http.server 3000
```

### Open Browser
```
http://localhost:3000/home-page.html
```

---

## 📍 QUICK LINKS

| Page | URL |
|------|-----|
| **Homepage** | `http://localhost:3000/home-page.html` |
| **Software** | `http://localhost:3000/frontend/pages/software.html` |
| **Web Design** | `http://localhost:3000/frontend/pages/web-design.html` |
| **Mobile** | `http://localhost:3000/frontend/pages/mobile.html` |
| **Marketing** | `http://localhost:3000/frontend/pages/marketing.html` |
| **Cloud** | `http://localhost:3000/frontend/pages/cloud.html` |
| **Admin Login** | `http://localhost:3000/admin/login.html` |
| **Admin Dashboard** | `http://localhost:3000/admin/dashboard.html` |
| **API Health** | `http://localhost:5000/api/health` |

---

## 🔐 ADMIN CREDENTIALS

```
Email: admin@lcc.lk
Password: Admin@123
```

---

## 🛠️ COMMON COMMANDS

### Backend Commands
```bash
# Start development server
npm run dev

# Start production server
npm start

# Create admin user
npm run create-admin

# Test API
node test-api.js
```

### Frontend Commands
```bash
# Start HTTP server (Python 3)
python -m http.server 3000

# Start HTTP server (Node.js)
npx http-server -p 3000

# Start HTTP server (PHP)
php -S localhost:3000
```

---

## 📊 API ENDPOINTS QUICK REFERENCE

### Health Check
```
GET http://localhost:5000/api/health
```

### Services
```
GET http://localhost:5000/api/services
GET http://localhost:5000/api/services/all (admin)
POST http://localhost:5000/api/services (admin)
PUT http://localhost:5000/api/services/:id (admin)
DELETE http://localhost:5000/api/services/:id (admin)
```

### Projects
```
GET http://localhost:5000/api/projects
GET http://localhost:5000/api/projects/all (admin)
POST http://localhost:5000/api/projects (admin)
PUT http://localhost:5000/api/projects/:id (admin)
DELETE http://localhost:5000/api/projects/:id (admin)
```

### Templates
```
GET http://localhost:5000/api/templates
GET http://localhost:5000/api/templates/all (admin)
POST http://localhost:5000/api/templates (admin)
PUT http://localhost:5000/api/templates/:id (admin)
DELETE http://localhost:5000/api/templates/:id (admin)
```

### Reviews
```
GET http://localhost:5000/api/reviews
GET http://localhost:5000/api/reviews/all (admin)
POST http://localhost:5000/api/reviews (admin)
PUT http://localhost:5000/api/reviews/:id (admin)
DELETE http://localhost:5000/api/reviews/:id (admin)
```

### Offers
```
GET http://localhost:5000/api/offers
GET http://localhost:5000/api/offers/all (admin)
POST http://localhost:5000/api/offers (admin)
PUT http://localhost:5000/api/offers/:id (admin)
DELETE http://localhost:5000/api/offers/:id (admin)
```

### Contacts
```
GET http://localhost:5000/api/contacts (admin)
POST http://localhost:5000/api/contacts
GET http://localhost:5000/api/contacts/stats (admin)
DELETE http://localhost:5000/api/contacts/:id (admin)
```

### Visitors
```
POST http://localhost:5000/api/visitors/track
GET http://localhost:5000/api/visitors/stats (admin)
```

### Settings
```
GET http://localhost:5000/api/settings
GET http://localhost:5000/api/settings/:key
PUT http://localhost:5000/api/settings/:key (admin)
```

### Upload
```
POST http://localhost:5000/api/upload/single (admin)
POST http://localhost:5000/api/upload/multiple (admin)
```

---

## 🔍 TROUBLESHOOTING

### Backend won't start
```bash
# Check if port 5000 is in use
netstat -ano | findstr :5000

# Kill process on port 5000
taskkill /PID <PID> /F

# Check MongoDB connection
# Verify MONGODB_URI in backend/.env
```

### Frontend won't load
```bash
# Check if port 3000 is in use
netstat -ano | findstr :3000

# Try different port
python -m http.server 3001

# Clear browser cache
# Ctrl+Shift+Delete (Chrome/Firefox)
```

### API not responding
```bash
# Check backend is running
curl http://localhost:5000/api/health

# Check CORS is enabled
# Verify backend/server.js has cors() middleware

# Check frontend API_BASE_URL
# Should be: http://localhost:5000/api
```

### Admin login not working
```bash
# Check credentials
Email: admin@lcc.lk
Password: Admin@123

# Check MongoDB is running
# Verify MONGODB_URI in backend/.env

# Check JWT_SECRET in backend/.env
```

---

## 📁 FILE LOCATIONS

### Frontend Files
- Homepage: `home-page.html`
- Service Pages: `frontend/pages/*.html`
- Admin Pages: `admin/*.html`
- API Client: `frontend/js/api-client.js`
- Navigation: `frontend/js/navigation.js`

### Backend Files
- Server: `backend/server.js`
- Models: `backend/models/*.js`
- Routes: `backend/routes/*.js`
- Middleware: `backend/middleware/*.js`
- Config: `backend/.env`

### Documentation
- System Status: `SYSTEM_STATUS_REPORT.md`
- Quick Reference: `QUICK_REFERENCE.md`
- Page Links: `PAGE_LINKS_GUIDE.md`
- Complete System: `COMPLETE_SYSTEM_READY.md`

---

## 🎨 CUSTOMIZATION QUICK TIPS

### Change Colors
Edit `home-page.html` CSS variables:
```css
:root {
  --accent: #3B82F6;      /* Primary color */
  --glow: #2563EB;        /* Glow color */
  --bg-primary: #000000;  /* Background */
}
```

### Change Fonts
Edit `home-page.html` font imports:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=YOUR_FONT">
```

### Change Content
Edit `home-page.html` HTML sections:
- Hero section: Line ~400
- Services section: Line ~600
- About section: Line ~300
- Contact section: Line ~800

### Add New Service
1. Create new page in `frontend/pages/`
2. Copy template from existing service page
3. Update content
4. Add link to homepage
5. Add link to navigation

---

## 📊 MONITORING

### Check Backend Logs
```bash
# Terminal where backend is running
# Look for:
# ✅ MongoDB Connected
# 🚀 LCC Server running on port 5000
```

### Check Frontend Console
```
F12 → Console tab
Look for:
✅ API connected
No red errors
```

### Check API Health
```
http://localhost:5000/api/health
Should return:
{
  "status": "OK",
  "message": "LCC API is running",
  "timestamp": "2026-04-16T..."
}
```

---

## 🚀 DEPLOYMENT CHECKLIST

### Before Deployment
- [ ] Update `FRONTEND_URL` in `backend/.env`
- [ ] Update `API_BASE_URL` in `frontend/js/api-client.js`
- [ ] Change `JWT_SECRET` to secure value
- [ ] Update `MONGODB_URI` to production database
- [ ] Test all pages
- [ ] Test all API endpoints
- [ ] Test admin login
- [ ] Test file uploads

### Frontend Deployment
- [ ] Push to GitHub
- [ ] Connect to Vercel/Netlify
- [ ] Set environment variables
- [ ] Deploy

### Backend Deployment
- [ ] Push to GitHub
- [ ] Connect to Render/Railway
- [ ] Set environment variables
- [ ] Deploy

### Database Deployment
- [ ] Create MongoDB Atlas account
- [ ] Create cluster
- [ ] Get connection string
- [ ] Update `MONGODB_URI`

---

## 📞 SUPPORT

### Documentation
- `SYSTEM_STATUS_REPORT.md` - Full system status
- `COMPLETE_SYSTEM_READY.md` - System overview
- `PAGE_LINKS_GUIDE.md` - Navigation reference
- `QUICK_REFERENCE.md` - This file

### Contact
- **Email**: lcc.official.club@gmail.com
- **Phone**: +94 75 347 2687
- **WhatsApp**: +94 75 347 2687

---

## ✨ QUICK WINS

### Add a New Service (5 minutes)
1. Create `frontend/pages/new-service.html`
2. Copy content from `software.html`
3. Update title and content
4. Add link to homepage
5. Done!

### Add a New Review (2 minutes)
1. Go to Admin Dashboard
2. Click "Reviews"
3. Click "Add Review"
4. Fill in details
5. Click "Save"
6. Done!

### Add a New Project (3 minutes)
1. Go to Admin Dashboard
2. Click "Projects"
3. Click "Add Project"
4. Fill in details
5. Upload image
6. Click "Save"
7. Done!

### Change Homepage Text (1 minute)
1. Edit `home-page.html`
2. Find the text you want to change
3. Update it
4. Save file
5. Refresh browser
6. Done!

---

## 🎯 PERFORMANCE TIPS

### Frontend Optimization
- Use CDN for images
- Compress images before upload
- Minimize CSS/JS
- Enable gzip compression
- Use lazy loading

### Backend Optimization
- Add database indexes
- Use caching
- Optimize queries
- Enable compression
- Use rate limiting

### Database Optimization
- Create indexes on frequently queried fields
- Archive old data
- Regular backups
- Monitor query performance

---

## 🔒 SECURITY TIPS

### Passwords
- Change default admin password
- Use strong passwords (12+ characters)
- Use unique passwords

### API Keys
- Never commit `.env` file
- Use environment variables
- Rotate keys regularly
- Use HTTPS in production

### Database
- Use strong MongoDB password
- Enable authentication
- Use IP whitelist
- Regular backups

### Frontend
- Validate all inputs
- Sanitize user data
- Use HTTPS
- Keep dependencies updated

---

## 📈 SCALING TIPS

### When to Scale
- Traffic > 1000 requests/day
- Database size > 1GB
- Response time > 500ms

### How to Scale
- Add load balancer
- Use CDN
- Optimize database
- Add caching layer
- Use microservices

---

**Last Updated**: April 16, 2026  
**Version**: 1.0.0  
**Status**: ✅ Ready to Use

