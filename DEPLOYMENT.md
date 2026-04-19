# Deployment Guide - LCC Website System

## 🚀 Quick Deployment Checklist

### 1. Backend Deployment (Render.com)

#### Step 1: Prepare Backend
```bash
cd backend
npm install
```

#### Step 2: Create Render Account
1. Go to [render.com](https://render.com)
2. Sign up with GitHub

#### Step 3: Create Web Service
1. Click "New +" → "Web Service"
2. Connect your GitHub repository
3. Configure:
   - **Name**: lcc-backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free (or paid for production)

#### Step 4: Add Environment Variables
```
PORT=5000
NODE_ENV=production
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key_min_32_characters
JWT_EXPIRE=7d
ADMIN_EMAIL=admin@lcc.lk
ADMIN_PASSWORD=YourSecurePassword123!
MAX_FILE_SIZE=10485760
FRONTEND_URL=https://your-frontend-domain.com
```

#### Step 5: Deploy
- Click "Create Web Service"
- Wait for deployment (5-10 minutes)
- Note your backend URL: `https://lcc-backend.onrender.com`

---

### 2. Database Setup (MongoDB Atlas)

#### Step 1: Create MongoDB Atlas Account
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for free

#### Step 2: Create Cluster
1. Click "Build a Database"
2. Choose "FREE" tier (M0)
3. Select region closest to your users
4. Click "Create Cluster"

#### Step 3: Create Database User
1. Go to "Database Access"
2. Click "Add New Database User"
3. Create username and password
4. Set permissions to "Read and write to any database"

#### Step 4: Configure Network Access
1. Go to "Network Access"
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
4. Confirm

#### Step 5: Get Connection String
1. Go to "Database" → "Connect"
2. Choose "Connect your application"
3. Copy connection string
4. Replace `<password>` with your database user password
5. Replace `<dbname>` with `lcc_database`

Example:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/lcc_database?retryWrites=true&w=majority
```

#### Step 6: Update Backend Environment
- Add this connection string to Render environment variables as `MONGODB_URI`

---

### 3. Frontend Deployment (Vercel)

#### Step 1: Prepare Frontend
1. Update API URL in `frontend/js/api-client.js`:
```javascript
const API_BASE_URL = 'https://lcc-backend.onrender.com/api';
```

2. Update API URL in `admin/js/api.js`:
```javascript
const API_URL = 'https://lcc-backend.onrender.com/api';
```

#### Step 2: Create Vercel Account
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub

#### Step 3: Deploy Frontend
1. Click "Add New..." → "Project"
2. Import your GitHub repository
3. Configure:
   - **Framework Preset**: Other
   - **Root Directory**: `./` (or `./frontend` if separate)
   - **Build Command**: (leave empty for static site)
   - **Output Directory**: (leave empty)

4. Click "Deploy"
5. Wait for deployment (2-3 minutes)
6. Note your frontend URL: `https://lcc-website.vercel.app`

#### Step 4: Deploy Admin Panel
1. Create another Vercel project
2. Configure:
   - **Root Directory**: `./admin`
3. Deploy
4. Note admin URL: `https://lcc-admin.vercel.app`

---

### 4. Alternative: Netlify Deployment

#### Frontend on Netlify
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub
3. Click "Add new site" → "Import an existing project"
4. Connect GitHub repository
5. Configure:
   - **Build command**: (leave empty)
   - **Publish directory**: `frontend` (or root)
6. Click "Deploy site"

---

### 5. Create Admin User

After backend is deployed:

```bash
# SSH into Render or run locally with production DB
cd backend
node scripts/createAdmin.js
```

Or use API directly:
```bash
curl -X POST https://lcc-backend.onrender.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin",
    "email": "admin@lcc.lk",
    "password": "YourSecurePassword123!",
    "role": "admin"
  }'
```

---

### 6. Update CORS Settings

In `backend/server.js`, update CORS configuration:

```javascript
app.use(cors({
  origin: [
    'https://lcc-website.vercel.app',
    'https://lcc-admin.vercel.app',
    'https://your-custom-domain.com'
  ],
  credentials: true
}));
```

Redeploy backend after this change.

---

### 7. Custom Domain Setup (Optional)

#### For Vercel:
1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions

#### For Render:
1. Go to Settings → Custom Domain
2. Add your domain
3. Update DNS records as instructed

---

### 8. SSL/HTTPS

Both Render and Vercel provide free SSL certificates automatically. No additional configuration needed.

---

### 9. Environment-Specific Configuration

Create different environment files:

**Development** (`.env.development`):
```env
MONGODB_URI=mongodb://localhost:27017/lcc_database
FRONTEND_URL=http://localhost:3000
```

**Production** (`.env.production`):
```env
MONGODB_URI=mongodb+srv://...
FRONTEND_URL=https://lcc-website.vercel.app
```

---

### 10. Post-Deployment Checklist

- [ ] Backend is running and accessible
- [ ] Database connection is working
- [ ] Admin user is created
- [ ] Frontend can connect to backend API
- [ ] Admin panel can connect to backend API
- [ ] CORS is properly configured
- [ ] Environment variables are set correctly
- [ ] File uploads are working
- [ ] Contact form is working
- [ ] Visitor tracking is working
- [ ] All API endpoints are accessible
- [ ] SSL certificates are active
- [ ] Custom domains are configured (if applicable)

---

### 11. Monitoring & Maintenance

#### Render Monitoring:
- Check logs in Render dashboard
- Set up health checks
- Monitor resource usage

#### MongoDB Atlas Monitoring:
- Check database metrics
- Set up alerts for high usage
- Monitor connection count

#### Error Tracking:
Consider adding error tracking services:
- Sentry
- LogRocket
- Rollbar

---

### 12. Backup Strategy

#### Database Backups:
MongoDB Atlas provides automatic backups on paid tiers.

For free tier:
```bash
# Manual backup
mongodump --uri="your_mongodb_uri" --out=./backup
```

#### Code Backups:
- Keep code in GitHub
- Tag releases
- Use branches for different environments

---

### 13. Performance Optimization

#### Backend:
- Enable compression (already configured)
- Use caching for frequently accessed data
- Optimize database queries
- Add indexes to MongoDB collections

#### Frontend:
- Minify JavaScript and CSS
- Optimize images
- Use CDN for static assets
- Enable browser caching

---

### 14. Security Checklist

- [ ] Change default admin password
- [ ] Use strong JWT secret (min 32 characters)
- [ ] Enable rate limiting (already configured)
- [ ] Validate all user inputs
- [ ] Sanitize file uploads
- [ ] Use HTTPS everywhere
- [ ] Keep dependencies updated
- [ ] Regular security audits

---

### 15. Scaling Considerations

#### When to Scale:
- More than 1000 daily visitors
- Slow response times
- Database connection limits reached

#### Scaling Options:
- Upgrade Render instance
- Upgrade MongoDB Atlas tier
- Add Redis for caching
- Use CDN for static assets
- Implement load balancing

---

### 16. Troubleshooting

#### Backend not starting:
- Check Render logs
- Verify environment variables
- Test MongoDB connection

#### Frontend can't connect to backend:
- Check CORS configuration
- Verify API URL in frontend code
- Check network tab in browser DevTools

#### Database connection issues:
- Verify MongoDB Atlas IP whitelist
- Check connection string format
- Ensure database user has correct permissions

---

### 17. Cost Estimation

#### Free Tier (Development):
- Render: Free (with limitations)
- MongoDB Atlas: Free (512MB storage)
- Vercel: Free (hobby plan)
- **Total: $0/month**

#### Production Tier:
- Render: $7-25/month
- MongoDB Atlas: $9-57/month
- Vercel: $20/month (Pro plan)
- Custom domain: $10-15/year
- **Total: ~$36-102/month**

---

### 18. Support & Resources

- Render Docs: https://render.com/docs
- MongoDB Atlas Docs: https://docs.atlas.mongodb.com
- Vercel Docs: https://vercel.com/docs
- Node.js Docs: https://nodejs.org/docs

---

## 🎉 Deployment Complete!

Your LCC website system is now live and ready to use!

**Frontend**: https://your-frontend-url.vercel.app
**Admin Panel**: https://your-admin-url.vercel.app
**Backend API**: https://your-backend-url.onrender.com

Remember to:
1. Change default admin password
2. Configure custom domains
3. Set up monitoring
4. Regular backups
5. Keep dependencies updated
