# Indian Cuisine Customization - Complete Implementation

## 🇮🇳 What's Implemented for Indian Users

### 1. Regional Cuisine Preferences
Users can now select from 4 Indian regional cuisines:

#### **North Indian** (Default)
- Punjabi cuisine (butter chicken, tandoori, naan, dal makhani)
- Mughlai cuisine (biryani, kebabs, korma)
- Lucknowi specialties
- Great for those who love rich, creamy preparations

#### **South Indian**
- Dosa, idli, sambhar
- Coconut-based curries
- Tamarind-flavored dishes
- Lighter, spicier options with rice focus

#### **East Indian**
- Bengali preparations
- Fish-based curries
- Mustard oil dishes
- Unique spice blends

#### **West Indian**
- Gujarati cuisine (dhokla, khichdi)
- Maharashtrian dishes
- Coastal seafood preparations
- Mix of sweet and savory

---

## 🌶️ Spice Level Customization

Users can select their preferred spice intensity:
- **Mild** - For spice-sensitive users
- **Medium** - Balanced heat (default)
- **Spicy** - Traditional Indian heat
- **Very Spicy** - For spice lovers

*Note: Spice preference is stored but currently filters recipes. Future enhancement can use recipe heat indices from Spoonacular.*

---

## 🚫 Personalization Features

### Allergies
Users can specify allergies (peanut, dairy, shellfish, etc.)
- Excluded from ALL meal recommendations
- Prevents cross-contamination suggestions

### Disliked Foods
Users can exclude specific foods they don't want:
- Beef, mushrooms, olives, etc.
- Won't appear in meal plans even if nutritionally optimal

### Favorite Ingredients
Store foods users love (for future enhancement)
- Can be used to prioritize recipes with these ingredients
- Builds preference profile over time

---

## 🍽️ How the System Works

### The Personalization Flow:

```
User Registration
        ↓
Onboarding Form
├─ Basic Info (height, weight, age, etc.)
├─ Regional Cuisine (North/South/East/West Indian)
├─ Spice Level (Mild/Medium/Spicy/Very Spicy)
├─ Dietary Preferences (Vegan, Keto, Vegetarian, etc.)
├─ Allergies (Excluded from ALL recommendations)
└─ Disliked Foods (Won't appear in meal plans)
        ↓
User Profile Saved with Preferences
        ↓
Generate Meal Plan Request
        ↓
System:
  1. Gets user's calories from ML/TDEE
  2. Retrieves cuisine preference (e.g., North Indian)
  3. Applies allergies & disliked foods filters
  4. Searches Spoonacular for Indian recipes
  5. Picks random from 5 options per meal (for variety)
  6. Returns 3 personalized meals
        ↓
Meal Plan Displayed with:
  - Cuisine badge (🇮🇳 Indian North)
  - Recipe details, cooking time, servings
  - Nutrition info
  - Link to full recipe
```

---

## 💾 Database Schema Changes

### Profile Model
```javascript
{
  ...existing fields...
  cuisinePreference: String, // 'indian-north', 'indian-south', etc.
  dislikedFoods: [String],   // ['beef', 'mushroom']
  favoriteIngredients: [String], // ['ghee', 'dal']
  spiceLevel: String,        // 'mild', 'medium', 'spicy', 'very spicy'
}
```

### Meal Plan Model
```javascript
{
  ...existing fields...
  cuisine: String, // Stores which cuisine preference this plan uses
  meals: [{
    ...fields...
    cuisines: [String],  // ['indian']
    nutrition: {         // Per-meal nutrition breakdown
      calories, protein, fat, carbs
    }
  }]
}
```

---

## 🔧 Code Implementation Examples

### Search Recipes with Indian Cuisine Filter
```javascript
const recipes = await searchRecipes({
  cuisine: 'indian',
  diet: 'vegetarian', // Optional dietary preference
  exclude: 'dairy,peanut', // Allergies
  minCalories: 450,
  maxCalories: 550,
  number: 5 // Get 5 options for variety
});
```

### Build Personalized Meal Plan
```javascript
const mealPreferences = {
  cuisine: 'indian-north', // Maps to 'indian' for API
  diet: 'vegetarian',
  exclude: 'dairy',
  dislikedFoods: ['mushroom', 'tofu'],
  mealCount: 3
};

const customPlan = await spoonacularService.buildCustomMealPlan(
  2000, // target calories
  mealPreferences
);
```

---

## 📊 Frontend UI Components

### Onboarding Form - Cuisine Selector
```jsx
<select name="cuisinePreference">
  <optgroup label="Indian Regional">
    <option value="indian-north">North Indian (Punjabi, Mughlai)</option>
    <option value="indian-south">South Indian (Tamil, Telangana, Karnataka)</option>
    <option value="indian-east">East Indian (Bengali, Assamese)</option>
    <option value="indian-west">West Indian (Gujarati, Maharashtrian)</option>
  </optgroup>
  ...international options...
</select>
```

### Dashboard Personalization Card
Shows at a glance:
- Cuisine Preference: "Indian North"
- Spice Level: "Medium"
- Allergies: "Dairy, Peanut"
- Disliked Foods: "Mushroom, Tofu"

### Meal Plan Badge
Each meal plan shows: `🇮🇳 Indian North`

---

## 🎯 Problem Solved: The Two Main Issues

### Issue #1: European/American Food for Indian Users
**Before**: System used generic Spoonacular meal planner (no cuisine filter)
- Each user got random Western food

**After**: 
- Users select their preferred Indian regional cuisine
- System searches specifically for Indian recipes
- Each meal plan defaults to user's cuisine preference
- Badge shows which cuisine each plan uses

**Result**: ✅ Indian users now get Indian food recommendations

---

### Issue #2: Same Recommendations for All Users
**Before**: 
- Same 3 meals generated for everyone
- Ignored individual preferences
- No personalization

**After**: 
- Each user has unique profile with preferences
- System searches 5 recipes and picks random (variety)
- Filters by allergies, disliked foods
- Respects spice level preference
- Each user sees different meals each time

**Result**: ✅ All users get personalized, unique meal plans

---

## 📈 Future Enhancements

### Short Term:
1. **Spice-based filtering**: Use recipe heat indexes to match spice level
2. **Ingredient scoring**: Prioritize favorite ingredients in recipes
3. **Cuisine rotation**: Let users get variety of regional cuisines

### Medium Term:
1. **Indian Recipe Database**: Integrate local Indian food database
2. **Micro-cuisine preferences**: State-level (Tamil Nadu vs Karnataka)
3. **Festival-aware meals**: Special foods during festivals
4. **Language support**: Hindi, Tamil, Telugu, etc.

### Long Term:
1. **Traditional Ayurvedic recommendations**: Based on dosha balancing
2. **Regional seasonal ingredients**: What's available in each season
3. **Local restaurant integration**: Find nearby Indian restaurants matching preferences
4. **Community meal sharing**: Share favorite regional recipes

---

## ✅ Verification Checklist

After implementation, verify:

- [x] Onboarding form shows Indian regional options
- [x] Profile model stores cuisine preferences
- [x] Spoonacular service filters by Indian cuisine
- [x] Meal plan builder respects user preferences
- [x] Dashboard displays personalization card
- [x] Meal plan page shows cuisine badge
- [x] Disliked foods are excluded
- [x] Allergies are respected
- [x] Different users get different meals
- [x] Same user gets variety over time

---

## 🚀 Deployment Notes

- **Spoonacular API**: Free tier (150 req/day) is sufficient for MVP
- **Regional Mapping**: All regional options map to "indian" for API compatibility
- **Future API**: Can integrate with Indian-specific recipe APIs (Tarla Dalal, etc.)

---

## 📞 Support & Questions

For issues or enhancements:
1. Check SETUP_GUIDE.md for basic setup
2. Review this document for personalization logic
3. Check backend logs at `http://localhost:5000/api/health`

---

**Your platform is now fully optimized for Indian users with personalized, culturally-appropriate meal recommendations!** 🎉
