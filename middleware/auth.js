const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'land-sale-admin-secret-key-2026';
const ADMIN_PIN = process.env.ADMIN_PIN || '123456';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin@2026';

/**
 * Verify authentication token
 */
const verifyToken = (token) => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    return decoded;
  } catch (error) {
    return null;
  }
};

/**
 * Generate JWT token
 */
const generateToken = () => {
  return jwt.sign(
    { admin: true, iat: Date.now() },
    JWT_SECRET,
    { expiresIn: '24h' }
  );
};

/**
 * Authenticate with PIN
 */
const authenticatePin = (pin) => {
  return pin === ADMIN_PIN;
};

/**
 * Authenticate with Password
 */
const authenticatePassword = (password) => {
  return password === ADMIN_PASSWORD;
};

/**
 * Middleware to protect admin routes
 */
const adminAuthMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1] || 
                 req.query.token || 
                 req.cookies?.adminToken;

    if (!token) {
      return res.status(401).json({ 
        success: false, 
        message: 'No authentication token provided. Please log in.' 
      });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid or expired token. Please log in again.' 
      });
    }

    req.adminAuth = decoded;
    next();
  } catch (error) {
    res.status(401).json({ 
      success: false, 
      message: 'Authentication failed.' 
    });
  }
};

/**
 * Middleware to verify admin authentication for client-side requests
 */
const checkAdminAuth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token || !verifyToken(token)) {
    return res.status(401).json({ 
      success: false, 
      authenticated: false,
      message: 'Not authenticated' 
    });
  }

  next();
};

module.exports = {
  verifyToken,
  generateToken,
  authenticatePin,
  authenticatePassword,
  adminAuthMiddleware,
  checkAdminAuth
};
