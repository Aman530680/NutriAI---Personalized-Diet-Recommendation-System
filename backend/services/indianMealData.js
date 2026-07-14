const indianRecipes = {
  'indian-north': [
    {
      id: 101,
      title: 'Paneer Bhurji',
      imageType: 'jpg',
      readyInMinutes: 20,
      servings: 2,
      sourceUrl: 'https://www.vegrecipesofindia.com/paneer-bhurji-recipe/',
      cuisines: ['Indian', 'North Indian'],
      ingredients: ['paneer', 'tomato', 'onion', 'green chili', 'spices'],
      nutrition: { calories: 320, protein: 18, fat: 24, carbs: 10 }
    },
    {
      id: 102,
      title: 'Dal Makhani',
      imageType: 'jpg',
      readyInMinutes: 45,
      servings: 3,
      sourceUrl: 'https://www.vegrecipesofindia.com/dal-makhani-recipe/',
      cuisines: ['Indian', 'North Indian'],
      ingredients: ['urad dal', 'rajma', 'butter', 'cream', 'tomato', 'spices'],
      nutrition: { calories: 380, protein: 22, fat: 18, carbs: 34 }
    },
    {
      id: 103,
      title: 'Palak Paneer',
      imageType: 'jpg',
      readyInMinutes: 30,
      servings: 2,
      sourceUrl: 'https://www.vegrecipesofindia.com/palak-paneer-recipe/',
      cuisines: ['Indian', 'North Indian'],
      ingredients: ['paneer', 'spinach', 'onion', 'tomato', 'ginger', 'garlic'],
      nutrition: { calories: 340, protein: 20, fat: 22, carbs: 14 }
    },
    {
      id: 104,
      title: 'Rajma Masala',
      imageType: 'jpg',
      readyInMinutes: 35,
      servings: 3,
      sourceUrl: 'https://www.vegrecipesofindia.com/rajma-recipe-on-stove-top/',
      cuisines: ['Indian', 'North Indian'],
      ingredients: ['rajma', 'onion', 'tomato', 'ginger', 'garlic', 'spices'],
      nutrition: { calories: 360, protein: 18, fat: 10, carbs: 52 }
    },
    {
      id: 105,
      title: 'Tandoori Chicken',
      imageType: 'jpg',
      readyInMinutes: 50,
      servings: 2,
      sourceUrl: 'https://www.archanaskitchen.com/tandoori-chicken-recipe',
      cuisines: ['Indian', 'North Indian'],
      ingredients: ['chicken', 'yogurt', 'garam masala', 'ginger', 'garlic', 'spices'],
      nutrition: { calories: 320, protein: 28, fat: 20, carbs: 4 }
    }
  ],
  'indian-south': [
    {
      id: 201,
      title: 'Sambar Rice with Sprouts',
      imageType: 'jpg',
      readyInMinutes: 30,
      servings: 2,
      sourceUrl: 'https://www.archanaskitchen.com/sambar-rice-recipe',
      cuisines: ['Indian', 'South Indian'],
      ingredients: ['dal', 'rice', 'sprouts', 'tamarind', 'vegetables', 'spices'],
      nutrition: { calories: 380, protein: 19, fat: 10, carbs: 56 }
    },
    {
      id: 202,
      title: 'Chicken Chettinad',
      imageType: 'jpg',
      readyInMinutes: 45,
      servings: 2,
      sourceUrl: 'https://www.archanaskitchen.com/chicken-chettinad-recipe',
      cuisines: ['Indian', 'South Indian'],
      ingredients: ['chicken', 'coconut', 'curry leaves', 'fenugreek', 'spices'],
      nutrition: { calories: 360, protein: 30, fat: 18, carbs: 8 }
    },
    {
      id: 203,
      title: 'Fish Curry Kerala Style',
      imageType: 'jpg',
      readyInMinutes: 35,
      servings: 2,
      sourceUrl: 'https://www.vegrecipesofindia.com/kerala-fish-curry/',
      cuisines: ['Indian', 'South Indian'],
      ingredients: ['fish', 'coconut milk', 'tamarind', 'spices', 'curry leaves'],
      nutrition: { calories: 350, protein: 28, fat: 20, carbs: 8 }
    },
    {
      id: 204,
      title: 'Paneer Kurma',
      imageType: 'jpg',
      readyInMinutes: 40,
      servings: 2,
      sourceUrl: 'https://www.archanaskitchen.com/paneer-korma-recipe',
      cuisines: ['Indian', 'South Indian'],
      ingredients: ['paneer', 'yogurt', 'cashews', 'onion', 'ginger', 'garlic'],
      nutrition: { calories: 380, protein: 20, fat: 24, carbs: 18 }
    }
  ],
  'indian-east': [
    {
      id: 301,
      title: 'Machher Jhol',
      imageType: 'jpg',
      readyInMinutes: 40,
      servings: 2,
      sourceUrl: 'https://www.archanaskitchen.com/macher-jhol-recipe',
      cuisines: ['Indian', 'East Indian'],
      ingredients: ['fish', 'potato', 'tomato', 'ginger', 'garlic', 'mustard oil'],
      nutrition: { calories: 340, protein: 30, fat: 18, carbs: 12 }
    },
    {
      id: 302,
      title: 'Kosha Mangsho',
      imageType: 'jpg',
      readyInMinutes: 60,
      servings: 2,
      sourceUrl: 'https://www.vegrecipesofindia.com/kosha-mangsho-recipe/',
      cuisines: ['Indian', 'East Indian'],
      ingredients: ['mutton', 'yogurt', 'mustard oil', 'spices', 'onion', 'tomato'],
      nutrition: { calories: 400, protein: 28, fat: 24, carbs: 10 }
    },
    {
      id: 303,
      title: 'Cholar Dal with Rice',
      imageType: 'jpg',
      readyInMinutes: 35,
      servings: 2,
      sourceUrl: 'https://www.archanaskitchen.com/cholar-dal-recipe',
      cuisines: ['Indian', 'East Indian'],
      ingredients: ['chana dal', 'coconut', 'tomato', 'spices'],
      nutrition: { calories: 360, protein: 18, fat: 10, carbs: 50 }
    }
  ],
  'indian-west': [
    {
      id: 401,
      title: 'Maharashtrian Kolhapuri Chicken',
      imageType: 'jpg',
      readyInMinutes: 50,
      servings: 2,
      sourceUrl: 'https://www.archanaskitchen.com/kolhapuri-chicken-curry-recipe',
      cuisines: ['Indian', 'West Indian'],
      ingredients: ['chicken', 'coconut', 'red chili', 'spices'],
      nutrition: { calories: 360, protein: 30, fat: 20, carbs: 8 }
    },
    {
      id: 402,
      title: 'Gujarati Moong Dal',
      imageType: 'jpg',
      readyInMinutes: 35,
      servings: 2,
      sourceUrl: 'https://www.vegrecipesofindia.com/moong-dal-recipe/',
      cuisines: ['Indian', 'West Indian'],
      ingredients: ['moong dal', 'tomato', 'ginger', 'garlic', 'spices'],
      nutrition: { calories: 340, protein: 18, fat: 10, carbs: 45 }
    },
    {
      id: 403,
      title: 'Paneer Tikka',
      imageType: 'jpg',
      readyInMinutes: 30,
      servings: 2,
      sourceUrl: 'https://www.archanaskitchen.com/paneer-tikka-recipe',
      cuisines: ['Indian', 'West Indian'],
      ingredients: ['paneer', 'yogurt', 'spices', 'bell pepper', 'onion'],
      nutrition: { calories: 330, protein: 22, fat: 20, carbs: 12 }
    }
  ]
};

module.exports = indianRecipes;
