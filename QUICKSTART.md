# 🚀 Quick Start Guide - LCC Website System

Get your LCC website up and running in 10 minutes!

## Prerequisites

- Node.js installed (v16+)
- MongoDB installed locally OR MongoDB Atlas account
- A code editor (VS Code recommended)
- Terminal/Command Prompt

---

## Step 1: Clone/Download Project

```bash
# If using Git
git clone <your-repo-url>
cd lcc-website

# Or download and extract ZIP file
```

---

## Step 2: Backend Setup (5 minutes)

### 2.1 Install Dependencies

```bash
cd backend
npm install
```

### 2.2 Configure Environment

```bash
# Copy example environment file
cp .env.example .env

# Edit .env file with your settings
```

**Minimum required settings in `.env`:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/lcc_database
JWT_SECRET=your_secret_key_min_32_characters_long_please
ADMIN_EMAIL=admin@lcc.lk
ADMIN_PASSWORD=Admin@123
FRONTEND_URL=http://localhost:3000
```

### 2.3 Start MongoDB

**Option A: Local MongoDB**
```bash
# Windows
net start MongoDB

# Mac/Linux
sudo systemctl start mongod
```

**Option B: MongoDB Atlas**
- Create free account at mongodb.com/cloud/atlas
- Create cluster
- Get connection string
- Update `MONGODB_URI` in `.env`

### 2.4 Create Admin User

```bash
npm run create-admin
```

You should see:
```
✅ Connected to MongoDB
✅ Admin user created successfully
Email: admin@lcc.lk
Password: Admin@123
```

### 2.5 Start Backend Server

```bash
npm run dev
```

You should see:
```
🚀 LCC Server running on port 5000
📍 Environment: development
✅ MongoDB Connected
```

**Backend is now running at: http://localhost:5000**

---

## Step 3: Frontend Setup (2 minutes)

### 3.1 Open New Terminal

Keep backend running, open a new terminal window.

### 3.2 Navigate to Project Root

```bash
cd /path/to/lcc-website
```

### 3.3 Start Frontend Server

**Option A: Using Python**
```bash
python -m http.server 3000
```

**Option B: Using Node.js**
```bash
npx http-server -p 3000
```

**Option C: Using VS Code Live Server**
- Install "Live Server" extension
- Right-click on `home-page.html`
- Select "Open with Live Server"

**Frontend is now running at: http://localhost:3000**

---

## Step 4: Access Admin Panel (1 minute)

### 4.1 Open Admin Login

Navigate to: **http://localhost:3000/admin/login.html**

### 4.2 Login with Default Credentials

```
Email: admin@lcc.lk
Password: Admin@123
```

### 4.3 You're In!

You should now see the admin dashboard with statistics and management options.

---

## Step 5: Test Everything (2 minutes)

### 5.1 Test Homepage
- Open: http://localhost:3000/home-page.html
- Check if page loads correctly
- Scroll through sections

### 5.2 Test Contact Form
- Scroll to contact section
- Fill out form
- Submit
- Check admin panel → Messages

### 5.3 Test Admin Features
- Go to Services section
- Try adding a new service
- Check if it appears in the list
- Try editing/deleting

---

## 🎉 Success! Your System is Running

### What You Have Now:

✅ Backend API running on port 5000
✅ Frontend website running on port 3000
✅ Admin panel accessible and functional
✅ Database connected and working
✅ Admin user created

---

## Next Steps

### 1. Customize Content

**In Admin Panel:**
- Add your real services
- Upload project images
- Add client reviews
- Create special offers
- Update homepage settings

### 2. Customize Design

**In Settings:**
- Change theme colors
- Update hero title/subtitle
- Modify branding

### 3. Add Content

**Recommended order:**
1. Services (what you offer)
2. Projects (your portfolio)
3. Reviews (client testimonials)
4. Offers (special deals)
5. Templates (if applicable)

---

## Common Issues & Solutions

### Issue: "Cannot connect to MongoDB"

**Solution:**
```bash
# Check if MongoDB is running
# Windows:
sc query MongoDB

# Mac/Linux:
sudo systemctl status mongod

# If not running, start it:
# Windows:
net start MongoDB

# Mac/Linux:
sudo systemctl start mongod
```

### Issue: "Port 5000 already in use"

**Solution:**
```bash
# Change PORT in .env file
PORT=5001

# Or kill process using port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:5000 | xargs kill -9
```

### Issue: "Admin login not working"

**Solution:**
```bash
# Recreate admin user
cd backend
npm run create-admin

# Check if JWT_SECRET is set in .env
# Must be at least 32 characters
```

### Issue: "Frontend can't connect to backend"

**Solution:**
1. Check if backend is running (http://localhost:5000/api/health)
2. Check API_BASE_URL in `frontend/js/api-client.js`
3. Check CORS settings in `backend/server.js`

### Issue: "CORS error in browser console"

**Solution:**
Update `backend/server.js`:
```javascript
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

---

## Development Workflow

### Daily Development:

1. **Start Backend:**
```bash
cd backend
npm run dev
```

2. **Start Frontend:**
```bash
# In project root
python -m http.server 3000
# or
npx http-server -p 3000
```

3. **Make Changes:**
- Backend changes: Server auto-restarts (nodemon)
- Frontend changes: Refresh browser

4. **Test Changes:**
- Check browser console for errors
- Check backend terminal for API logs
- Test in admin panel

---

## File Structure Quick Reference

```
lcc-website/
├── backend/              # Backend API
│   ├── models/          # Database models
│   ├── routes/          # API endpoints
│   ├── middleware/      # Auth & validation
│   ├── server.js        # Main server
│   └── .env             # Configuration
│
├── admin/               # Admin Panel
│   ├── index.html       # Dashboard
│   ├── login.html       # Login page
│   └── js/              # Admin scripts
│
├── frontend/            # Public Website
│   ├── home-page.html   # Homepage
│   └── js/              # Frontend scripts
│
└── README.md            # Documentation
```

---

## Useful Commands

```bash
# Backend
cd backend
npm install              # Install dependencies
npm run dev             # Start development server
npm start               # Start production server
npm run create-admin    # Create admin user

# Check if backend is running
curl http://localhost:5000/api/health

# View backend logs
# (Just watch the terminal where you ran npm run dev)
```

---

## Testing Checklist

Before deploying, test these features:

- [ ] Homepage loads correctly
- [ ] All sections display properly
- [ ] Contact form submits successfully
- [ ] Admin login works
- [ ] Admin dashboard shows statistics
- [ ] Can add/edit/delete services
- [ ] Can add/edit/delete projects
- [ ] Can add/edit/delete reviews
- [ ] Can add/edit/delete offers
- [ ] Can view contact messages
- [ ] Can view visitor analytics
- [ ] Settings can be updated
- [ ] File upload works
- [ ] Theme changes apply

---

## Ready for Production?

Once everything works locally, follow **DEPLOYMENT.md** for production deployment instructions.

---

## Need Help?

- Check README.md for detailed documentation
- Check DEPLOYMENT.md for deployment guide
- Review API endpoints in backend/routes/
- Check browser console for frontend errors
- Check terminal for backend errors

---

## 🎊 Congratulations!

You now have a fully functional, production-ready website management system!

**What's Next?**
1. Customize your content
2. Add your branding
3. Test all features
4. Deploy to production
5. Share with the world!

---

**Made with ❤️ by Limitless Creative Club**
