# Data Management System - Documentation

## Overview
Complete data backup, export, and recovery system for the Land Sale Website.

---

## 📊 Data Files
- `data/lands.json` - All property listings
- `data/inquiries.json` - All user inquiries
- `backups/` - Automatic timestamped backups

---

## 🌐 API Endpoints

### 1. **Get Data Statistics**
```
GET /api/data-stats
```
**Response:**
```json
{
  "success": true,
  "statistics": {
    "landsCount": 5,
    "inquiriesCount": 12,
    "totalDataPoints": 17,
    "lastBackups": [...]
  }
}
```

### 2. **Create Backup**
```
GET /api/backup
```
Creates timestamped backup in `backups/` folder.

**Response:**
```json
{
  "success": true,
  "message": "Data backed up successfully",
  "backupPath": "backups/backup-2026-04-12T15-30-45-000Z",
  "summary": {
    "landsCount": 5,
    "inquiriesCount": 12
  }
}
```

### 3. **Export All Data (View)**
```
GET /api/export
```
Returns all data as JSON.

**Response:**
```json
{
  "exportTime": "2026-04-12T15:35:22.123Z",
  "summary": {
    "totalLands": 5,
    "totalInquiries": 12
  },
  "data": {
    "lands": [...],
    "inquiries": [...]
  }
}
```

### 4. **Download Export File**
```
GET /api/export-download
```
Downloads all data as JSON file with filename:
```
land-website-export-2026-04-12.json
```

### 5. **Get Backups List**
```
GET /api/backups
```
Lists all available backups.

**Response:**
```json
{
  "success": true,
  "backups": [
    {
      "name": "backup-2026-04-12T15-30-45-000Z",
      "path": "backups/backup-2026-04-12T15-30-45-000Z",
      "metadata": {
        "backupTime": "2026-04-12T15:30:45.000Z",
        "files": ["lands.json", "inquiries.json"],
        "landsCount": 5,
        "inquiriesCount": 12
      }
    }
  ],
  "totalBackups": 1
}
```

### 6. **Restore from Backup**
```
POST /api/restore/{backupName}
```
Restores data from specified backup.

**Example:**
```
POST /api/restore/backup-2026-04-12T15-30-45-000Z
```

**Response:**
```json
{
  "success": true,
  "message": "Data restored from backup: backup-2026-04-12T15-30-45-000Z",
  "summary": {
    "landsCount": 5,
    "inquiriesCount": 12
  }
}
```

---

## 🖥️ Web Interface

### Data Management Dashboard
**URL:** `http://localhost:3000/data-management`

**Features:**
- 📊 View real-time statistics
- 💾 Create backups with one click
- 📥 View exported data
- ⬇️ Download data as JSON
- 📂 Browse all backup history
- 🔄 Restore from any previous backup
- ⚠️ Confirmation dialogs for critical operations

---

## 🛠️ Command Line Usage

### Using Node.js

```javascript
const dataBackup = require('./utils/dataBackup');

// Backup all data
dataBackup.backupAllData();

// Export all data
const exportData = dataBackup.exportAllData();

// Get counts
console.log(dataBackup.getLandsCount());
console.log(dataBackup.getInquiriesCount());

// Get backups list
const backups = dataBackup.getBackupsList();

// Restore from backup
dataBackup.restoreFromBackup('backup-2026-04-12T15-30-45-000Z');
```

---

## 📁 Backup Structure

Each backup contains:
```
backups/
└── backup-2026-04-12T15-30-45-000Z/
    ├── lands.json                  (properties data)
    ├── inquiries.json              (inquiries data)
    └── backup-metadata.json        (backup info)
```

**backup-metadata.json Example:**
```json
{
  "backupTime": "2026-04-12T15:30:45.000Z",
  "files": ["lands.json", "inquiries.json"],
  "landsCount": 5,
  "inquiriesCount": 12
}
```

---

## 🔐 Data Safety Best Practices

1. **Regular Backups** - Create backups after major changes
2. **Offsite Storage** - Download and store exports on external drive
3. **Version Control** - Keep multiple backups for history
4. **Testing** - Test restores on non-production first
5. **Monitoring** - Check data statistics regularly

---

## 🚀 Automated Backup Script (Optional)

Create `backup-schedule.js`:
```javascript
const cron = require('node-cron');
const dataBackup = require('./utils/dataBackup');

// Backup every day at 2 AM
cron.schedule('0 2 * * *', () => {
  console.log('Running scheduled backup...');
  dataBackup.backupAllData();
  console.log('Scheduled backup completed');
});
```

---

## ⚠️ Recovery Steps

### To Restore Data:
1. Go to `http://localhost:3000/data-management`
2. Scroll to "Recovery Points"
3. Find desired backup
4. Click "Restore"
5. Confirm the action
6. Data is instantly restored

---

## 📋 Data Export Formats

All exports include:
- **Export Time** - When the export was created
- **Summary** - Count of lands and inquiries
- **Lands Data** - Complete property information
- **Inquiries Data** - All user inquiries with details

---

## 🔍 Troubleshooting

### Backup Creation Failed
- Check `backups/` folder permissions
- Ensure disk space available
- Verify data files exist

### Restore Not Working
- Confirm backup folder name is correct
- Check data files in backup folder
- Verify write permissions on `data/` folder

### Export Empty
- Verify lands.json and inquiries.json have data
- Check API response for errors

---

## 💡 Tips & Tricks

1. **Scheduled Backups** - Use cron jobs for automatic daily backups
2. **Email Notifications** - Add email alerts for successful backups
3. **Cloud Storage** - Upload exports to cloud storage
4. **Database Migration** - Use exports to migrate to databases
5. **Data Analysis** - Export data for external analysis

---

## 📞 Support
For issues or questions, refer to the main README.md

