from flask import Flask, request, jsonify
import joblib
import pandas as pd
import numpy as np
import os

app = Flask(__name__)

# Load models
MACRO_MODEL_PATH = 'models/macro_model.pkl'
CLUSTER_MODEL_PATH = 'models/cluster_model.pkl'

macro_model = None
cluster_model = None

if os.path.exists(MACRO_MODEL_PATH) and os.path.exists(CLUSTER_MODEL_PATH):
    macro_model = joblib.load(MACRO_MODEL_PATH)
    cluster_model = joblib.load(CLUSTER_MODEL_PATH)
    print("Models loaded successfully.")
else:
    print("Warning: Models not found. Using Fallback mode.")

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "ok", "service": "diet-recommendation-ml", "models_loaded": macro_model is not None})

@app.route('/predict/macros', methods=['POST'])
def predict_macros():
    """
    Expects JSON: { "age": 25, "bmi": 24.5, "activity_level": 3, "goal": 0, "target_calories": 2000 }
    """
    if macro_model is None:
        return jsonify({"error": "Model not loaded"}), 500
        
    try:
        data = request.json
        
        # Prepare feature vector: ['age', 'bmi', 'activity_level', 'goal']
        features = pd.DataFrame([{
            'age': data['age'],
            'bmi': data['bmi'],
            'activity_level': data['activity_level'],
            'goal': data['goal']
        }])
        
        # Predict macro class
        macro_class = macro_model.predict(features)[0]
        
        target_cal = data.get('target_calories', 2000)
        
        # Determine ratios based on class
        # 0: Balanced (30/40/30)
        # 1: Low Carb / High Protein (40/20/40)
        # 2: High Carb / Low Fat (25/55/20)
        if macro_class == 0:
            p_pct, c_pct, f_pct = 0.30, 0.40, 0.30
        elif macro_class == 1:
            p_pct, c_pct, f_pct = 0.40, 0.20, 0.40
        else:
            p_pct, c_pct, f_pct = 0.25, 0.55, 0.20
            
        # 1g Protein = 4 kcal, 1g Carb = 4 kcal, 1g Fat = 9 kcal
        protein_g = (target_cal * p_pct) / 4
        carbs_g = (target_cal * c_pct) / 4
        fat_g = (target_cal * f_pct) / 9
        
        # Also predict user cluster
        cluster = int(cluster_model.predict(features)[0])
        
        return jsonify({
            "target_calories": target_cal,
            "macro_class": int(macro_class),
            "cluster": cluster,
            "macros": {
                "protein_g": round(protein_g, 1),
                "carbs_g": round(carbs_g, 1),
                "fat_g": round(fat_g, 1),
                "percentages": {
                    "protein": p_pct * 100,
                    "carbs": c_pct * 100,
                    "fat": f_pct * 100
                }
            }
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 400

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=True)
