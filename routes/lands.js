const express = require('express');
const router = express.Router();
const landController = require('../controllers/landController');

// Get all lands
router.get('/', (req, res) => {
  try {
    const lands = landController.getAllLands();
    res.json(lands);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single land by ID
router.get('/:id', (req, res) => {
  try {
    const land = landController.getLandById(req.params.id);
    if (land) {
      res.json(land);
    } else {
      res.status(404).json({ error: 'Land not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
