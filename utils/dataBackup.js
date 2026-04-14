const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '../data');
const backupDir = path.join(__dirname, '../backups');

// Create backups directory if it doesn't exist
function ensureBackupDir() {
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
  }
}

// Backup all data files
function backupAllData() {
  ensureBackupDir();
  
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupFolderName = `backup-${timestamp}`;
  const backupPath = path.join(backupDir, backupFolderName);
  
  // Create backup folder
  fs.mkdirSync(backupPath, { recursive: true });
  
  // Backup each data file
  const dataFiles = ['lands.json', 'inquiries.json'];
  
  dataFiles.forEach(file => {
    const source = path.join(dataDir, file);
    const dest = path.join(backupPath, file);
    
    if (fs.existsSync(source)) {
      const data = fs.readFileSync(source, 'utf8');
      fs.writeFileSync(dest, data);
    }
  });
  
  // Create metadata file
  const metadata = {
    backupTime: new Date().toISOString(),
    files: dataFiles,
    landsCount: getLandsCount(),
    inquiriesCount: getInquiriesCount()
  };
  
  fs.writeFileSync(
    path.join(backupPath, 'backup-metadata.json'),
    JSON.stringify(metadata, null, 2)
  );
  
  return backupPath;
}

// Get all data as a single export
function exportAllData() {
  const landsFile = path.join(dataDir, 'lands.json');
  const inquiriesFile = path.join(dataDir, 'inquiries.json');
  
  let lands = [];
  let inquiries = [];
  
  if (fs.existsSync(landsFile)) {
    lands = JSON.parse(fs.readFileSync(landsFile, 'utf8'));
  }
  
  if (fs.existsSync(inquiriesFile)) {
    inquiries = JSON.parse(fs.readFileSync(inquiriesFile, 'utf8'));
  }
  
  return {
    exportTime: new Date().toISOString(),
    summary: {
      totalLands: lands.length,
      totalInquiries: inquiries.length
    },
    data: {
      lands,
      inquiries
    }
  };
}

// Save lands data
function saveLands(lands) {
  const landsFile = path.join(dataDir, 'lands.json');
  fs.writeFileSync(landsFile, JSON.stringify(lands, null, 2));
  console.log('Lands data saved successfully');
}

// Save inquiries data
function saveInquiries(inquiries) {
  const inquiriesFile = path.join(dataDir, 'inquiries.json');
  fs.writeFileSync(inquiriesFile, JSON.stringify(inquiries, null, 2));
  console.log('Inquiries data saved successfully');
}

// Get lands count
function getLandsCount() {
  const landsFile = path.join(dataDir, 'lands.json');
  if (fs.existsSync(landsFile)) {
    const lands = JSON.parse(fs.readFileSync(landsFile, 'utf8'));
    return lands.length;
  }
  return 0;
}

// Get inquiries count
function getInquiriesCount() {
  const inquiriesFile = path.join(dataDir, 'inquiries.json');
  if (fs.existsSync(inquiriesFile)) {
    const inquiries = JSON.parse(fs.readFileSync(inquiriesFile, 'utf8'));
    return inquiries.length;
  }
  return 0;
}

// Get list of all backups
function getBackupsList() {
  ensureBackupDir();
  
  if (!fs.existsSync(backupDir)) {
    return [];
  }
  
  const backups = fs.readdirSync(backupDir)
    .filter(file => fs.statSync(path.join(backupDir, file)).isDirectory())
    .map(folder => {
      const metadataPath = path.join(backupDir, folder, 'backup-metadata.json');
      let metadata = null;
      
      if (fs.existsSync(metadataPath)) {
        metadata = JSON.parse(fs.readFileSync(metadataPath, 'utf8'));
      }
      
      return {
        name: folder,
        path: path.join(backupDir, folder),
        metadata
      };
    })
    .sort((a, b) => new Date(b.metadata.backupTime) - new Date(a.metadata.backupTime));
  
  return backups;
}

// Restore from backup
function restoreFromBackup(backupName) {
  const backupPath = path.join(backupDir, backupName);
  
  if (!fs.existsSync(backupPath)) {
    throw new Error(`Backup '${backupName}' not found`);
  }
  
  const dataFiles = ['lands.json', 'inquiries.json'];
  
  dataFiles.forEach(file => {
    const source = path.join(backupPath, file);
    const dest = path.join(dataDir, file);
    
    if (fs.existsSync(source)) {
      const data = fs.readFileSync(source, 'utf8');
      fs.writeFileSync(dest, data);
    }
  });
  
  console.log(`Data restored from backup: ${backupName}`);
  return true;
}

module.exports = {
  backupAllData,
  exportAllData,
  saveLands,
  saveInquiries,
  getLandsCount,
  getInquiriesCount,
  getBackupsList,
  restoreFromBackup
};
