# Limitless Creative Club (LCC) - Full-Stack Website System

A complete, production-ready full-stack website management system with centralized admin control.

## 🚀 Features

### Frontend
- Modern glassmorphism UI with smooth animations
- Fully responsive design
- Dark theme with gradient effects
- Multiple service pages (Software, Web, Mobile, Marketing, Cloud, Templates)
- Dynamic content loading from backend
- Visitor tracking
- Contact form with backend integration

### Backend (Node.js + Express + MongoDB)
- RESTful API architecture
- JWT authentication & authorization
- Role-based access control (Admin, Editor, Viewer)
- File upload system (images, videos, documents)
- Visitor analytics & tracking
- Real-time data management

### Admin Panel
- Professional dashboard with statistics
- Manage all content from one place:
  - Services
  - Projects
  - Templates
  - Reviews
  - Offers
  - Contact messages
  - Analytics
  - Settings
- Theme customization (colors, homepage content)
- Live content visibility toggle
- File upload management
- User management

## 📁 Project Structure

```
lcc-website/
├── backend/
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── middleware/       # Auth & validation
│   ├── uploads/          # Uploaded files
│   ├── server.js         # Main server file
│   ├── package.json
│   └── .env.example
├── admin/
│   ├── js/
│   │   ├── api.js        # API client
│   │   └── admin.js      # Admin logic
│   ├── index.html        # Admin dashboard
│   └── login.html        # Admin login
├── frontend/
│   ├── home-page.html    # Main homepage
│   ├── js/
│   │   └── lcc-utils.js  # Frontend utilities
│   └── [other pages]
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Configure `.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/lcc_database
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
ADMIN_EMAIL=admin@lcc.lk
ADMIN_PASSWORD=Admin@123
FRONTEND_URL=http://localhost:3000
```

5. Start the server:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. Update API URL in frontend files:
   - In `admin/js/api.js`, set `API_URL` to your backend URL
   - In frontend JavaScript files, update API endpoints

2. Serve frontend files using any static server:
```bash
# Using Python
python -m http.server 3000

# Using Node.js http-server
npx http-server -p 3000

# Or use VS Code Live Server extension
```

### Database Setup

The system will automatically create collections on first use. To create an admin user:

1. Start the backend server
2. Use the register endpoint or MongoDB directly:

```javascript
// Using MongoDB shell or Compass
db.users.insertOne({
  name: "Admin",
  email: "admin@lcc.lk",
  password: "$2a$12$hashed_password_here", // Use bcrypt to hash
  role: "admin",
  isActive: true,
  createdAt: new Date()
})
```

Or use the API:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin",
    "email": "admin@lcc.lk",
    "password": "Admin@123",
    "role": "admin"
  }'
```

## 🔐 Default Admin Credentials

```
Email: admin@lcc.lk
Password: Admin@123
```

**⚠️ IMPORTANT: Change these credentials immediately in production!**

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Services
- `GET /api/services` - Get all visible services
- `GET /api/services/all` - Get all services (admin)
- `POST /api/services` - Create service (admin)
- `PUT /api/services/:id` - Update service (admin)
- `DELETE /api/services/:id` - Delete service (admin)

### Projects
- `GET /api/projects` - Get all visible projects
- `GET /api/projects/all` - Get all projects (admin)
- `POST /api/projects` - Create project (admin)
- `PUT /api/projects/:id` - Update project (admin)
- `DELETE /api/projects/:id` - Delete project (admin)

### Templates
- `GET /api/templates` - Get all visible templates
- `GET /api/templates/all` - Get all templates (admin)
- `POST /api/templates` - Create template (admin)
- `PUT /api/templates/:id` - Update template (admin)
- `DELETE /api/templates/:id` - Delete template (admin)

### Reviews
- `GET /api/reviews` - Get all visible reviews
- `POST /api/reviews` - Create review (admin)
- `PUT /api/reviews/:id` - Update review (admin)
- `DELETE /api/reviews/:id` - Delete review (admin)

### Offers
- `GET /api/offers` - Get all active offers
- `POST /api/offers` - Create offer (admin)
- `PUT /api/offers/:id` - Update offer (admin)
- `DELETE /api/offers/:id` - Delete offer (admin)

### Contacts
- `POST /api/contacts` - Submit contact form
- `GET /api/contacts` - Get all contacts (admin)
- `GET /api/contacts/stats` - Get contact statistics (admin)
- `PUT /api/contacts/:id` - Update contact (admin)
- `DELETE /api/contacts/:id` - Delete contact (admin)

### Visitors
- `POST /api/visitors/track` - Track visitor
- `GET /api/visitors/stats` - Get visitor statistics (admin)
- `GET /api/visitors` - Get all visitors (admin)

### Settings
- `GET /api/settings` - Get all settings
- `PUT /api/settings/:key` - Update setting (admin)
- `POST /api/settings/bulk` - Bulk update settings (admin)

### Upload
- `POST /api/upload/single` - Upload single file (admin)
- `POST /api/upload/multiple` - Upload multiple files (admin)
- `DELETE /api/upload/:filename` - Delete file (admin)

## 🚀 Deployment

### Backend Deployment (Render/Railway)

1. Create account on Render.com or Railway.app
2. Connect your GitHub repository
3. Set environment variables
4. Deploy

### Frontend Deployment (Vercel/Netlify)

1. Create account on Vercel or Netlify
2. Connect your GitHub repository
3. Set build settings (if needed)
4. Deploy

### Database (MongoDB Atlas)

1. Create account on MongoDB Atlas
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in backend `.env`

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected admin routes
- Role-based access control
- File upload validation
- Rate limiting
- CORS configuration
- Helmet security headers

## 📱 Admin Panel Features

### Dashboard
- Total visitors count
- Projects count
- New messages count
- Reviews count
- Recent activity feed

### Content Management
- Add/Edit/Delete services
- Add/Edit/Delete projects
- Add/Edit/Delete templates
- Add/Edit/Delete reviews
- Add/Edit/Delete offers
- View/Manage contact messages

### Analytics
- Visitor statistics (24h, 7d, 30d)
- Top pages
- Unique visitors
- Traffic sources

### Settings
- Theme customization (colors)
- Homepage content editing
- SEO settings
- Social media links

## 🎨 Customization

### Theme Colors
Update in Admin Panel > Settings > Theme Settings

### Homepage Content
Update in Admin Panel > Settings > Homepage Settings

### Adding New Services
Admin Panel > Services > Add Service

### Adding New Projects
Admin Panel > Projects > Add Project

## 📝 License

MIT License - Feel free to use for personal and commercial projects

## 👥 Support

For support, email: lcc.official.club@gmail.com

## 🌟 Credits

Developed by Limitless Creative Club (LCC)
Website: https://lcc.lk
