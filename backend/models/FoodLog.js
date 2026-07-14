const mongoose = require('mongoose');

const foodLogSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    date: { type: Date, default: Date.now },
    mealType: { type: String, enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack'] },
    foodItem: { type: String, required: true },
    calories: { type: Number, required: true },
    macros: { type: Object, default: {} }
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

module.exports = mongoose.model('FoodLog', foodLogSchema);
