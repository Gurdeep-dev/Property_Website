const express = require('express');
const router = express.Router();
const inquiryController = require('../controllers/inquiryController');
const { adminAuthMiddleware } = require('../middleware/auth');

// Create inquiry
router.post('/create', async (req, res) => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
    const inquiry = await inquiryController.createInquiry(req.body, adminEmail);
    res.json({ success: true, message: 'Inquiry sent successfully', inquiry });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get all inquiries - PROTECTED
router.get('/all', adminAuthMiddleware, (req, res) => {
  try {
    const inquiries = inquiryController.getAllInquiries();
    res.json(inquiries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get inquiries for specific land - PROTECTED
router.get('/land/:landId', adminAuthMiddleware, (req, res) => {
  try {
    const inquiries = inquiryController.getInquiriesByLand(req.params.landId);
    res.json(inquiries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update inquiry status - PROTECTED
router.put('/:id/status', adminAuthMiddleware, (req, res) => {
  try {
    const inquiry = inquiryController.updateInquiryStatus(req.params.id, req.body.status);
    if (inquiry) {
      res.json({ success: true, inquiry });
    } else {
      res.status(404).json({ error: 'Inquiry not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
