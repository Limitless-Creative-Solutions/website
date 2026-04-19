# 🌐 MongoDB Atlas Setup - සම්පූර්ණ මාර්ගෝපදේශය

## 📌 MongoDB Atlas කියන්නේ මොකක්ද?

MongoDB Atlas කියන්නේ MongoDB හි cloud database service එකයි. මේකෙන් ඔයාට:
- ✅ FREE database එකක් ලබා ගන්න පුළුවන් (512MB storage)
- ✅ කොහෙන් හරි internet connection එකක් තියෙනවා නම් access කරන්න පුළුවන්
- ✅ Local MongoDB install කරන්න අවශ්‍ය නැහැ
- ✅ Automatic backups හා security features

---

## 🚀 Step-by-Step Setup

### **STEP 1: Account එකක් Create කරන්න**

1. Browser එකේ මේ link එක open කරන්න:
   ```
   https://www.mongodb.com/cloud/atlas/register
   ```

2. Sign up කරන්න:
   - Email address එක enter කරන්න
   - Password එකක් හදාගන්න
   - "Create your Atlas account" click කරන්න
   
   **හෝ** Google/GitHub account එකෙන් sign up කරන්න

3. Email verification:
   - ඔයාගේ email එකට verification link එකක් එයි
   - එය click කරලා verify කරන්න

---

### **STEP 2: Organization & Project Setup**

1. Login වුණ පසු "Create an Organization" page එක එයි:
   - Organization Name: `LCC Development` (හෝ ඕනෑම නමක්)
   - "Next" click කරන්න

2. Add Members (Optional):
   - මේක skip කරන්න පුළුවන්
   - "Create Organization" click කරන්න

3. Create a Project:
   - Project Name: `LCC Website`
   - "Next" click කරන්න
   - "Create Project" click කරන්න

---

### **STEP 3: Free Cluster එකක් Create කරන්න**

1. "Build a Database" button එක click කරන්න

2. Deployment Option Select කරන්න:
   - **"Shared" (FREE)** option එක select කරන්න
   - "Create" button එක click කරන්න

3. Cloud Provider & Region:
   - **Provider:** AWS (recommended)
   - **Region:** Singapore (ap-southeast-1) හෝ Mumbai (ap-south-1)
     - මේවා Sri Lanka වලට වේගවත්
   - Cluster Tier: **M0 Sandbox (FREE)**
   - Cluster Name: `Cluster0` (default එක OK)

4. "Create Cluster" click කරන්න
   - Cluster එක create වෙන්න minutes 3-5ක් විතර යයි

---

### **STEP 4: Database User එකක් Create කරන්න**

Cluster එක create වෙද්දී "Security Quickstart" popup එකක් එයි:

1. **Authentication Method:**
   - "Username and Password" select කරන්න

2. **Create Database User:**
   - Username: `lccadmin`
   - Password: ශක්තිමත් password එකක් හදාගන්න
     - උදාහරණය: `LCC@2026Secure!`
     - **⚠️ මේ password එක save කරගන්න!**
   - "Create User" click කරන්න

**Popup එක නැත්නම්:**
- Left sidebar එකේ "Database Access" click කරන්න
- "Add New Database User" click කරන්න
- ඉහත විදිහට user එක create කරන්න

---

### **STEP 5: Network Access Configure කරන්න**

1. Security Quickstart popup එකේ:
   - "Add My Current IP Address" click කරන්න
   - **හෝ** "Allow Access from Anywhere" select කරන්න
     - IP Address: `0.0.0.0/0` (development සඳහා)
   - "Finish and Close" click කරන්න

**Popup එක නැත්නම්:**
- Left sidebar එකේ "Network Access" click කරන්න
- "Add IP Address" click කරන්න
- "Allow Access from Anywhere" select කරන්න
- "Confirm" click කරන්න

⚠️ **Security Note:** Production environment එකක් නම් specific IP addresses විතරක් allow කරන්න.

---

### **STEP 6: Connection String එක ගන්න**

1. Left sidebar එකේ "Database" click කරන්න

2. ඔයාගේ cluster එකේ "Connect" button එක click කරන්න

3. Connection method select කරන්න:
   - "Drivers" option එක click කරන්න

4. Driver version select කරන්න:
   - Driver: **Node.js**
   - Version: **5.5 or later** (latest එක)

5. Connection string එක copy කරන්න:
   ```
   mongodb+srv://lccadmin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

6. **⚠️ වැදගත්:**
   - `<password>` කොටස ඔයාගේ actual password එකෙන් replace කරන්න
   - Database name එක add කරන්න: `/lcc_database` before `?`
   
   **Final format:**
   ```
   mongodb+srv://lccadmin:LCC@2026Secure!@cluster0.xxxxx.mongodb.net/lcc_database?retryWrites=true&w=majority
   ```

---

### **STEP 7: Backend Configuration**

1. `backend/.env` file එක open කරන්න

2. MongoDB Atlas connection string එක paste කරන්න:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database - MongoDB Atlas
MONGODB_URI=mongodb+srv://lccadmin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/lcc_database?retryWrites=true&w=majority

# JWT Secret
JWT_SECRET=lcc_super_secret_key_2026_change_in_production
JWT_EXPIRE=7d

# Admin Credentials
ADMIN_EMAIL=admin@lcc.lk
ADMIN_PASSWORD=Admin@123

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

3. **Password Special Characters:**
   - Password එකේ special characters තියෙනවා නම් URL encode කරන්න:
     - `@` → `%40`
     - `#` → `%23`
     - `$` → `%24`
     - `%` → `%25`
     - `&` → `%26`
   
   **උදාහරණය:**
   - Original: `LCC@2026#Secure!`
   - Encoded: `LCC%402026%23Secure!`

---

### **STEP 8: Test Connection**

1. Backend server එක start කරන්න:
   ```bash
   cd backend
   npm install
   npm start
   ```

2. Success message එක බලන්න:
   ```
   ✅ MongoDB Connected
   🚀 LCC Server running on port 5000
   ```

3. Browser එකේ test කරන්න:
   ```
   http://localhost:5000/api/health
   ```

---

## 🔧 Common Issues & Solutions

### **Issue 1: Authentication Failed**

**Error:**
```
MongoServerError: bad auth : authentication failed
```

**Solution:**
- Username හා password එක හරියටම තියෙනවද බලන්න
- Password එකේ special characters URL encode කරලා තියෙනවද බලන්න
- Database Access settings එකේ user එක properly create වෙලා තියෙනවද බලන්න

---

### **Issue 2: Network Timeout**

**Error:**
```
MongooseServerSelectionError: connect ETIMEDOUT
```

**Solution:**
- Network Access settings එකේ IP address allow කරලා තියෙනවද බලන්න
- Firewall හෝ antivirus MongoDB connections block කරනවද බලන්න
- Internet connection එක stable ද බලන්න

---

### **Issue 3: Database Name Missing**

**Error:**
```
MongooseError: Operation failed
```

**Solution:**
- Connection string එකේ database name එක (`/lcc_database`) තියෙනවද බලන්න
- Format: `...mongodb.net/lcc_database?retryWrites=...`

---

### **Issue 4: Connection String Format Error**

**Error:**
```
MongoParseError: Invalid connection string
```

**Solution:**
- Connection string එක හරියටම copy කරලා තියෙනවද බලන්න
- Extra spaces හෝ line breaks නැද්ද බලන්න
- Quotes (`"` හෝ `'`) වලින් wrap කරලා නැද්ද බලන්න

---

## 📊 MongoDB Atlas Dashboard Features

### **Database Tab:**
- Collections view කරන්න
- Documents add/edit/delete කරන්න
- Indexes manage කරන්න

### **Metrics Tab:**
- Database performance monitor කරන්න
- Connection count බලන්න
- Storage usage track කරන්න

### **Backup Tab:**
- Automatic backups configure කරන්න
- Point-in-time recovery

### **Alerts Tab:**
- Email alerts setup කරන්න
- Performance issues සඳහා notifications

---

## 💡 Best Practices

### **Security:**
1. ✅ Strong passwords භාවිතා කරන්න
2. ✅ Production එකේ specific IP addresses විතරක් allow කරන්න
3. ✅ Database users වලට minimum required permissions විතරක් දෙන්න
4. ✅ Connection strings `.env` file එකේ විතරක් තියාගන්න (git ignore කරන්න)

### **Performance:**
1. ✅ Nearest region එක select කරන්න (Singapore/Mumbai)
2. ✅ Indexes properly configure කරන්න
3. ✅ Connection pooling භාවිතා කරන්න
4. ✅ Query performance monitor කරන්න

### **Monitoring:**
1. ✅ Metrics regularly check කරන්න
2. ✅ Alerts setup කරන්න
3. ✅ Backup strategy එකක් තියාගන්න
4. ✅ Logs review කරන්න

---

## 🎯 Quick Reference

### **Connection String Format:**
```
mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority
```

### **Example:**
```
mongodb+srv://lccadmin:LCC%402026Secure!@cluster0.abc123.mongodb.net/lcc_database?retryWrites=true&w=majority
```

### **Components:**
- `lccadmin` - Database username
- `LCC%402026Secure!` - URL-encoded password
- `cluster0.abc123.mongodb.net` - Cluster hostname
- `lcc_database` - Database name
- `?retryWrites=true&w=majority` - Connection options

---

## 📞 Additional Resources

- **MongoDB Atlas Documentation:** https://docs.atlas.mongodb.com/
- **Connection String Guide:** https://docs.mongodb.com/manual/reference/connection-string/
- **Node.js Driver Docs:** https://mongodb.github.io/node-mongodb-native/
- **Mongoose Documentation:** https://mongoosejs.com/docs/

---

## ✅ Checklist

Setup complete කරන්න කලින් මේවා verify කරන්න:

- [ ] MongoDB Atlas account created
- [ ] Free cluster created (M0 tier)
- [ ] Database user created with password
- [ ] Network access configured (IP whitelisted)
- [ ] Connection string copied
- [ ] Password URL-encoded (if special characters)
- [ ] Database name added to connection string
- [ ] `.env` file updated with connection string
- [ ] Backend server starts without errors
- [ ] MongoDB connection success message visible
- [ ] Health check endpoint working

---

**🎉 MongoDB Atlas Setup Complete!**

දැන් ඔයාගේ LCC website එක cloud database එකක් සමඟ fully functional!
