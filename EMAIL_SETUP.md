# 📧 Email Setup Guide - Inquiry Notifications

## Problem
Inquiries are not being sent to your admin email.

## Solution
Configure Gmail SMTP with App Password authentication.

---

## Step 1️⃣: Generate Gmail App Password

### For Gmail Accounts with 2-Factor Authentication (Recommended)

1. **Go to Google Account Settings**
   - Visit: https://myaccount.google.com
   - Sign in with your Gmail account

2. **Enable 2-Step Verification (if not already enabled)**
   - Click "Security" in the left menu
   - Find "2-Step Verification" section
   - Click "Get Started" and follow the steps
   - Verify with your phone

3. **Generate App Password**
   - Go to: https://myaccount.google.com/apppasswords
   - Make sure "2-Step Verification" is enabled
   - Select **App:** Mail
   - Select **Device:** Windows Computer (or your device)
   - Click "Generate"
   - Google will show: **16-character password**
   - **COPY THIS PASSWORD** (you'll use it next)

4. **Important**: Gmail will show password like:
   ```
   xyzw qrst uvab cdef
   ```
   **Copy without spaces**: `xyzwqrstuvavcdef`

---

## Step 2️⃣: Update .env File

Open `.env` file in your project and update:

```env
# Your Gmail address
EMAIL_USER=gurdeepkumar7310@gmail.com

# 16-character app password (without spaces)
EMAIL_PASSWORD=xyzwqrstuvabcdef

# Where inquiries will be sent (can be same as EMAIL_USER or different)
ADMIN_EMAIL=gurdeepkumar7310@gmail.com

# Server settings
PORT=3000
NODE_ENV=development
```

### Example with Real Values:
```env
EMAIL_USER=gurdeepkumar7310@gmail.com
EMAIL_PASSWORD=xyzwqrstuvabcdef
ADMIN_EMAIL=gurdeepkumar7310@gmail.com
PORT=3000
NODE_ENV=development
```

---

## Step 3️⃣: Restart Server

```bash
# Stop current server (Ctrl + C)

# Install dotenv (only first time)
npm install dotenv

# Start server again
npm start
```

---

## Step 4️⃣: Verify Email Setup

When server starts, you should see:

```
📧 Email Configuration:
   Service: gmail
   User: ✓ Configured
   Password: ✓ Configured
✅ Email service is ready. Inquiries will be sent to admin.
```

### If You See Error:
```
❌ Email configuration error
⚠️ Inquiries will NOT be sent via email
```

**This means:** .env values are not correct. Check:
- EMAIL_USER is correct Gmail address
- EMAIL_PASSWORD is 16-character app password (not regular password)
- No extra spaces or quotes

---

## Step 5️⃣: Test Email Sending

1. **Open website:** http://localhost:3000
2. **Submit an inquiry** (click "Send Query" button)
3. **Check terminal** for:
   - ✅ `📨 Sending email to: yourname@gmail.com`
   - ✅ `✅ Email sent successfully`
   - OR ❌ Error message

4. **Check Gmail inbox** for inquiry email

---

## 🔍 Troubleshooting

### ❌ "Invalid login credentials"
- App password is incorrect
- Using regular Gmail password instead of App Password
- **Solution:** Get new App Password from: https://myaccount.google.com/apppasswords

### ❌ "2-Step Verification not enabled"
- Gmail account doesn't have 2FA enabled
- **Solution:** Enable 2-Step Verification first: https://myaccount.google.com/security

### ❌ ".env not found" or credentials not loaded
- .env file doesn't exist in project root
- Misspelled variable names
- **Solution:** Ensure .env file is in: `d:\Gurdeep\land web\.env`

### ❌ "Port 3000 already in use"
- Another process using port 3000
- **Solution:**
  ```bash
  # Kill all node processes
  Get-Process node | Stop-Process -Force
  
  # Start server again
  npm start
  ```

### ✅ Inquiry saved but email not sent
- Email config is wrong
- Gmail account has restrictions
- **Solution:** Check terminal for error messages

---

## 📋 Important Notes

1. **App Password:**
   - Only works with 2-Step Verification enabled
   - Valid for ONLY the Gmail account
   - 16 characters long (with or without spaces)

2. **Security:**
   - Keep .env file SECRET (never commit to GitHub)
   - Add `.env` to `.gitignore`
   - Never share app password

3. **Account Restrictions:**
   - Some corporate Gmail accounts may not allow app passwords
   - If error occurs, try Gmail account instead of corporate account

4. **.env in .gitignore:**
   Add this to `.gitignore`:
   ```
   .env
   node_modules/
   ```

---

## ✅ Files Modified

1. **package.json** - Added dotenv dependency
2. **server.js** - Load .env file on startup
3. **.env** - Email configuration (CREATED)
4. **config/email.js** - Better logging and verification

---

## 🎯 Next Steps After Email Setup

1. ✅ Inquiries send to email
2. Create email templates for better formatting
3. Add inquiry confirmation email to users
4. Set up email notifications for specific lands
5. Archive/backup inquiry emails

---

## 📞 Quick Reference

| Item | Value |
|------|-------|
| Gmail Login | https://myaccount.google.com |
| App Password | https://myaccount.google.com/apppasswords |
| Security Settings | https://myaccount.google.com/security |
| View Inquiries | http://localhost:3000/admin |

---

## ✨ Once Configured

- All inquiries auto-send to ADMIN_EMAIL
- User gets success message on website
- Admin receives email with inquiry details
- Inquiry data saved to: `data/inquiries.json`
- Admin can manage inquiries in admin panel

**Everything will work automatically!** 🚀
