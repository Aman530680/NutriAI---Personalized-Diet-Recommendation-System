const FoodLog = require('../models/FoodLog');
const Profile = require('../models/Profile');

// @desc    Log a new food item
// @route   POST /api/tracking
// @access  Private
exports.logFood = async (req, res) => {
    try {
        const { mealType, foodItem, calories, macros } = req.body;
        const userId = req.user.id;

        const newLog = await FoodLog.create({
            userId,
            mealType,
            foodItem,
            calories,
            macros
        });

        res.status(201).json(newLog);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Get tracking data for a specific date (default: today)
// @route   GET /api/tracking
// @access  Private
exports.getLogsByDate = async (req, res) => {
    try {
        const userId = req.user.id;
        const date = req.query.date ? new Date(req.query.date) : new Date();
        date.setHours(0, 0, 0, 0);
        const endOfDay = new Date(date);
        endOfDay.setHours(23, 59, 59, 999);

        const logs = await FoodLog.find({
            userId,
            date: {
                $gte: date,
                $lt: endOfDay
            }
        });

        const totals = logs.reduce((acc, log) => {
            acc.calories += log.calories || 0;
            if (log.macros) {
                acc.protein += Number(log.macros.protein || 0);
                acc.carbs += Number(log.macros.carbs || 0);
                acc.fats += Number(log.macros.fats || 0);
            }
            return acc;
        }, { calories: 0, protein: 0, carbs: 0, fats: 0 });

        res.json({ logs, totals });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Get dashboard analytics (weekly aggregation)
// @route   GET /api/tracking/dashboard
// @access  Private
exports.getDashboardAnalytics = async (req, res) => {
    try {
        const userId = req.user.id;
        const profile = await Profile.findOne({ userId });
        if (!profile) return res.status(404).json({ message: 'Profile required' });

        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

        const logs = await FoodLog.find({
            userId,
            date: { $gte: oneWeekAgo }
        });

        const dailyTotals = logs.reduce((acc, log) => {
            const key = log.date.toISOString().slice(0, 10);
            if (!acc[key]) {
                acc[key] = { _id: key, totalCalories: 0, totalProtein: 0, totalCarbs: 0, totalFats: 0 };
            }
            acc[key].totalCalories += log.calories || 0;
            acc[key].totalProtein += Number(log.macros?.protein || 0);
            acc[key].totalCarbs += Number(log.macros?.carbs || 0);
            acc[key].totalFats += Number(log.macros?.fats || 0);
            return acc;
        }, {});

        const formattedLogs = Object.values(dailyTotals).sort((a, b) => a._id.localeCompare(b._id));

        res.json({
            targetCalories: profile.targetCalories,
            macroRatio: profile.macroRatio,
            weeklyProgress: formattedLogs
        });
    } catch (error) {
        console.error('Error in getDashboardAnalytics:', error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
