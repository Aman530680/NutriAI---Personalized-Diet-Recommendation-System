const express = require('express');
const router = express.Router();
const { generateUserMealPlan, getMealPlans } = require('../controllers/mealPlanController');
const { protect } = require('../middleware/authMiddleware');

router.route('/generate').post(protect, generateUserMealPlan);
router.route('/').get(protect, getMealPlans);

module.exports = router;
