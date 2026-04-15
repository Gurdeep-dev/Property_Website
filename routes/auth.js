const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

/**
 * POST /api/admin/auth
 * Authenticate admin with PIN or password
 */
router.post('/auth', (req, res) => {
  try {
    const { pin, password } = req.body;

    if (!pin && !password) {
      return res.status(400).json({
        success: false,
        message: 'PIN or password is required'
      });
    }

    let authenticated = false;

    // Check PIN authentication
    if (pin) {
      authenticated = auth.authenticatePin(pin);
      if (!authenticated) {
        return res.status(401).json({
          success: false,
          message: '❌ Invalid PIN. Please try again.'
        });
      }
    }

    // Check password authentication
    if (password) {
      authenticated = auth.authenticatePassword(password);
      if (!authenticated) {
        return res.status(401).json({
          success: false,
          message: '❌ Invalid password. Please try again.'
        });
      }
    }

    // Generate token if authenticated
    if (authenticated) {
      const token = auth.generateToken();
      return res.json({
        success: true,
        message: 'Authentication successful',
        token: token
      });
    }

    res.status(401).json({
      success: false,
      message: 'Authentication failed'
    });

  } catch (error) {
    console.error('Auth error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

/**
 * GET /api/admin/verify
 * Verify if the admin token is valid (client-side check)
 */
router.get('/verify', auth.adminAuthMiddleware, (req, res) => {
  res.json({
    success: true,
    authenticated: true,
    message: 'Token is valid'
  });
});

/**
 * POST /api/admin/logout
 * Logout admin (client-side will clear token)
 */
router.post('/logout', (req, res) => {
  res.json({
    success: true,
    message: 'Logged out successfully'
  });
});

module.exports = router;
