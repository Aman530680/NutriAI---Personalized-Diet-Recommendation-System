const axios = require('axios');
const indianRecipes = require('./indianMealData');

const API_KEY = process.env.SPOONACULAR_API_KEY;
const BASE_URL = 'https://api.spoonacular.com';

/**
 * Generate a meal plan based on target calories, diet, and excluded ingredients.
 * @param {number} targetCalories 
 * @param {string} diet - e.g., 'vegetarian', 'vegan', 'paleo', 'primal', 'keto'
 * @param {string} exclude - Comma-separated ingredients to exclude
 * @returns {Object} Meal plan
 */
const generateMealPlan = async (targetCalories, diet, exclude) => {
    try {
        const params = {
            apiKey: API_KEY,
            timeFrame: 'day',
            targetCalories: Math.floor(targetCalories)
        };

        if (diet) params.diet = diet;
        if (exclude) params.exclude = exclude;

        const response = await axios.get(`${BASE_URL}/mealplanner/generate`, {
            params,
            timeout: 8000 // Add an 8 second timeout to avoid indefinite hanging
        });
        return response.data;
    } catch (error) {
        console.error('Error generating meal plan from Spoonacular:', error.message);
        throw error;
    }
};

/**
 * Determine whether a recipe is high-protein enough
 * @param {Object} recipe
 * @param {number} minProtein
 */
const isHighProteinRecipe = (recipe, minProtein) => {
    const proteinNut = recipe?.nutrition?.nutrients?.find(n => n.name === 'Protein');
    return proteinNut && proteinNut.amount >= minProtein;
};

/**
 * Determine whether a recipe title appears to be junk
 * @param {string} title
 */
const isJunkRecipe = (title) => {
    const junkTerms = ['samosa', 'momo', 'pizza', 'burger', 'fries', 'donut', 'doughnut', 'ice cream', 'cake', 'shawarma', 'roll', 'pakora', 'cutlet', 'spring roll', 'maggi'];
    return junkTerms.some(term => title?.toLowerCase().includes(term));
};

/**
 * Search for recipes with filters (cuisine, diet, calories, allergies, query)
 * @param {Object} options { cuisine, diet, exclude, minCalories, maxCalories, number, intolerances, query, sort, type }
 */
const searchRecipes = async (options = {}) => {
    try {
        const {
            cuisine = 'indian',
            diet = '',
            exclude = '',
            minCalories = 100,
            maxCalories = 800,
            number = 5,
            intolerances = '',
            query = '',
            type = 'main course'
        } = options;

        const params = {
            apiKey: API_KEY,
            number,
            addRecipeInformation: true,
            cuisine,
            minCalories,
            maxCalories,
            type
        };

        if (diet) params.diet = diet;
        if (query) params.query = query;
        if (exclude) params.excludeIngredients = exclude;
        if (intolerances) params.intolerances = intolerances;

        const response = await axios.get(`${BASE_URL}/recipes/complexSearch`, {
            params,
            timeout: 10000
        });

        return response.data.results || [];
    } catch (error) {
        console.error('Error searching recipes:', error.message);
        throw error;
    }
};

/**
 * Get detailed recipe information including nutrition
 * @param {number} recipeId 
 */
const getRecipeDetails = async (recipeId) => {
    try {
        const response = await axios.get(`${BASE_URL}/recipes/${recipeId}/information`, {
            params: { apiKey: API_KEY, addRecipeInformation: true },
            timeout: 8000
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching recipe details:', error.message);
        throw error;
    }
};

/**
 * Get detailed nutritional information for a recipe
 * @param {number} recipeId 
 */
const getRecipeNutrition = async (recipeId) => {
    try {
        const response = await axios.get(`${BASE_URL}/recipes/${recipeId}/nutritionWidget.json`, {
            params: { apiKey: API_KEY }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching recipe nutrition:', error.message);
        throw error;
    }
};

/**
 * Build custom meal plan with Indian recipes based on user preferences
 * @param {number} targetCalories 
 * @param {Object} preferences { cuisine, diet, exclude, dislikedFoods, minCals, maxCals, mealCount }
 */
const buildCustomMealPlan = async (targetCalories, preferences) => {
    try {
        let { cuisine = 'indian-north', diet = '', exclude = '', dislikedFoods = [], mealCount = 3 } = preferences;

        const cuisineMap = {
            'indian-north': 'indian-north',
            'indian-south': 'indian-south',
            'indian-east': 'indian-east',
            'indian-west': 'indian-west'
        };
        const regionKey = cuisineMap[cuisine] || 'indian-north';
        const recipes = indianRecipes[regionKey] || [];

        const junkTerms = ['samosa', 'momo', 'pizza', 'burger', 'fries', 'donut', 'doughnut', 'ice cream', 'cake', 'shawarma', 'roll', 'maggi', 'pakora', 'cutlet', 'spring roll'];
        const blockedTerms = [...(exclude.split(',') || []), ...dislikedFoods].map(item => item.trim().toLowerCase()).filter(Boolean);

        const caloriesPerMeal = Math.floor(targetCalories / mealCount);
        const margin = Math.floor(caloriesPerMeal * 0.15);
        const minProtein = 18;

        const filteredRecipes = recipes.filter(recipe => {
            const title = String(recipe.title || '').toLowerCase();
            const ingredientText = (recipe.ingredients || []).join(' ').toLowerCase();

            if (junkTerms.some(term => title.includes(term))) return false;
            if (blockedTerms.some(term => title.includes(term) || ingredientText.includes(term))) return false;
            if (recipe.nutrition?.protein < minProtein) return false;
            if (recipe.nutrition?.calories < Math.max(100, caloriesPerMeal - margin) || recipe.nutrition?.calories > caloriesPerMeal + margin) return false;
            return true;
        });

        const selectedMeals = [];
        const available = [...filteredRecipes];

        while (selectedMeals.length < mealCount && available.length > 0) {
            const index = Math.floor(Math.random() * available.length);
            const chosen = available.splice(index, 1)[0];
            selectedMeals.push(chosen);
        }

        if (selectedMeals.length < mealCount) {
            const fallbackRecipes = recipes.filter(recipe => {
                const title = String(recipe.title || '').toLowerCase();
                if (junkTerms.some(term => title.includes(term))) return false;
                if (blockedTerms.some(term => title.includes(term) || (recipe.ingredients || []).join(' ').toLowerCase().includes(term))) return false;
                return recipe.nutrition?.protein >= 14;
            });
            for (const recipe of fallbackRecipes) {
                if (selectedMeals.length >= mealCount) break;
                if (!selectedMeals.some(meal => meal.id === recipe.id)) selectedMeals.push(recipe);
            }
        }

        const meals = selectedMeals.map(recipe => ({
            id: recipe.id,
            title: recipe.title,
            imageType: recipe.imageType,
            readyInMinutes: recipe.readyInMinutes,
            servings: recipe.servings,
            sourceUrl: recipe.sourceUrl,
            cuisines: recipe.cuisines,
            nutrition: recipe.nutrition
        }));

        const mealNutrients = meals.reduce((acc, m) => {
            acc.calories += m.nutrition?.calories || 0;
            acc.protein += m.nutrition?.protein || 0;
            acc.fat += m.nutrition?.fat || 0;
            acc.carbs += m.nutrition?.carbs || 0;
            return acc;
        }, { calories: 0, protein: 0, fat: 0, carbs: 0 });

        return {
            meals,
            totalCalories: mealNutrients.calories,
            totalProtein: mealNutrients.protein,
            totalFat: mealNutrients.fat,
            totalCarbs: mealNutrients.carbs
        };
    } catch (error) {
        console.error('Error building custom meal plan:', error.message);
        throw error;
    }
};

module.exports = {
    generateMealPlan,
    searchRecipes,
    getRecipeDetails,
    getRecipeNutrition,
    buildCustomMealPlan
};
