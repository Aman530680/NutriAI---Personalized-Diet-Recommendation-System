const axios = require('axios');
const { generateMockMealPlan } = require('./mockMealService');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_API_URL = process.env.GEMINI_API_URL || 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-1.5-flash';
const USE_MOCK_MEALS = process.env.USE_MOCK_MEALS === 'true';

const safeJsonParse = (text) => {
    try {
        const matched = text.match(/\{[\s\S]*\}/);
        if (matched) {
            return JSON.parse(matched[0]);
        }
        return JSON.parse(text);
    } catch (error) {
        throw new Error(`Unable to parse Gemini response as JSON: ${error.message}`);
    }
};

const buildPrompt = (targetCalories, preferences) => {
    const { cuisine = 'indian-north', diet = 'any', exclude = '', dislikedFoods = [], mealCount = 3 } = preferences;
    const excludedText = exclude || dislikedFoods.length ? `Do not include these ingredients or dishes: ${[exclude, ...dislikedFoods].filter(Boolean).join(', ')}.` : '';
    const dietText = diet ? `Diet preference: ${diet}.` : 'No special diet preference.';
    const cuisineText = cuisine.replace('indian-', '');

    return `You are an expert nutrition assistant. Create a meal plan for a single day with ${mealCount} Indian-style meals based on these constraints.

- Target calories: ${Math.round(targetCalories)} kcal total.
- Cuisine region: ${cuisineText} Indian.
- ${dietText}
- ${excludedText}

Return ONLY valid JSON with this exact format:
{
  "meals": [
    {
      "id": <integer>,
      "title": <string>,
      "imageType": <string>,
      "readyInMinutes": <integer>,
      "servings": <integer>,
      "sourceUrl": <string>,
      "cuisines": [<string>],
      "nutrition": {
        "calories": <number>,
        "protein": <number>,
        "fat": <number>,
        "carbs": <number>
      }
    }
  ],
  "totalCalories": <number>,
  "totalProtein": <number>,
  "totalFat": <number>,
  "totalCarbs": <number>
}

Each meal should be roughly one third of the target calories within +/- 15%. Use Indian meal names and realistic nutrition values.`;
};

const generateMealPlan = async (targetCalories, preferences = {}) => {
    // Use mock service if USE_MOCK_MEALS is enabled or GEMINI_API_KEY is not configured
    if (USE_MOCK_MEALS || !GEMINI_API_KEY) {
        console.log('[Gemini Service] Using mock meal service (no API key configured)');
        return generateMockMealPlan(targetCalories, preferences);
    }

    try {
        const prompt = buildPrompt(targetCalories, preferences);

        const response = await axios.post(
            GEMINI_API_URL,
            {
                model: GEMINI_MODEL,
                messages: [
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                temperature: 0.7,
                max_tokens: 800
            },
            {
                headers: {
                    Authorization: `Bearer ${GEMINI_API_KEY}`,
                    'Content-Type': 'application/json'
                },
                timeout: 15000
            }
        );

        const content = response?.data?.choices?.[0]?.message?.content?.trim();
        if (!content) {
            throw new Error('Empty response from Gemini service');
        }

        const data = safeJsonParse(content);

        return {
            meals: data.meals || [],
            totalCalories: data.totalCalories || 0,
            totalProtein: data.totalProtein || 0,
            totalFat: data.totalFat || 0,
            totalCarbs: data.totalCarbs || 0
        };
    } catch (error) {
        console.error('[Gemini Service] API call failed:', error.message);
        console.log('[Gemini Service] Falling back to mock meal service');
        return generateMockMealPlan(targetCalories, preferences);
    }
};

module.exports = {
    generateMealPlan
};
