# 🚀 EU-India Connect: Local Migration & Production Setup Guide

## **Part 1: What Changes When You Migrate to Your Laptop**

### **Current Setup (M2N12X7QD6 - Your Current Mac)**
```
Local Machine
├── Frontend (React/Vite) → localhost:5173
├── Backend (Node.js Auth API) → localhost:1337
├── Database (Neon PostgreSQL) → Cloud (blocked by VPN)
└── Strapi CMS (Render) → Cloud
```

### **After Migration to Your Laptop**
```
Your Laptop
├── Frontend (React/Vite) → localhost:5173 ✅
├── Backend (Node.js Auth API) → localhost:1337 ✅
├── Database (Neon PostgreSQL) → Cloud ✅ (works without VPN!)
└── Strapi CMS (Render) → Cloud ✅ (works without VPN!)
```

**Key Difference:** 
- ✅ **NO VPN ISSUES** - Direct internet connection means Neon will work immediately
- ✅ **Same code, no changes needed**
- ✅ All 3 services talk to each other seamlessly

---

## **Part 2: Strapi CMS Architecture & Credential Distribution**

### **WHERE DOES STRAPI RUN?**

**Currently:** Strapi runs on **Render** (cloud platform)
- URL: `https://eu-india-connect-backend.onrender.com`
- It's a **separate backend from your Node.js API**
- It manages: Articles, News, Profiles, Events

```
Architecture Overview:

User Browser (React Frontend)
    ↓
    ├→ Node.js API (localhost:1337) [Your Auth & Payments]
    │   ↓
    │   └→ Neon Database (PostgreSQL)
    │
    └→ Strapi CMS (Render cloud) [News & Content]
        ↓
        └→ Strapi PostgreSQL Database (Neon)
```

---

### **HOW DOES STRAPI WORK?**

**Strapi is a Headless CMS:**
- 📝 Content editors upload articles, news, events
- 🔗 Frontend fetches content via API
- 🔐 Requires authentication for privileged operations

**Current Strapi API Endpoint:**
```
https://eu-india-connect-backend.onrender.com/api/
```

---

## **Part 3: Distributing Credentials to Members & Honorary Council**

### **WHO NEEDS CREDENTIALS?**

| Role | Access Level | Use Case |
|------|-------------|----------|
| **Members** | Frontend only | ✅ Paid access to features |
| **Honorary Council** | Strapi Editor | ✍️ Upload news/articles |
| **Advisers** | Strapi Viewer | 👁️ Read-only access |

### **STEP 1: Member Access (Automatic)**

Members **automatically get credentials** when they:
1. Sign up on `http://localhost:5173` (or prod URL)
2. Pay ₹99 via Razorpay
3. Receive JWT token (stored in localStorage)
4. Can now access member-only features

**No manual credential distribution needed!** ✅

---

### **STEP 2: Honorary Council Access (Strapi Editor)**

**To give someone Strapi access:**

1. **Go to Strapi Admin Panel:**
   ```
   https://eu-india-connect-backend.onrender.com/admin
   ```

2. **Login with Admin Account:**
   - Email: (ask previous admin)
   - Password: (ask previous admin)

3. **Create User for Honorary Council Member:**
   - Settings → Users & Roles → Add New User
   - Set as "Editor" role
   - Send them login credentials via email

4. **They can now:**
   - 📝 Write & publish articles
   - 🎥 Upload images & videos
   - 📰 Create news bulletins
   - 🗓️ Manage events

**Admin Access is DIFFERENT from Member Access:**
- Members pay ₹99 → get frontend features
- Honorary Council → manual Strapi access (free)
- These are **completely separate systems**

---

### **STEP 3: Advisers (Strapi Viewer - Read Only)**

1. Same as Honorary Council BUT set role as **"Viewer"**
2. They can read content but NOT edit/publish
3. Good for advisers to see what's happening

---

## **Part 4: Credential Distribution Strategy**

### **For Members (Automated)**

```javascript
// When user pays ₹99:
1. Payment verified ✓
2. JWT token generated with:
   - userId
   - email
   - membership status
   - expiry date (365 days)
3. Token sent to frontend
4. User stored in Neon database
5. All member-only features unlocked
```

**Member credentials include:**
- ✅ Email & Password (from signup)
- ✅ JWT Token (auto-generated after payment)
- ✅ Member status visible in app

---

### **For Honorary Council (Manual)**

```
Step 1: You create Strapi account
Step 2: Send them Strapi login credentials via email/WhatsApp
Step 3: They login to https://eu-india-connect-backend.onrender.com/admin
Step 4: They manage content
```

**To give someone Strapi Admin access:**

1. **Via Strapi UI:**
   ```
   Admin Panel → Users & Roles → Create New User
   Email: member@example.com
   Password: (auto-generated or set by you)
   Role: Editor (can write/publish)
   ```

2. **Via Render Dashboard (if you have admin access):**
   ```
   Render.com → Services → eu-india-connect-backend
   Environment Variables → Add STRAPI_ADMIN_EMAIL etc.
   ```

---

## **Part 5: Local Migration Checklist**

### **On Your Laptop (macOS/Windows/Linux):**

#### **1️⃣ Clone Both Repos**
```bash
# If not already done
git clone https://github.com/ayushsr1/eu-india-connect.git
git clone https://github.com/ayushsr1/eu-india-connect-backend.git
```

#### **2️⃣ Install Dependencies**
```bash
# Frontend
cd eu-india-forum
npm install

# Backend
cd ../eu-india-forum-backend
npm install
```

#### **3️⃣ Setup Environment Files**

**Frontend (.env.local):**
```env
VITE_API_BASE_URL=http://localhost:1337
VITE_RAZORPAY_KEY_ID=<your-razorpay-test-key-id>
RAZORPAY_KEY_SECRET=<your-razorpay-test-key-secret>
```

**Backend (.env.local):**
```env
DATABASE_URL=postgresql://neondb_owner:[YOUR_PASSWORD]@ep-billowing-pine-az8cxfpz-pooler.c-3.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
JWT_SECRET=your-secret-key-here
RAZORPAY_KEY_ID=<your-razorpay-test-key-id>
RAZORPAY_KEY_SECRET=<your-razorpay-test-key-secret>
```

#### **4️⃣ Start Servers**
```bash
# Terminal 1: Frontend
cd eu-india-forum
npm run dev
# → http://localhost:5173

# Terminal 2: Backend
npm run auth:dev
# → http://localhost:1337
```

#### **5️⃣ Verify Everything Works**
- [ ] Frontend loads at localhost:5173
- [ ] Can sign up and login
- [ ] Database queries work (no VPN timeout)
- [ ] API calls succeed

---

## **Part 6: Strapi Content Management Workflow**

### **Who Manages What?**

| Content Type | Manager | Location |
|-------------|---------|----------|
| **News & Articles** | Honorary Council | Strapi Admin Panel |
| **User Memberships** | Automated | Your Node.js API |
| **Company Data** | Your API | Neon Database |
| **Funding Calls** | Scraped automatically | External API (EC Portal) |

### **Example: Honorary Council Member Workflow**

1. **Honorary Council Member:**
   ```
   Opens: https://eu-india-connect-backend.onrender.com/admin
   Logs in with credentials you gave them
   ↓
   Creates new article:
   - Title: "EU-India Investment Opportunities 2024"
   - Content: (rich text editor)
   - Images: (upload files)
   - Tags: investment, funding
   ↓
   Publishes article
   ```

2. **Members see it immediately:**
   ```
   Frontend fetches from Strapi API
   ↓
   Shows on news/articles page
   ↓
   Members can read/share
   ```

---

## **Part 7: Credential Management Best Practices**

### **Security Checklist**

```
✅ Member Access (JWT Tokens):
   - Auto-generated after payment
   - 1-day expiry (renews on login)
   - Stored securely in Neon DB
   - Never hardcoded in code

✅ Honorary Council Access:
   - Strapi separate login
   - Change password periodically
   - Don't share credentials in chat/email
   - Use secure password manager

✅ Admin Access:
   - Keep separate from member credentials
   - 2FA enabled on Strapi if possible
   - Rotate admin keys quarterly
```

### **How to Manage Credentials**

**For Member Credentials (Automatic):**
- ✅ No action needed from you
- ✅ Users get JWT after payment
- ✅ Expires & renews automatically

**For Honorary Council (Manual):**
- 🔐 Use password manager (1Password, LastPass)
- 📧 Send via secure email (not Slack/WhatsApp)
- 🔄 Reset if member leaves
- 📋 Keep spreadsheet of who has access

---

## **Part 8: What You'll Feel Different**

### **On Your Laptop:**

✅ **Faster Development:**
- No VPN timeout issues
- Database queries instant
- Payments test faster

✅ **Same Code:**
- No code changes needed
- .env.local just points to cloud services
- Production is identical

✅ **Better Testing:**
- Can test payment flow end-to-end
- Can invite friends to test locally
- Can verify member features work

---

## **Part 9: Production Deployment**

### **When Ready to Deploy:**

```
Your Laptop (Dev) → Vercel (Frontend) → Production
                 → Render (Backend) → Production
                 → Neon (Database) → Production
```

**No changes needed!** Just:
1. Push code to GitHub
2. Vercel auto-deploys frontend
3. Render auto-deploys backend
4. Database is already live

---

## **Part 10: Troubleshooting Migration**

### **If database connection fails:**
```bash
# Check .env.local has DATABASE_URL
grep DATABASE_URL .env.local

# Test connection
curl https://ep-billowing-pine-az8cxfpz-pooler.c-3.ap-southeast-1.aws.neon.tech

# If still fails: You might still be on VPN
# Solution: Disconnect VPN temporarily for setup
```

### **If Strapi isn't showing content:**
```
1. Check Strapi is running on Render
2. Verify STRAPI_URL in frontend .env.local
3. Check permissions on Strapi content (should be Public)
```

### **If payments don't work:**
```
1. Verify RAZORPAY_KEY_ID & RAZORPAY_KEY_SECRET in .env.local
2. Use test card: 4111111111111111 or the one provided
3. OTP: 111111
4. Check backend logs for Razorpay errors
```

---

## **Quick Reference: What Runs Where?**

```
┌─────────────────────────────────────────────────────┐
│                 Your Laptop                         │
├─────────────────────────────────────────────────────┤
│ Frontend (React)        → localhost:5173            │
│ Backend (Node.js)       → localhost:1337            │
│ (.env.local files here)                            │
└─────────────────────────────────────────────────────┘
              ↓ (internet)
┌─────────────────────────────────────────────────────┐
│                 Cloud Services                      │
├─────────────────────────────────────────────────────┤
│ Database (Neon)         → PostgreSQL                │
│ Strapi CMS (Render)     → Content Management       │
│ Razorpay                → Payment Gateway          │
└─────────────────────────────────────────────────────┘
```

---

## **Summary**

✅ **Frontend:** Runs locally, talks to backend at localhost:1337
✅ **Backend:** Runs locally, talks to Neon cloud database
✅ **Strapi:** Runs on Render cloud, managed separately
✅ **Members:** Get credentials automatically via payment
✅ **Honorary Council:** Get Strapi access manually from you

**Migration is painless - same code, works better without VPN!** 🚀
