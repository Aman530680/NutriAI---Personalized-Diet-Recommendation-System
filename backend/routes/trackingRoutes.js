const express = require('express');
const router = express.Router();
const { logFood, getLogsByDate, getDashboardAnalytics } = require('../controllers/trackingController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, logFood)
    .get(protect, getLogsByDate);

router.get('/dashboard', protect, getDashboardAnalytics);

module.exports = router;
