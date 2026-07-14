# Diet Recommendation System - Setup & Running Guide

## 🎯 Project Overview
A complete diet recommendation system with AI-powered meal planning, personalized for Indian users with regional cuisine preferences.

### ✨ Key Features Implemented:
- **Indian Cuisine Focus**: Regional options (North, South, East, West Indian)
- **Personalized Recommendations**: Each user gets unique meal plans
- **Spice Level Customization**: Mild to Very Spicy options
- **Dietary Preferences**: Allergies, disliked foods, favorite ingredients tracking
- **AI-Powered Macros**: ML-based macro nutrient predictions
- **Beautiful Dashboard**: Real-time nutrition tracking and analytics

---

## 📋 Prerequisites

### Required Software:
- **Node.js** (v16+) 
- **MongoDB** (local or Atlas cluster)
- **Python 3.8+** (for ML service)
- **npm** or **yarn**

### Environment Variables Needed:
```env
# Backend (.env)
MONGODB_URI=mongodb://localhost:27017/diet-recommender
JWT_SECRET=your_jwt_secret_key_here
SPOONACULAR_API_KEY=your_spoonacular_api_key
ML_SERVICE_URL=http://localhost:5001
PORT=5000

# Frontend (.env.local)
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## 🚀 Installation & Running

### 1. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file with required variables
# Add your Spoonacular API key from https://spoonacular.com/food-api

# Start the server (development)
npm run dev

# OR start in production
npm start
```

**Backend will run on:** `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env.local file with API URL
echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api" > .env.local

# Start development server
npm run dev
```

**Frontend will run on:** `http://localhost:3000`

### 3. ML Service Setup (Optional but Recommended)

```bash
cd ml-service

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Train the model (first time only)
python train_model.py

# Start the service
python app.py
```

**ML Service will run on:** `http://localhost:5001`

---

## 📊 What Was Changed/Added

### Backend Changes:
1. **Profile Model** - Added cuisine preference, disliked foods, spice level, favorite ingredients
2. **Spoonacular Service** - New `searchRecipes()` and `buildCustomMealPlan()` functions for Indian recipe filtering
3. **Meal Plan Controller** - Updated to use personalized meal plan builder
4. **Meal Plan Model** - Added cuisine field and per-meal nutrition tracking

### Frontend Changes:
1. **Onboarding** - Regional Indian cuisine selection with spice level preference
2. **Dashboard** - Personalization card showing cuisine, spice level, allergies, disliked foods
3. **Meal Plan Page** - Cuisine badge on each meal plan showing regional preference

---

## 🧪 Testing the System

### Flow to Test:

#### 1. **Register & Login**
   - Go to `http://localhost:3000/register`
   - Create an account
   - Login

#### 2. **Complete Onboarding**
   - Select your profile info (height, weight, age)
   - Choose **Indian cuisine** region (North, South, East, or West)
   - Set spice level preference
   - Add disliked foods
   - Click "Complete Setup & Generate Plan"

#### 3. **View Dashboard**
   - See your personalization preferences displayed
   - View ML-recommended macros
   - Weekly calorie tracking

#### 4. **Generate Meal Plans**
   - Go to "Meal Plans" page
   - Click "Generate New Plan"
   - View generated Indian meals with:
     ✓ Cuisine badge showing regional preference
     ✓ Personalized to your allergies/dislikes
     ✓ Spice level appropriate meals
   - Each user gets **different** meals based on their preferences

#### 5. **Log Meals** (Optional)
   - Go to "Log Food"
   - Track daily intake
   - View on dashboard analytics

---

## 🔍 Verifying It Works

### Quick Test Endpoints:

```bash
# Check health
curl http://localhost:5000/api/health

# Create user and profile
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Generate meal plan (after setting profile)
curl -X POST http://localhost:5000/api/mealplan/generate \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## 🎯 Key Features to Verify

- [ ] **Indian Cuisine Focus**: Meals should be primarily Indian recipes
- [ ] **Personalization**: Each user sees different meals based on preferences
- [ ] **Spice Level**: Meals match selected spice preference
- [ ] **Allergies/Dislikes**: Excluded ingredients don't appear in meals
- [ ] **Regional Variations**: North Indian vs South Indian meals differ
- [ ] **Dashboard Personalization**: Shows cuisine, spice level, preferences
- [ ] **Meal Plan Badge**: Shows which regional cuisine each plan uses
- [ ] **Responsive Design**: Works on mobile and desktop

---

## 🐛 Troubleshooting

### Issue: "Spoonacular API Key not found"
**Solution**: Add `SPOONACULAR_API_KEY` to .env file. Get free key from https://spoonacular.com/food-api

### Issue: MongoDB connection error
**Solution**: 
- Ensure MongoDB is running locally with `mongod` OR
- Use MongoDB Atlas: Update `MONGODB_URI` in .env with your connection string

### Issue: ML Service not responding
**Solution**: 
- ML service is optional for MVP
- System falls back to base calorie calculation if ML service is unavailable

### Issue: Frontend can't reach backend
**Solution**: Ensure `NEXT_PUBLIC_API_URL` is set correctly in `.env.local`

---

## 📱 UI Components Added/Modified

### New Components:
- **Personalization Card** (Dashboard): Shows cuisine, spice level, allergies
- **Cuisine Badge** (Meal Plan): Shows regional preference per plan
- **Cuisine Selector** (Onboarding): Regional Indian options with optgroups

### Updated Components:
- Profile form with new food preference fields
- Meal plan generation with personalization logic

---

## 🌐 Production Deployment

### Backend (Node.js):
```bash
# Use process manager like PM2
npm install -g pm2
pm2 start server.js --name "diet-backend"
pm2 save
pm2 startup
```

### Frontend (Next.js):
```bash
# Build for production
npm run build

# Start production server
npm start

# OR use Vercel for easy deployment
npm install -g vercel
vercel
```

---

## 📝 Notes

- **Spoonacular API**: Free tier gives 150 requests/day. The system uses ~15 requests per meal plan generation.
- **Regional Cuisine Mapping**: All regional Indian options map to "indian" in Spoonacular API, but future versions can integrate Indian-specific recipe databases.
- **ML Service**: Optional. System works perfectly without it (falls back to TDEE calculation).

---

## 🎉 You're All Set!

Your personalized diet recommendation system is ready for Indian users. Each user will now receive:
- ✓ Culturally appropriate Indian meal recommendations
- ✓ Personalized to their specific preferences
- ✓ Different meals each time (not repeated)
- ✓ Respect for allergies and disliked foods

Happy coding! 🚀
