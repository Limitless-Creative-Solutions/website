# MongoDB Setup Guide - සිංහලෙන්

## Option 1: MongoDB Atlas (Cloud - Free) ⭐ RECOMMENDED

MongoDB Atlas එක use කරන එක ලේසිම සහ වේගවත්ම විදිය.

### Step 1: MongoDB Atlas Account එකක් Create කරන්න

1. **Website එකට යන්න:**
   - https://www.mongodb.com/cloud/atlas/register

2. **Account එකක් Create කරන්න:**
   - Email address එක enter කරන්න
   - Password එකක් create කරන්න
   - "Create your Atlas account" click කරන්න

3. **Email Verify කරන්න:**
   - Email එකට verification link එකක් එනවා
   - Click කරලා verify කරන්න

### Step 2: Free Cluster එකක් Create කරන්න

1. **"Build a Database" Click කරන්න**

2. **Free Tier Select කරන්න:**
   - "Shared" (Free) option එක select කරන්න
   - "Create" click කරන්න

3. **Cloud Provider & Region Select කරන්න:**
   - Provider: AWS (හෝ Google Cloud)
   - Region: Singapore (හෝ Mumbai - ලංකාවට ළඟම)
   - "Create Cluster" click කරන්න

4. **Security Setup:**
   
   **Username & Password:**
   - Username: `lccadmin` (හෝ ඔබට කැමති නමක්)
   - Password: Strong password එකක් create කරන්න (Save කරගන්න!)
   - "Create User" click කරන්න

   **Network Access:**
   - "Add IP Address" click කරන්න
   - "Allow Access from Anywhere" select කරන්න (0.0.0.0/0)
   - "Confirm" click කරන්න

### Step 3: Connection String එක Copy කරන්න

1. **"Connect" Button Click කරන්න**

2. **"Connect your application" Select කරන්න**

3. **Connection String Copy කරන්න:**
   ```
   mongodb+srv://lccadmin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

4. **`<password>` Replace කරන්න:**
   - ඔබ create කළ password එක දාන්න
   - Example:
   ```
   mongodb+srv://lccadmin:MyPassword123@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 4: Backend .env File එක Update කරන්න

1. **`.env` File එක Open කරන්න:**
   - Path: `LCC Website New/backend/.env`

2. **MONGODB_URI Update කරන්න:**
   ```env
   # Old (Local):
   # MONGODB_URI=mongodb://localhost:27017/lcc_database

   # New (Atlas):
   MONGODB_URI=mongodb+srv://lccadmin:YourPassword123@cluster0.xxxxx.mongodb.net/lcc_database?retryWrites=true&w=majority
   ```

3. **Database Name Add කරන්න:**
   - Connection string එකේ අවසානයේ `/lcc_database` add කරන්න
   - Example:
   ```
   mongodb+srv://lccadmin:Pass123@cluster0.xxxxx.mongodb.net/lcc_database?retryWrites=true&w=majority
   ```

4. **Save කරන්න** (Ctrl+S)

### Step 5: Backend Restart කරන්න

```bash
# Backend terminal එක stop කරන්න (Ctrl+C)
# Backend restart කරන්න:
npm start
```

**Success Message පෙන්වයි:**
```
🚀 LCC Server running on port 5000
✅ MongoDB Connected
```

---

## Option 2: Local MongoDB (Advanced)

Local MongoDB install කරන්න ඕන නම් මේ steps follow කරන්න.

### Step 1: MongoDB Download කරන්න

1. **Website එකට යන්න:**
   - https://www.mongodb.com/try/download/community

2. **Windows Version Download කරන්න:**
   - Version: Latest (7.0.x)
   - Platform: Windows
   - Package: MSI
   - "Download" click කරන්න

### Step 2: MongoDB Install කරන්න

1. **Downloaded .msi File එක Run කරන්න**

2. **Setup Wizard:**
   - "Complete" installation select කරන්න
   - "Install MongoDB as a Service" check කරන්න
   - "Run service as Network Service user" select කරන්න
   - "Install MongoDB Compass" check කරන්න (GUI tool)
   - "Next" → "Install"

3. **Installation Complete වෙනකම් Wait කරන්න**

### Step 3: MongoDB Service Start කරන්න

**Method 1: Services (Recommended)**
1. Windows Search එකේ "Services" type කරන්න
2. "Services" app එක open කරන්න
3. "MongoDB Server" find කරන්න
4. Right-click → "Start"
5. Status "Running" වෙනවාද check කරන්න

**Method 2: Command Line**
```bash
# Administrator PowerShell එකක run කරන්න:
net start MongoDB
```

### Step 4: MongoDB Running ද Test කරන්න

```bash
# Command Prompt එකක run කරන්න:
mongosh

# හෝ
mongo
```

**Success නම් පෙන්වයි:**
```
MongoDB shell version v7.0.x
connecting to: mongodb://127.0.0.1:27017
```

### Step 5: Backend .env File Check කරන්න

```env
# Local MongoDB:
MONGODB_URI=mongodb://localhost:27017/lcc_database
```

### Step 6: Backend Start කරන්න

```bash
cd "LCC Website New/backend"
npm start
```

---

## Troubleshooting

### Problem 1: "MongoNetworkError: connect ECONNREFUSED"

**Local MongoDB නම්:**
- MongoDB service running ද check කරන්න
- Services app එකෙන් "MongoDB Server" start කරන්න

**Atlas නම්:**
- Connection string එක correct ද check කරන්න
- Password එක correct ද check කරන්න
- IP whitelist කරලා තියෙනවාද check කරන්න (0.0.0.0/0)

### Problem 2: "Authentication failed"

**Atlas නම්:**
- Username සහ password correct ද check කරන්න
- Password එකේ special characters තියෙනවා නම් URL encode කරන්න:
  - `@` → `%40`
  - `#` → `%23`
  - `$` → `%24`
  - `%` → `%25`

### Problem 3: "Server selection timed out"

**Atlas නම්:**
- Internet connection check කරන්න
- IP whitelist එකේ 0.0.0.0/0 add කරලා තියෙනවාද check කරන්න
- Firewall block කරනවාද check කරන්න

**Local නම්:**
- MongoDB service running ද check කරන්න
- Port 27017 available ද check කරන්න

---

## Quick Fix Commands

### Check MongoDB Service Status (Windows)
```powershell
# PowerShell:
Get-Service MongoDB

# Command Prompt:
sc query MongoDB
```

### Start MongoDB Service (Windows)
```powershell
# Administrator PowerShell:
net start MongoDB

# හෝ Services app එකෙන්:
# Services → MongoDB Server → Right-click → Start
```

### Test MongoDB Connection
```bash
# MongoDB Shell:
mongosh

# හෝ
mongo

# Connection test:
mongosh "mongodb://localhost:27017/lcc_database"
```

---

## Recommended: Use MongoDB Atlas

MongoDB Atlas use කරන එක recommend කරනවා because:

✅ **Free Forever** - 512MB storage free
✅ **No Installation** - Browser එකෙන් manage කරන්න පුළුවන්
✅ **Automatic Backups** - Data safe
✅ **Global Access** - කොහෙන් හරි access කරන්න පුළුවන්
✅ **Easy Setup** - 5 minutes වලින් ready
✅ **No Maintenance** - MongoDB team එක manage කරනවා

---

## Summary

### MongoDB Atlas (Recommended):
1. Account create කරන්න: https://www.mongodb.com/cloud/atlas/register
2. Free cluster create කරන්න
3. User create කරන්න (username + password)
4. IP whitelist කරන්න (0.0.0.0/0)
5. Connection string copy කරන්න
6. `.env` file එකේ update කරන්න
7. Backend restart කරන්න

### Local MongoDB:
1. Download: https://www.mongodb.com/try/download/community
2. Install කරන්න (Complete installation)
3. Service start කරන්න
4. Backend start කරන්න

---

## Need Help?

Backend terminal එකේ error message එක copy කරලා මට show කරන්න. මම help කරන්නම්! 🚀
