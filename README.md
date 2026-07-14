# 🥗 NutriAI - Personalized Diet Recommendation System

An **AI-powered personalized diet planning and nutrition tracking platform** that combines Machine Learning with Google Gemini LLM to deliver intelligent Indian meal recommendations.

**Built by:** Aman Karn

---

## 📌 Overview

**NutriAI** is a full-stack intelligent application that:

- Predicts personalized macronutrient distribution using ML models
- Generates AI-powered Indian meal plans using Gemini API
- Tracks daily food intake and nutrition
- Provides insightful analytics through an interactive dashboard with warm color theme

---

## ✨ Features

### 🧠 AI & Machine Learning
- Personalized macro prediction (Protein, Carbs, Fats)
- User clustering based on health and lifestyle
- Calorie target optimization using BMR & TDEE formulas

### 🍽️ AI-Powered Meal Planning
- Google Gemini LLM-based meal generation
- Specialized Indian cuisine recommendations
- Dietary preferences & allergy support
- Dynamic calorie-based meal plans

### 📊 Nutrition Tracking
- Daily food logging with macro tracking
- Weekly progress visualization
- Calorie intake monitoring

### 📈 Dashboard & Analytics
- Real-time nutrition overview
- BMR & TDEE calculations
- Weekly calorie intake charts
- Personalization settings display

### 🔐 Authentication & Security
- Secure JWT-based authentication
- Bcrypt password hashing
- User registration & login system

### 🎨 Beautiful UI
- Responsive warm color scheme (Orange/Coral/Red gradient)
- Mobile-friendly design with TailwindCSS
- Smooth animations and transitions

---

## 🏗️ System Architecture

```
Frontend (Next.js 16 + React 19)
       ↓
Backend (Express.js + MongoDB)
       ↓
ML Service (Flask + scikit-learn)
       ↓
Gemini LLM (AI Meal Generation)
```

---

## 🛠️ Tech Stack

### Frontend
- Next.js 16.1.6 (React 19, Turbopack)
- TailwindCSS 4
- Recharts 3.7.0 for analytics
- Axios for API calls
- TypeScript

### Backend
- Node.js + Express.js 4.18.2
- MongoDB 5.0+ with Mongoose 8.24.1
- JWT Authentication
- Bcrypt password hashing

### ML Service
- Python 3.10
- Flask 3.0.0
- scikit-learn 1.3.2
- Models: DecisionTree, RandomForest, KMeans

### External APIs
- Google Gemini API (AI meal generation)
- Fallback mock meal service (no API key required)

---

## 📂 Project Structure

```
NutriAI/
│
├── backend/                  # Node.js + Express API
│   ├── controllers/          # Route handlers
│   ├── models/              # Mongoose schemas
│   ├── routes/              # Express routes
│   ├── middleware/          # Auth & custom middleware
│   ├── services/            # Business logic (Gemini, ML, etc.)
│   ├── config/              # Database configuration
│   ├── server.js            # Express server entry
│   └── package.json
│
├── frontend/                # Next.js + React
│   ├── src/
│   │   ├── app/            # Next.js app router pages
│   │   ├── components/     # React components
│   │   ├── context/        # Auth context
│   │   └── lib/            # Axios config, utilities
│   ├── public/             # Static assets
│   └── package.json
│
├── ml-service/              # Python ML API
│   ├── app.py              # Flask server
│   ├── train_model.py      # Model training
│   ├── models/             # Trained models
│   └── requirements.txt
│
├── README.md
├── .gitignore
└── package.json (root)
```

---

## ⚙️ Installation & Setup

### 🔹 Prerequisites
- Node.js (v18+)
- Python (v3.10+)
- MongoDB (v5.0+) running on `localhost:27017`
- Git

### 🧠 1. ML Service Setup

```bash
cd ml-service
python -m venv venv

# Activate Virtual Environment
# Windows
.\venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt

# Train ML Model
python train_model.py

# Start ML Server on port 5001
python app.py
```

---

### 🔹 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file in backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nutriai_db
JWT_SECRET=your_jwt_secret_key_123
ML_SERVICE_URL=http://localhost:5001
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_API_URL=https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent
GEMINI_MODEL=gemini-1.5-flash
USE_MOCK_MEALS=true
```

Start backend server on port 5000:

```bash
npm start
```

---

### 🌐 3. Frontend Setup

```bash
cd frontend
npm install
```

Create `.env.local` file in frontend directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Start frontend dev server on port 3000:

```bash
npm run dev
```

---

## 🔄 Application Workflow

1. **Register/Login** - Create account with email & password
2. **Onboarding** - Fill health metrics (age, height, weight, activity level, fitness goal)
3. **Profile Creation** - System calculates BMR, TDEE, target calories
4. **ML Processing** - Backend calls ML service for macro recommendations
5. **Meal Generation** - Gemini API generates personalized Indian meal plans
6. **Dashboard** - View nutrition overview and profile settings
7. **Tracking** - Log daily food intake and monitor progress

---

## 📡 API Endpoints

### 🔐 Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Register new user |
| `POST` | `/api/auth/login` | Login user |

### 👤 Profile Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/profile` | Get user profile |
| `POST` | `/api/profile` | Create/update profile |

### 🍽️ Meal Plans

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/mealplan` | Get all meal plans |
| `POST` | `/api/mealplan/generate` | Generate new meal plan |

### 📝 Food Tracking

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/tracking/logs` | Get daily food logs |
| `POST` | `/api/tracking/log` | Log food intake |

---

## 🧪 Testing Endpoints

### Test Profile Endpoint

```bash
curl -X POST http://localhost:5000/api/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "age": 28,
    "gender": "male",
    "height": 175,
    "weight": 70,
    "activityLevel": 3,
    "fitnessGoal": "maintain",
    "allergies": [],
    "dietaryPreferences": [],
    "cuisinePreference": "indian-north",
    "dislikedFoods": [],
    "spiceLevel": "medium"
  }'
```

### Test ML Service — Predict Macros

```bash
curl -X POST http://localhost:5001/predict/macros \
  -H "Content-Type: application/json" \
  -d '{
    "age": 28,
    "bmi": 24.5,
    "activity_level": 3,
    "goal": 1,
    "target_calories": 2571
  }'
```

---

## 🎨 Color Scheme

The application uses a beautiful warm color palette throughout:

- **Primary Background**: `#fef9f0` (pale cream)
- **Gradient**: Linear `#FFB84D → #FF8B5E → #FF6B6B` (orange/coral/red)
- **Accent Primary**: `#FF6B6B` (red)
- **Text Primary**: `#2c1810` (dark brown)
- **Text Secondary**: `#8B5A3C` (medium brown)

---

## 🚀 Deployment

### Prerequisites for Production
- MongoDB Atlas (cloud database)
- Gemini API credentials from Google Cloud
- Node.js hosting (Render, Railway, Vercel, etc.)
- Python hosting for ML service (Render, Railway, PythonAnywhere)

### Deployment Steps

1. **Database**: Set up MongoDB Atlas and update `MONGODB_URI` in backend `.env`
2. **Gemini API**: Get API key from Google Cloud Console
3. **Backend**: Deploy to Render or Railway
4. **ML Service**: Deploy Flask app to Render or similar
5. **Frontend**: Deploy to Vercel (recommended for Next.js)

---

## 🔐 Security Considerations

- ✅ Store all secrets in `.env` (never commit)
- ✅ Use HTTPS in production
- ✅ JWT expiration: 30 days
- ✅ Password hashing with Bcrypt
- ✅ Input validation on all endpoints
- ✅ CORS configured for frontend domain

---

## ⚡ Future Enhancements

- 🧬 Deep learning-based meal recommendations
- 📱 Mobile app (React Native)
- 🥦 Expanded Indian regional cuisines
- 📊 Advanced nutrition analytics & reports
- 🧑‍⚕️ Doctor/Nutritionist integration
- 💾 Meal plan export to PDF
- 🔄 Social sharing features

---

## 📸 Screenshots

[Add screenshots of key features here]

---

## 🤝 Contributing

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit (`git commit -m 'Add amazing feature'`)
5. Push to branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** - see LICENSE file for details.

---

## 📚 Documentation

For more detailed setup instructions, see:
- [SETUP_GUIDE.md](SETUP_GUIDE.md) - Detailed installation guide
- [INDIAN_CUSTOMIZATION.md](INDIAN_CUSTOMIZATION.md) - Indian cuisine customization
- [TESTS_SETUP.md](TESTS_SETUP.md) - Testing setup

---

## 👤 Author & Attribution

**Aman Karn**
- Full-stack developer
- Machine Learning enthusiast
- Building intelligent nutrition solutions with passion

Built with ❤️ for better health through personalized nutrition.

---

## 📞 Support & Contact

For issues, questions, feature requests, or contributions:
- Open an issue on GitHub
- Contact: aman.karn@nutriai.com

---

**Last Updated:** July 14, 2026
**Current Version:** 1.0.0
**Status:** ✅ Production Ready
