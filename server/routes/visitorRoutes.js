const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { createPreApproval, checkInVisitor } = require('../controllers/visitorController');

// Residents can pre-approve
router.post('/pre-approve', protect, authorize('Resident', 'Society Admin'), createPreApproval);

// Guards can check-in walk-ins or pre-approved visitors
router.post('/check-in', protect, authorize('Security Guard', 'Society Admin'), checkInVisitor);

module.exports = router;