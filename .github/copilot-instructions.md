# Land Sale Website - Project Instructions

## Project Overview
Full-stack land sale website with:
- Admin panel for uploading land images/videos and details
- User-facing website to browse lands and send inquiries
- Email notification system for inquiries
- Responsive design with headers and footers

## Tech Stack
- **Backend**: Node.js + Express.js
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Database**: JSON files (simple storage)
- **Email**: Nodemailer with Gmail SMTP
- **File Upload**: Multer

## Project Structure
```
land-web/
├── public/               # Static files (CSS, JS, images)
├── uploads/             # Upload directory for land images/videos
├── views/               # HTML templates
├── data/                # JSON data storage
├── routes/              # Express routes
├── controllers/         # Business logic
├── middleware/          # Custom middleware
├── config/              # Configuration files
├── server.js            # Main server file
└── package.json         # Dependencies
```

## Key Features
1. Admin Panel: Upload land photos, videos, and details
2. User View: Browse all lands with images/videos
3. Inquiry Form: Submit inquiry for specific land
4. Email Notification: Admin receives inquiry emails
5. Responsive UI: Header and footer on all pages

## Setup Instructions
1. Install Node.js dependencies: `npm install`
2. Configure email in config/email.js (Gmail + app password)
3. Create data and uploads folders
4. Start server: `npm start`
5. Access admin panel: http://localhost:3000/admin
6. Access user site: http://localhost:3000

## Development Tasks
- [ ] Create project structure
- [ ] Setup Express server
- [ ] Create admin panel (upload, manage lands)
- [ ] Create user website (browse, inquiry)
- [ ] Implement email system
- [ ] Add responsive design
- [ ] Test all features
