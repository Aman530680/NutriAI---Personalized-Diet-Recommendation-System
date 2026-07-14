const mongoose = require('mongoose');

const mealPlanSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    date: { type: Date, default: Date.now },
    targetCalories: { type: Number },
    cuisine: { type: String, default: 'indian-north' },
    meals: { type: Array, default: [] },
    nutrients: { type: Object, default: {} }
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

module.exports = mongoose.model('MealPlan', mealPlanSchema);
