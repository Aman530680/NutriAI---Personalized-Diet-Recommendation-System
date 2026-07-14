const MealPlan = require('../models/MealPlan');
const Profile = require('../models/Profile');
const geminiService = require('../services/geminiService');
const mlService = require('../services/mlService');

// @desc    Generate and save a new meal plan
// @route   POST /api/mealplan/generate
// @access  Private
exports.generateUserMealPlan = async (req, res) => {
    try {
        const userId = req.user.id;
        console.log('[MealPlan] Generating meal plan for user:', userId);
        
        const profile = await Profile.findOne({ userId });
        if (!profile) {
            return res.status(404).json({ message: 'Profile not found. Please complete profile first.' });
        }

        const mlData = {
            age: profile.age,
            bmi: profile.weight / Math.pow(profile.height / 100, 2),
            activity_level: profile.activityLevel,
            goal: profile.fitnessGoal === 'loss' ? 0 : profile.fitnessGoal === 'maintain' ? 1 : 2,
            target_calories: profile.targetCalories
        };

        let mlRecs;
        try {
            mlRecs = await mlService.getMacroRecommendation(mlData);
            console.log('[MealPlan] ML recommendations:', mlRecs);
            profile.macroRatio = {
                protein: mlRecs.macros.percentages.protein,
                carbs: mlRecs.macros.percentages.carbs,
                fats: mlRecs.macros.percentages.fat
            };
            await profile.save();
        } catch (err) {
            console.warn('[MealPlan] ML prediction failed, using profile target calories:', err.message);
            mlRecs = { target_calories: profile.targetCalories };
        }

        const mealPreferences = {
            cuisine: profile.cuisinePreference || 'indian-north',
            diet: profile.dietaryPreferences && profile.dietaryPreferences.length > 0 ? profile.dietaryPreferences[0] : '',
            exclude: profile.allergies ? profile.allergies.join(',') : '',
            dislikedFoods: profile.dislikedFoods || [],
            mealCount: 3
        };

        console.log('[MealPlan] Generating meal plan with preferences:', mealPreferences);
        const customMealPlan = await geminiService.generateMealPlan(
            mlRecs.target_calories || profile.targetCalories,
            mealPreferences
        );

        const newMealPlan = await MealPlan.create({
            userId: userId,
            targetCalories: mlRecs.target_calories || profile.targetCalories,
            cuisine: profile.cuisinePreference || 'indian-north',
            meals: customMealPlan.meals,
            nutrients: {
                calories: customMealPlan.totalCalories,
                protein: customMealPlan.totalProtein,
                fat: customMealPlan.totalFat,
                carbohydrates: customMealPlan.totalCarbs
            }
        });

        console.log('[MealPlan] Meal plan created:', newMealPlan._id);

        res.status(201).json({
            mealPlan: newMealPlan,
            mlRecommendations: mlRecs,
            personalization: {
                cuisinePreference: profile.cuisinePreference,
                dietaryPreferences: profile.dietaryPreferences,
                spiceLevel: profile.spiceLevel,
                dislikedFoods: profile.dislikedFoods
            }
        });
    } catch (error) {
        console.error('[MealPlan] Error generating meal plan:', error.message, error.stack);
        res.status(500).json({ 
            message: 'Failed to generate meal plan',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

// @desc    Get user's meal plans
// @route   GET /api/mealplan
// @access  Private
exports.getMealPlans = async (req, res) => {
    try {
        const userId = req.user.id;
        const plans = await MealPlan.find({ userId }).sort({ date: -1 }).limit(7);
        res.json(plans);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
