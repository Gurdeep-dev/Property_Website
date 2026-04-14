# Land Sale Website

A full-stack web application for buying and selling land properties. Admin users can upload land images, videos, and details. Users can browse properties and send inquiries which are automatically sent to the admin's email.

## Features

- ✅ **Admin Panel**: Upload land photos, videos, and detailed property information
- ✅ **User Website**: Browse all available land properties
- ✅ **Inquiry System**: Users can submit inquiries about specific properties
- ✅ **Email Notifications**: Automatic email sent to admin for each inquiry
- ✅ **Responsive Design**: Mobile-friendly interface with header and footer
- ✅ **Property Management**: Edit, delete, and manage land listings
- ✅ **File Upload**: Support for images and videos

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Backend | Node.js + Express.js |
| Frontend | HTML5, CSS3, JavaScript (Vanilla) |
| Database | JSON files |
| Email | Nodemailer + Gmail SMTP |
| File Upload | Multer |
| Server Port | 3000 |

## Project Structure

```
land-web/
├── public/                  # Static files
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── main.js         # User-facing website JS
│   │   └── admin.js        # Admin panel JS
│   └── images/             # Public images
├── uploads/                # Uploaded files
│   ├── images/             # Land images
│   └── videos/             # Land videos
├── views/                  # HTML templates
│   ├── index.html          # Main user page
│   ├── admin.html          # Admin panel
│   └── land-details.html   # Land detail page
├── routes/                 # API routes
│   ├── lands.js
│   ├── admin.js
│   └── inquiry.js
├── controllers/            # Business logic
│   ├── landController.js
│   └── inquiryController.js
├── config/                 # Configuration
│   ├── email.js           # Email setup
│   └── multer-config.js   # File upload config
├── data/                   # JSON data storage
│   ├── lands.json
│   └── inquiries.json
├── server.js              # Main server file
├── package.json           # Dependencies
└── README.md              # This file
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm
- Gmail account with app-specific password

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Configure Email

1. Create a `.env` file by copying `.env.example`:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and add your Gmail credentials:
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-specific-password
   ADMIN_EMAIL=admin@landsale.com
   PORT=3000
   ```

**How to get Gmail App Password:**
1. Enable 2-factor authentication on your Google account
2. Go to https://myaccount.google.com/apppasswords
3. Select "Mail" and "Windows Computer"
4. Copy the generated app password

### Step 3: Start the Server

**Development mode with auto-reload:**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:3000`

## Usage

### For Users

1. Open http://localhost:3000 in your browser
2. Browse available land properties
3. Click "Send Inquiry" button on any property
4. Fill in your details and submit
5. Admin will receive an email notification and can contact you

### For Admins

1. Go to http://localhost:3000/admin
2. **Add Land**:
   - Fill in land details (title, location, area, price)
   - Upload a property image and optional video
   - Click "Add Land"
3. **Manage Lands**:
   - View all uploaded properties
   - Edit or delete properties
4. **View Inquiries**:
   - See all inquiries received
   - Update inquiry status (New, Contacted, Resolved)
   - Contact users via email or phone

## API Endpoints

### Lands API
- `GET /api/lands` - Get all lands
- `GET /api/lands/:id` - Get single land details

### Admin API
- `POST /api/admin/upload-land` - Add new land (with image/video upload)
- `GET /api/admin/all` - Get all lands (admin view)
- `GET /api/admin/detail/:id` - Get land details
- `PUT /api/admin/:id` - Update land
- `DELETE /api/admin/:id` - Delete land

### Inquiry API
- `POST /api/inquiry/create` - Submit inquiry
- `GET /api/inquiry/all` - Get all inquiries
- `GET /api/inquiry/land/:landId` - Get inquiries for specific land
- `PUT /api/inquiry/:id/status` - Update inquiry status

## File Specifications

### Image Upload
- **Max Size**: 5 MB
- **Formats**: JPEG, PNG, GIF, WebP
- **Storage**: `uploads/images/`

### Video Upload
- **Max Size**: 50 MB
- **Formats**: MP4, MPEG, MOV
- **Storage**: `uploads/videos/`

## Data Storage

All data is stored as JSON files in the `data/` directory:
- `lands.json` - All property listings
- `inquiries.json` - All user inquiries

## Customization

### Style Customization
Edit `public/css/style.css` to customize colors, fonts, and layouts.

**Color variables** (in CSS):
```css
--primary-color: #2c5f2d;      /* Green */
--secondary-color: #97bc62;    /* Light green */
--text-color: #333;
--light-bg: #f5f5f5;
--white: #fff;
```

### Email Templates
Edit the email template in `controllers/inquiryController.js` to customize inquiry emails.

## Troubleshooting

### Port Already in Use
```bash
# Change port in .env file or use:
PORT=3001 npm start
```

### Email Not Sending
1. Check `.env` file has correct email and app password
2. Ensure 2FA is enabled on your Google account
3. Use app-specific password, not regular password
4. Check Gmail allows "Less secure apps"

### File Upload Issues
- Check upload directory permissions
- Verify file size limits in `config/multer-config.js`
- Ensure `uploads/` directory exists

### No Data After Restart
- JSON files in `data/` should persist data
- Check file permissions
- Ensure `data/` directory exists

## Security Notes

- This is a basic implementation suitable for small-scale projects
- For production, consider:
  - Using a proper database (MongoDB, PostgreSQL)
  - Adding authentication/authorization
  - Implementing HTTPS
  - Adding CSRF protection
  - Validating and sanitizing all inputs
  - Rate limiting on API endpoints

## Future Enhancements

- [ ] User authentication system
- [ ] Property search and filtering
- [ ] Advanced property details (floor plans, 360 views)
- [ ] Payment integration
- [ ] Property favorites/wishlist
- [ ] Admin authentication
- [ ] SMS notifications for inquiries
- [ ] Property comparison feature
- [ ] Image gallery with lightbox
- [ ] Maps integration

## License

MIT License - Feel free to use this project for your land sale business.

## Support

For issues or questions, please create an issue in the repository or contact support@landsale.com

## Credits

Built with ❤️ for land sale businesses.

---

**Version**: 1.0.0  
**Last Updated**: April 2026
