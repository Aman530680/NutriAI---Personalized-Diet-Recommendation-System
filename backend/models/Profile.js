const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    age: { type: Number, required: true },
    gender: { type: String, enum: ['male', 'female', 'other'], required: true },
    height: { type: Number, required: true },
    weight: { type: Number, required: true },
    activityLevel: { type: Number, required: true },
    fitnessGoal: { type: String, enum: ['loss', 'maintain', 'gain'], required: true },
    allergies: { type: [String], default: [] },
    dietaryPreferences: { type: [String], default: [] },
    cuisinePreference: {
        type: String,
        enum: ['indian-north', 'indian-south', 'indian-east', 'indian-west', 'italian', 'chinese', 'mexican', 'american', 'asian', 'mediterranean', 'other'],
        default: 'indian-north'
    },
    dislikedFoods: { type: [String], default: [] },
    favoriteIngredients: { type: [String], default: [] },
    spiceLevel: {
        type: String,
        enum: ['mild', 'medium', 'spicy', 'very spicy'],
        default: 'medium'
    },
    bmr: { type: Number },
    tdee: { type: Number },
    targetCalories: { type: Number },
    macroRatio: { type: Object, default: {} },
    cluster: { type: Number }
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
        transform(doc, ret) {
            delete ret.__v;
            ret.id = ret._id.toString();
        }
    }
});

module.exports = mongoose.model('Profile', profileSchema);
