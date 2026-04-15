// Load environment variables from .env file
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

// Import routes
const landRoutes = require('./routes/lands');
const adminRoutes = require('./routes/admin');
const inquiryRoutes = require('./routes/inquiry');
const authRoutes = require('./routes/auth');

// Import middleware
const { adminAuthMiddleware } = require('./middleware/auth');

// Import data backup utility
const dataBackup = require('./utils/dataBackup');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Initialize data directory if not exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize lands.json if not exists
const landsFile = path.join(dataDir, 'lands.json');
if (!fs.existsSync(landsFile)) {
  fs.writeFileSync(landsFile, JSON.stringify([], null, 2));
}

// Routes
app.use('/api/lands', landRoutes);
app.use('/api/admin', authRoutes); // Auth routes (without middleware)
app.use('/api/admin', adminAuthMiddleware, adminRoutes); // Protected admin routes
// Inquiry routes - all are protected by admin auth for viewing, update
// Public users can only POST /api/inquiry/create (handled by public endpoint)
app.use('/api/inquiry', inquiryRoutes);

// View routes - Public
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/admin-login', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'admin-login.html'));
});

app.get('/admin', (req, res) => {
  // Check if token is provided in query or headers
  const token = req.query.token || req.headers.authorization?.split(' ')[1];
  
  // If token provided, verify it
  if (token) {
    const { verifyToken } = require('./middleware/auth');
    if (verifyToken(token)) {
      return res.sendFile(path.join(__dirname, 'views', 'admin.html'));
    }
  }
  
  // If no valid token, redirect to login
  res.redirect('/admin-login');
});

app.get('/terms', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'terms.html'));
});

app.get('/privacy', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'privacy.html'));
});

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'about.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

app.get('/data-management', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'data-management.html'));
});

app.get('/land/:id', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'land-details.html'));
});

// ================== DATA MANAGEMENT ROUTES ==================
// Backup all data
app.get('/api/backup', (req, res) => {
  try {
    const backupPath = dataBackup.backupAllData();
    res.json({
      success: true,
      message: 'Data backed up successfully',
      backupPath: backupPath.replace(/\\/g, '/'),
      summary: {
        landsCount: dataBackup.getLandsCount(),
        inquiriesCount: dataBackup.getInquiriesCount()
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Export all data as JSON
app.get('/api/export', (req, res) => {
  try {
    const exportData = dataBackup.exportAllData();
    res.json(exportData);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Download all data as JSON file
app.get('/api/export-download', (req, res) => {
  try {
    const exportData = dataBackup.exportAllData();
    const filename = `land-website-export-${new Date().toISOString().slice(0, 10)}.json`;
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('Content-Type', 'application/json');
    res.send(JSON.stringify(exportData, null, 2));
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get list of all backups
app.get('/api/backups', (req, res) => {
  try {
    const backups = dataBackup.getBackupsList();
    res.json({
      success: true,
      backups: backups,
      totalBackups: backups.length
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Restore from backup
app.post('/api/restore/:backupName', (req, res) => {
  try {
    const backupName = req.params.backupName;
    dataBackup.restoreFromBackup(backupName);
    res.json({
      success: true,
      message: `Data restored from backup: ${backupName}`,
      summary: {
        landsCount: dataBackup.getLandsCount(),
        inquiriesCount: dataBackup.getInquiriesCount()
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get data statistics
app.get('/api/data-stats', (req, res) => {
  try {
    const landsCount = dataBackup.getLandsCount();
    const inquiriesCount = dataBackup.getInquiriesCount();
    
    res.json({
      success: true,
      statistics: {
        landsCount,
        inquiriesCount,
        totalDataPoints: landsCount + inquiriesCount,
        lastBackups: dataBackup.getBackupsList().slice(0, 5)
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Initialize inquiries.json if not exists
const inquiriesFile = path.join(dataDir, 'inquiries.json');
if (!fs.existsSync(inquiriesFile)) {
  fs.writeFileSync(inquiriesFile, JSON.stringify([], null, 2));
}
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
