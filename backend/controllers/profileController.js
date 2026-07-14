const Profile = require('../models/Profile');

// @desc    Get current user profile
// @route   GET /api/profile
// @access  Private
exports.getProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const profile = await Profile.findOne({ userId });
        if (!profile) {
            return res.status(404).json({ message: 'Profile not found' });
        }
        res.json(profile);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Create or update user profile
// @route   POST /api/profile
// @access  Private
exports.upsertProfile = async (req, res) => {
    console.log('[Backend Profile] Reached upsertProfile endpoint');
    try {
        const {
            age, gender, height, weight, activityLevel, fitnessGoal, allergies, dietaryPreferences,
            cuisinePreference, dislikedFoods, favoriteIngredients, spiceLevel
        } = req.body;

        console.log('[Backend Profile] Received body:', req.body);
        console.log('[Backend Profile] User ID from token:', req.user.id);

        const userId = req.user.id;

        // Calculate BMR & TDEE
        let bmr = 0;
        if (gender === 'male') {
            bmr = 10 * weight + 6.25 * height - 5 * age + 5;
        } else {
            bmr = 10 * weight + 6.25 * height - 5 * age - 161;
        }

        const activityMultipliers = {
            1: 1.2,
            2: 1.375,
            3: 1.55,
            4: 1.725,
            5: 1.9
        };
        const tdee = bmr * (activityMultipliers[activityLevel] || 1.2);

        let targetCalories = tdee;
        if (fitnessGoal === 'loss') targetCalories -= 500;
        if (fitnessGoal === 'gain') targetCalories += 500;

        const profileData = {
            userId: userId,
            age,
            gender,
            height,
            weight,
            activityLevel,
            fitnessGoal,
            allergies: allergies || [],
            dietaryPreferences: dietaryPreferences || [],
            cuisinePreference: cuisinePreference || 'indian-north',
            dislikedFoods: dislikedFoods || [],
            favoriteIngredients: favoriteIngredients || [],
            spiceLevel: spiceLevel || 'medium',
            bmr,
            tdee,
            targetCalories
        };

        let profile = await Profile.findOne({ userId });

        if (profile) {
            console.log('[Backend Profile] Updating existing profile');
            Object.assign(profile, profileData);
            await profile.save();
        } else {
            console.log('[Backend Profile] Creating new profile');
            profile = await Profile.create(profileData);
        }

        // --- ML PREDICTION CALL ---
        console.log('[Backend Profile] Attempting to call ML API...');
        try {
            const mlPayload = {
                age: age,
                bmi: weight / ((height / 100) ** 2),
                activity_level: activityLevel,
                goal: fitnessGoal === 'loss' ? -1 : fitnessGoal === 'gain' ? 1 : 0,
                target_calories: targetCalories
            };

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout

            const fetchResponse = await fetch(`${process.env.ML_SERVICE_URL || 'http://localhost:5001'}/predict/macros`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(mlPayload),
                signal: controller.signal
            });
            clearTimeout(timeoutId);

            if (fetchResponse.ok) {
                const mlData = await fetchResponse.json();
                console.log('[Backend Profile] ML response successful:', mlData);
                profile.macroRatio = {
                    protein: mlData.macros.percentages.protein,
                    carbs: mlData.macros.percentages.carbs,
                    fats: mlData.macros.percentages.fat
                };
                profile.cluster = mlData.cluster;
                await profile.save();
                console.log('[Backend Profile] ML Data merged into profile');
            } else {
                console.warn('[Backend Profile] ML Service returned non-ok status:', fetchResponse.status);
            }
        } catch (mlErr) {
            console.error('[Backend Profile] ML Service Warning - Cannot reach Python API or Timed out:', mlErr.message);
        }

        console.log('[Backend Profile] Successfully completed profile save. Returning response.');
        return res.json(profile);
    } catch (error) {
        console.error('[Backend Profile] Error in upsertProfile:', error);
        return res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
