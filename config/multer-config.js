const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Create upload directories if they don't exist
const uploadDirs = [
  path.join(__dirname, '../uploads/images'),
  path.join(__dirname, '../uploads/videos')
];

uploadDirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Image upload storage
const imageStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads/images'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// Video upload storage
const videoStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads/videos'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// File filter
const fileFilter = (req, file, cb) => {
  if (file.fieldname === 'image') {
    const allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    console.log(`Image file MIME type: ${file.mimetype}`);
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid image format'), false);
    }
  } else if (file.fieldname === 'video') {
    // Support more video formats
    const allowedMimes = ['video/mp4', 'video/mpeg', 'video/quicktime', 'video/x-msvideo', 'video/webm', 'video/ogg'];
    console.log(`Video file MIME type: ${file.mimetype}`);
    if (allowedMimes.includes(file.mimetype)) {
      console.log('✓ Video MIME type accepted');
      cb(null, true);
    } else {
      console.log('✗ Video MIME type rejected:', file.mimetype);
      cb(new Error(`Invalid video format. Got: ${file.mimetype}. Allowed: ${allowedMimes.join(', ')}`), false);
    }
  } else {
    cb(null, true);
  }
};

// Create multer instances
const uploadImage = multer({
  storage: imageStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: fileFilter
});

const uploadVideo = multer({
  storage: videoStorage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
  fileFilter: fileFilter
});

module.exports = {
  uploadImage,
  uploadVideo
};
