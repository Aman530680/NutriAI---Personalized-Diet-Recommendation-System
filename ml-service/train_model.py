import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.cluster import KMeans
from sklearn.model_selection import train_test_split
import joblib
import os

# Create models directory if it doesn't exist
os.makedirs('models', exist_ok=True)

def generate_synthetic_data(num_samples=1000):
    np.random.seed(42)
    
    # 1. Inputs
    age = np.random.randint(18, 65, num_samples)
    height_cm = np.random.randint(150, 200, num_samples)
    weight_kg = np.random.randint(50, 120, num_samples)
    
    # Activity level: 1 (Sedentary) to 5 (Extremely Active)
    activity_level = np.random.randint(1, 6, num_samples)
    
    # Goals: 0 (Loss), 1 (Maintain), 2 (Gain)
    goal = np.random.randint(0, 3, num_samples)
    
    # Calculate BMI
    height_m = height_cm / 100
    bmi = weight_kg / (height_m ** 2)
    
    # 2. Outputs / Targets
    # BMR simplified calculation
    bmr = 10 * weight_kg + 6.25 * height_cm - 5 * age + 5
    
    # TDEE
    activity_multipliers = {1: 1.2, 2: 1.375, 3: 1.55, 4: 1.725, 5: 1.9}
    tdee = bmr * np.array([activity_multipliers[act] for act in activity_level])
    
    # Adjust for goals
    target_calories = tdee.copy()
    target_calories[goal == 0] -= 500  # Loss
    target_calories[goal == 2] += 500  # Gain
    
    # Macro distribution (Protein, Carbs, Fats) classes
    # 0: Balanced (30/40/30)
    # 1: Low Carb / High Protein (40/20/40)
    # 2: High Carb / Low Fat (25/55/20)
    
    macro_class = []
    for g, b in zip(goal, bmi):
        if g == 0 or b > 25:
            macro_class.append(1) # Loss -> Low Carb Option
        elif g == 2 or b < 18.5:
            macro_class.append(2) # Gain -> High Carb
        else:
            macro_class.append(0) # Maintain / Healthy -> Balanced
            
    df = pd.DataFrame({
        'age': age,
        'bmi': bmi,
        'activity_level': activity_level,
        'goal': goal,
        'macro_class': macro_class,
        'target_calories': target_calories
    })
    
    return df

def train_models():
    print("Generating synthetic data...")
    df = generate_synthetic_data(2000)
    
    # Features for models
    X = df[['age', 'bmi', 'activity_level', 'goal']]
    
    # 1. Macro Classifier (Random Forest)
    print("Training Macro Classifier...")
    y_macro = df['macro_class']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y_macro, test_size=0.2, random_state=42)
    
    rf_model = RandomForestClassifier(n_estimators=100, random_state=42)
    rf_model.fit(X_train, y_train)
    
    print(f"RF Model Accuracy: {rf_model.score(X_test, y_test):.2f}")
    
    joblib.dump(rf_model, 'models/macro_model.pkl')
    
    # 2. User Clustering (K-Means)
    print("Training User Clusterer...")
    kmeans_model = KMeans(n_clusters=4, random_state=42, n_init=10)
    kmeans_model.fit(X)
    
    joblib.dump(kmeans_model, 'models/cluster_model.pkl')
    
    print("Models saved successfully in 'models/' directory.")

if __name__ == "__main__":
    train_models()
