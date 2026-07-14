// Mock meal service for testing and fallback when API is unavailable
// Generates realistic Indian meal plans based on user preferences

const indianMeals = {
  'breakfast': [
    { title: 'Masala Dosa', calories: 350, protein: 12, fat: 8, carbs: 55 },
    { title: 'Idli with Sambar', calories: 280, protein: 10, fat: 2, carbs: 48 },
    { title: 'Upma', calories: 320, protein: 8, fat: 12, carbs: 42 },
    { title: 'Paratha with Yogurt', calories: 380, protein: 10, fat: 15, carbs: 50 },
    { title: 'Poha (Flattened Rice)', calories: 240, protein: 6, fat: 6, carbs: 38 },
    { title: 'Dhokla', calories: 200, protein: 8, fat: 4, carbs: 32 },
  ],
  'lunch': [
    { title: 'Chicken Tikka Masala with Rice', calories: 520, protein: 35, fat: 18, carbs: 52 },
    { title: 'Paneer Butter Masala with Naan', calories: 480, protein: 20, fat: 22, carbs: 48 },
    { title: 'Dal Makhani with Roti', calories: 420, protein: 15, fat: 16, carbs: 55 },
    { title: 'Biryani (Chicken)', calories: 580, protein: 28, fat: 20, carbs: 62 },
    { title: 'Chole Bhature', calories: 520, protein: 18, fat: 15, carbs: 65 },
    { title: 'Fish Curry with Rice', calories: 480, protein: 32, fat: 14, carbs: 50 },
  ],
  'dinner': [
    { title: 'Tandoori Chicken with Salad', calories: 380, protein: 42, fat: 12, carbs: 8 },
    { title: 'Vegetable Curry with Roti', calories: 350, protein: 12, fat: 14, carbs: 45 },
    { title: 'Rajma (Red Kidney Beans)', calories: 320, protein: 14, fat: 8, carbs: 48 },
    { title: 'Sambar with Rice', calories: 360, protein: 16, fat: 6, carbs: 58 },
    { title: 'Methi Chicken', calories: 380, protein: 38, fat: 14, carbs: 12 },
    { title: 'Aloo Gobi (Potato & Cauliflower)', calories: 280, protein: 8, fat: 12, carbs: 38 },
  ]
};

const generateMockMealPlan = (targetCalories, preferences = {}) => {
  const { cuisine = 'indian-north', dislikedFoods = [] } = preferences;
  const mealCount = 3;
  const caloriePerMeal = Math.round(targetCalories / mealCount);
  const tolerance = 0.15; // Allow ±15% variation

  const meals = [];
  const mealTypes = ['breakfast', 'lunch', 'dinner'];

  for (let i = 0; i < mealCount; i++) {
    const mealType = mealTypes[i];
    const candidates = indianMeals[mealType]
      .filter(meal => !dislikedFoods.some(disliked => meal.title.toLowerCase().includes(disliked.toLowerCase())))
      .sort((a, b) => Math.abs(a.calories - caloriePerMeal) - Math.abs(b.calories - caloriePerMeal));

    const selectedMeal = candidates[0] || indianMeals[mealType][0];

    meals.push({
      id: i + 1,
      title: selectedMeal.title,
      imageType: 'jpeg',
      readyInMinutes: 30,
      servings: 1,
      sourceUrl: `https://www.indiantidbit.com/${selectedMeal.title.replace(/\s+/g, '-').toLowerCase()}`,
      cuisines: [cuisine],
      nutrition: {
        calories: selectedMeal.calories,
        protein: selectedMeal.protein,
        fat: selectedMeal.fat,
        carbs: selectedMeal.carbs
      }
    });
  }

  const totalCalories = meals.reduce((sum, meal) => sum + meal.nutrition.calories, 0);
  const totalProtein = meals.reduce((sum, meal) => sum + meal.nutrition.protein, 0);
  const totalFat = meals.reduce((sum, meal) => sum + meal.nutrition.fat, 0);
  const totalCarbs = meals.reduce((sum, meal) => sum + meal.nutrition.carbs, 0);

  return {
    meals,
    totalCalories,
    totalProtein,
    totalFat,
    totalCarbs
  };
};

module.exports = {
  generateMockMealPlan
};
