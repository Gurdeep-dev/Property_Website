# Mobile Optimization & Admin Authentication Guide

## 🚀 Recent Updates

This guide explains the new mobile responsive design and admin panel authentication features that have been implemented.

---

## 📱 Mobile Responsive Design Features

### Enhanced Mobile Breakpoints
The website now supports multiple device sizes with optimized layouts:

- **Desktop (1024px+)**: Full layout with all features
- **Tablet (768px - 1023px)**: Optimized grid layouts and touch-friendly elements
- **Mobile (480px - 767px)**: Single column layout with expanded touch targets
- **Small Mobile (Below 360px)**: Extra compact layout for small screens

### Key Mobile Improvements

#### 1. **Responsive Navigation**
- Hamburger menu for small screens
- Mobile-friendly navigation that collapses at 768px
- Touch-friendly navigation with minimum 44px button heights
- Smooth menu toggle animations

#### 2. **Responsive Images & Videos**
- Images scale appropriately for device size
- Videos remain responsive in modal popups
- Proper aspect ratio maintenance
- Optimized loading for mobile networks

#### 3. **Touch-Friendly Forms**
- Minimum 44px height for all interactive elements
- Proper spacing between form fields
- Optimized keyboard input for mobile devices
- Auto-focus management on mobile

#### 4. **Responsive Grids**
```
Desktop: 4 columns → Tablet: 2 columns → Mobile: 1 column
```

### Mobile Testing Checklist
- [ ] Test on iPhone (small, regular, large)
- [ ] Test on Android devices
- [ ] Test landscape orientation
- [ ] Test touch interactions
- [ ] Verify form inputs are accessible
- [ ] Check button/link click areas

---

## 🔐 Admin Panel Authentication

### Overview
The admin panel now requires authentication with either a **PIN or Password**. This prevents unauthorized access to sensitive admin functions.

### Authentication Methods

#### 1. **PIN Authentication** (Recommended for Quick Access)
- **Default PIN**: `123456`
- 6-digit numeric PIN
- Auto-submit when all digits are entered
- Supports clipboard paste for multi-digit input
- Visual feedback for entered digits

#### 2. **Password Authentication** (More Secure)
- **Default Password**: `admin@2026`
- Show/hide password toggle
- Can be switched mid-login

### How to Access Admin Panel

#### Step 1: Navigate to Login
```
http://localhost:3000/admin-login
```

#### Step 2: Enter Credentials

**Using PIN:**
1. Tap/click on each digit box
2. Enter numbers (0-9)
3. PIN auto-submits when complete
4. Or use keyboard and paste 6 digits

**Using Password:**
1. Click "Switch to Password"
2. Enter your password
3. Toggle eye icon to show/hide password
4. Click Verify button

#### Step 3: Access Admin Panel
After successful authentication, you'll be redirected to:
```
http://localhost:3000/admin
```

### Session Management

- **Token Storage**: JWT token stored in browser's localStorage
- **Token Expiration**: 24 hours per authentication
- **Logout Button**: Available in the header navigation
- **Auto-Logout**: Session expires after browser close (configurable)

### Security Features

1. **JWT Token Authentication**
   - Tokens include expiration time
   - Validated on every API request
   - Tokens cleared on logout

2. **Authorization Middleware**
   - All admin routes require valid token
   - Invalid/expired tokens return 401 Unauthorized
   - Auto-redirect to login on authentication failure

3. **CORS Protection**
   - Cross-origin requests controlled
   - API endpoints protected

---

## ⚙️ Configuration

### Default Credentials
```
PIN: 123456
Password: admin@2026
```

### Changing Admin Credentials

#### Option 1: Environment Variables (.env)
```bash
# File: .env
ADMIN_PIN=654321
ADMIN_PASSWORD=new-password-2026
JWT_SECRET=your-secret-key-here
```

#### Option 2: Update Middleware (auth.js)
Edit `middleware/auth.js`:
```javascript
const ADMIN_PIN = process.env.ADMIN_PIN || 'your-new-pin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'your-new-password';
```

### Restart Server After Changes
```bash
npm start
```

---

## 📂 File Structure Updates

### New Files Created
```
middleware/
  └── auth.js              # Authentication middleware & utilities
  
routes/
  └── auth.js              # Authentication API routes
  
views/
  └── admin-login.html     # Admin login page with PIN/Password UI
```

### Modified Files
```
server.js                  # Added auth routes & middleware
public/css/style.css       # Added mobile responsive & auth styles
public/js/admin.js         # Added auth token handling
public/js/main.js          # Added hamburger menu functionality
views/index.html           # Added hamburger menu
views/admin.html           # Added logout button & mobile menu
```

---

## 🔌 API Endpoints

### Authentication Endpoints

#### POST `/api/admin/auth`
Authenticate and get JWT token.

**Request:**
```json
{
  "pin": "123456"
}
```
Or:
```json
{
  "password": "admin@2026"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Authentication successful",
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Response (Failure):**
```json
{
  "success": false,
  "message": "Invalid PIN. Please try again."
}
```

#### GET `/api/admin/verify`
Verify if token is valid.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "authenticated": true,
  "message": "Token is valid"
}
```

---

## 🛡️ Protected Admin Routes

All routes under `/api/admin` (except `/api/admin/auth`) require authentication:

- `POST /api/admin/upload-land` - Add new land
- `GET /api/admin/all` - Get all lands
- `GET /api/admin/detail/:id` - Get land details
- `PUT /api/admin/:id` - Update land
- `DELETE /api/admin/:id` - Delete land
- `GET /api/admin/lands` - List lands

**All requests must include:**
```
Authorization: Bearer <jwt_token>
```

---

## 🧪 Testing Authentication

### Manual Testing

1. **Test PIN Authentication:**
   ```
   PIN: 123456
   → Should redirect to admin panel
   ```

2. **Test Invalid PIN:**
   ```
   PIN: 000000
   → Should show error message
   → Should not redirect
   ```

3. **Test Token Expiration:**
   - Delete token from browser localStorage
   - Try accessing `/admin`
   - Should redirect to login

4. **Test Logout:**
   - Click logout button
   - Should clear token and redirect to login

### Automated Testing (Optional)

Use curl or Postman:

```bash
# Get token
curl -X POST http://localhost:3000/api/admin/auth \
  -H "Content-Type: application/json" \
  -d '{"pin":"123456"}'

# Use token to access protected route
curl -H "Authorization: Bearer <your_token>" \
  http://localhost:3000/api/admin/all
```

---

## 🚀 Deployment Checklist

- [ ] Change default PIN in .env
- [ ] Change default password in .env
- [ ] Change JWT_SECRET in .env
- [ ] Test authentication on production
- [ ] Verify all admin routes are protected
- [ ] Set NODE_ENV=production
- [ ] Enable HTTPS/SSL
- [ ] Review CORS settings
- [ ] Set up regular backups

---

## 🐛 Troubleshooting

### Issue: "Authentication token provided. Please log in"
**Solution**: Clear browser cache/localStorage and log back in
```javascript
localStorage.clear();
// Then navigate to admin-login
```

### Issue: Token expires too quickly
**Solution**: Edit JWT expiration in `middleware/auth.js`
```javascript
{ expiresIn: '48h' }  // Change from '24h'
```

### Issue: Admin page shows blank
**Solution**: Open browser console and check for errors
```javascript
// Check if token exists
console.log(localStorage.getItem('adminToken'));
```

### Issue: Mobile menu doesn't close
**Solution**: Ensure JavaScript is enabled and check console for errors
```bash
# Restart server
npm start
```

---

## 📊 Mobile Performance Tips

1. **Optimize Images**
   - Use WebP format for modern browsers
   - Provide fallbacks for older browsers
   - Compress images to under 500KB

2. **Minimize CSS/JS**
   - Minify CSS and JavaScript files
   - Use gzip compression
   - Remove unused CSS

3. **Lazy Loading**
   - Implement lazy loading for images
   - Load fonts asynchronously
   - Defer non-critical JavaScript

4. **Caching**
   - Enable browser caching
   - Use CDN for static assets
   - Cache API responses

---

## 📱 Responsive Design Classes

You can use these CSS classes for custom responsive adjustments:

```css
/* Mobile (max-width: 480px) */
@media (max-width: 480px) { }

/* Tablet (max-width: 768px) */
@media (max-width: 768px) { }

/* Small Mobile (max-width: 360px) */
@media (max-width: 360px) { }
```

---

## 🔗 Quick Links

- **Admin Login**: `/admin-login`
- **Admin Panel**: `/admin`
- **API Documentation**: See embedded comments in `middleware/auth.js`
- **Configuration**: `.env` file

---

## 📞 Support

For issues or questions:
1. Check browser console for errors
2. Review server logs for backend errors
3. Test on different devices/browsers
4. Clear cache and try again

---

**Last Updated**: 2026
**Version**: 2.0 (with Mobile & Authentication)
