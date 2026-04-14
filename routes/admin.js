const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');
const { uploadImage, uploadVideo } = require('../config/multer-config');
const multer = require('multer');

// Create a combined upload middleware that handles both image and video

const upload = multer({
    storage: multer.diskStorage({
    destination: (req, file, cb) => {
      const uploadDir = file.fieldname === 'image' 
        ? path.join(__dirname, '../uploads/images')
        : path.join(__dirname, '../uploads/videos');
      
      // 🎬 VIDEO BREAKPOINT 1: Destination
      if (file.fieldname === 'video') {
        console.log('🎬 VIDEO BREAKPOINT 1 - Destination');
        console.log('   Field Name:', file.fieldname);
        console.log('   Original Name:', file.originalname);
        console.log('   MIME Type:', file.mimetype);
        console.log('   File Size:', file.size);
        console.log('   Upload Dir:', uploadDir);
      }
      
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }
      cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      const filename = file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname);
      
      // 🎬 VIDEO BREAKPOINT 2: Filename Generation
      if (file.fieldname === 'video') {
        console.log('🎬 VIDEO BREAKPOINT 2 - Filename Generation');
        console.log('   Generated Filename:', filename);
        console.log('   Time:', new Date().toLocaleTimeString());
      }
      
      cb(null, filename);
    }
  }),
  limits: {
    fileSize: 200 * 1024 * 1024 // 200MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.fieldname === 'image') {
      const allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
      if (allowedMimes.includes(file.mimetype)) {
        cb(null, true);
      } else {
        cb(new Error('Invalid image format. Allowed formats: JPEG, PNG, GIF, WebP'), false);
      }
    } else if (file.fieldname === 'video') {
      // 🎬 VIDEO BREAKPOINT 0: File Filter
      console.log('🎬 VIDEO BREAKPOINT 0 - File Filter');
      console.log('   Video MIME type:', file.mimetype);
      const allowedMimes = ['video/mp4', 'video/mpeg', 'video/quicktime', 'video/x-msvideo'];
      if (allowedMimes.includes(file.mimetype)) {
        console.log('   ✅ Video MIME type ACCEPTED');
        cb(null, true);
      } else {
        console.log('   ❌ Video MIME type REJECTED');
        cb(new Error('Invalid video format. Allowed formats: MP4, MPEG, MOV, AVI'), false);
      }
    } else {
      cb(null, true);
    }
  }
});

const landController = require('../controllers/landController');

// Get all lands (for admin panel manage lands)
router.get('/all', (req, res) => {
  try {
    const lands = landController.getAllLands();
    res.json(lands);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get single land details
router.get('/detail/:id', (req, res) => {
  try {
    const land = landController.getLandById(req.params.id);
    if (land) {
      res.json(land);
    } else {
      res.status(404).json({ success: false, error: 'Land not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get all lands
router.get('/lands', (req, res) => {
  try {
    const lands = landController.getAllLands();
    res.json({ success: true, lands });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create new land with image and video upload
router.post('/land', upload.fields([
  { name: 'image', maxCount: 1 },
  { name: 'video', maxCount: 1 }
]), (req, res) => {
  try {
    // Parse features - handle both JSON string and comma-separated string
    let features = [];
    if (req.body.features) {
      if (typeof req.body.features === 'string') {
        try {
          // Try to parse as JSON first
          features = JSON.parse(req.body.features);
        } catch (e) {
          // If JSON parse fails, split by comma
          features = req.body.features
            .split(',')
            .map(f => f.trim())
            .filter(f => f.length > 0);
        }
      } else if (Array.isArray(req.body.features)) {
        features = req.body.features;
      }
    }

    const landData = {
      title: req.body.title?.trim(),
      description: req.body.description?.trim(),
      location: req.body.location?.trim(),
      area: parseInt(req.body.area) || 0,
      price: parseInt(req.body.price) || 0,
      features: features,
      image: req.files?.image ? req.files.image[0].filename : null,
      video: req.files?.video ? req.files.video[0].filename : null
    };

    // Validate required fields
    if (!landData.title || !landData.location || !landData.area || !landData.price) {
      return res.status(400).json({ 
        success: false, 
        error: 'Missing required fields: title, location, area, and price are required' 
      });
    }

    if (!landData.image) {
      return res.status(400).json({ 
        success: false, 
        error: 'Image is required' 
      });
    }

    const newLand = landController.createLand(landData);
    res.json({ success: true, land: newLand });
  } catch (error) {
    console.error('Create land error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Upload land (alias for create)
router.post('/upload-land', upload.fields([
   { name: 'image', maxCount: 1 },
  { name: 'video', maxCount: 1 }
]), (req, res) => {
  try {
    // 🎬 VIDEO BREAKPOINT 3: Request Handler Entry
    console.log('\n🎬 VIDEO BREAKPOINT 3 - Request Handler Entry');
    console.log('   Timestamp:', new Date().toLocaleTimeString());
    console.log('   Files received:', JSON.stringify(req.files, null, 2));
    
    // 🎬 VIDEO BREAKPOINT 4: Image Check
    if (req.files?.image) {
      console.log('🎬 VIDEO BREAKPOINT 4a - Image Received');
      console.log('   Image Filename:', req.files.image[0].filename);
      console.log('   Image Path:', req.files.image[0].path);
      console.log('   Image Size:', req.files.image[0].size);
    } else {
      console.log('🎬 VIDEO BREAKPOINT 4a - ❌ NO IMAGE');
    }
    
    // 🎬 VIDEO BREAKPOINT 4b: Video Check (MAIN BREAKPOINT)
    if (req.files?.video) {
      console.log('🎬 VIDEO BREAKPOINT 4b - Video Received ✅');
      console.log('   Video Filename:', req.files.video[0].filename);
      console.log('   Video Path:', req.files.video[0].path);
      console.log('   Video Size:', req.files.video[0].size);
      console.log('   Video MIME:', req.files.video[0].mimetype);
      console.log('   Video Encoding:', req.files.video[0].encoding);
    } else {
      console.log('🎬 VIDEO BREAKPOINT 4b - ❌ NO VIDEO RECEIVED');
    }
    
    console.log('   Request Body:', req.body);
    console.log('==================\n');
    
    // Parse features - handle both JSON string and comma-separated string
    let features = [];
    if (req.body.features) {
      if (typeof req.body.features === 'string') {
        try {
          // Try to parse as JSON first
          features = JSON.parse(req.body.features);
          console.log('Parsed features from JSON:', features);
        } catch (e) {
          // If JSON parse fails, split by comma
          features = req.body.features
            .split(',')
            .map(f => f.trim())
            .filter(f => f.length > 0);
        }
      } else if (Array.isArray(req.body.features)) {
        features = req.body.features;
      }
    }

    const landData = {
      title: req.body.title?.trim(),
      description: req.body.description?.trim(),
      location: req.body.location?.trim(),
      area: parseInt(req.body.area) || 0,
      price: parseInt(req.body.price) || 0,
      features: features,
      image: req.files?.image ? req.files.image[0].filename : null,
      video: req.files?.video ? req.files.video[0].filename : null
    };

    // 🎬 VIDEO BREAKPOINT 5: Land Data Assembly
    console.log('🎬 VIDEO BREAKPOINT 5 - Land Data Assembled');
    console.log('   Land Object:', JSON.stringify(landData, null, 2));
    if (landData.video) {
      console.log('   ✅ Video is included in landData');
    } else {
      console.log('   ❌ Video is NULL/undefined in landData');
    }
    console.log('==================\n');

    // Validate required fields
    if (!landData.title || !landData.location || !landData.area || !landData.price) {
      return res.status(400).json({ 
        success: false, 
        error: 'Missing required fields: title, location, area, and price are required' 
      });
    }

    if (!landData.image) {
      return res.status(400).json({ 
        success: false, 
        error: 'Image is required' 
      });
    }

    const newLand = landController.createLand(landData);
    res.json({ success: true, land: newLand });
  } catch (error) {
    console.error('Upload land error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update land
router.put('/land/:id', upload.fields([
  { name: 'image', maxCount: 1 },
  { name: 'video', maxCount: 1 }
]), (req, res) => {
  try {
    // Parse features - handle both JSON string and comma-separated string
    let features = [];
    if (req.body.features) {
      if (typeof req.body.features === 'string') {
        try {
          // Try to parse as JSON first
          features = JSON.parse(req.body.features);
        } catch (e) {
          // If JSON parse fails, split by comma
          features = req.body.features
            .split(',')
            .map(f => f.trim())
            .filter(f => f.length > 0);
        }
      } else if (Array.isArray(req.body.features)) {
        features = req.body.features;
      }
    }

    const landData = {
      title: req.body.title?.trim(),
      description: req.body.description?.trim(),
      location: req.body.location?.trim(),
      area: parseInt(req.body.area) || 0,
      price: parseInt(req.body.price) || 0,
      features: features,
      image: req.files?.image ? req.files.image[0].filename : req.body.image,
      video: req.files?.video ? req.files.video[0].filename : req.body.video
    };

    const updatedLand = landController.updateLand(req.params.id, landData);
    if (!updatedLand) {
      return res.status(404).json({ success: false, error: 'Land not found' });
    }
    res.json({ success: true, land: updatedLand });
  } catch (error) {
    console.error('Update land error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete land
router.delete('/land/:id', (req, res) => {
  try {
    landController.deleteLand(req.params.id);
    res.json({ success: true, message: 'Land deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update land (alternative endpoint for admin.js)
router.put('/:id', (req, res) => {
  try {
    // Parse features - handle both JSON string and comma-separated string
    let features = [];
    if (req.body.features) {
      if (typeof req.body.features === 'string') {
        try {
          // Try to parse as JSON first
          features = JSON.parse(req.body.features);
        } catch (e) {
          // If JSON parse fails, split by comma
          features = req.body.features
            .split(',')
            .map(f => f.trim())
            .filter(f => f.length > 0);
        }
      } else if (Array.isArray(req.body.features)) {
        features = req.body.features;
      }
    }

    const updateData = {
      title: req.body.title?.trim(),
      description: req.body.description?.trim(),
      location: req.body.location?.trim(),
      area: req.body.area ? parseInt(req.body.area) : undefined,
      price: req.body.price ? parseInt(req.body.price) : undefined,
      features: features
    };

    const updatedLand = landController.updateLand(req.params.id, updateData);
    if (updatedLand) {
      res.json({ success: true, land: updatedLand });
    } else {
      res.status(404).json({ success: false, error: 'Land not found' });
    }
  } catch (error) {
    console.error('Update land error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete land (alternative endpoint for admin.js)
router.delete('/:id', (req, res) => {
  try {
    const deleted = landController.deleteLand(req.params.id);
    if (deleted) {
      res.json({ success: true, message: 'Land deleted successfully' });
    } else {
      res.status(404).json({ success: false, error: 'Land not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Error handling middleware for multer
router.use((error, req, res, next) => {
  console.error('Multer error:', error);
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ 
        success: false, 
        error: 'File too large. Max size: 100MB' 
      });
    }
    if (error.code === 'LIMIT_PART_COUNT') {
      return res.status(400).json({ 
        success: false, 
        error: 'Too many files uploaded' 
      });
    }
  }
  if (error) {
    console.error('Upload error details:', error.message);
    return res.status(400).json({ 
      success: false, 
      error: 'File upload failed: ' + error.message 
    });
  }
  next();
});

module.exports = router;
