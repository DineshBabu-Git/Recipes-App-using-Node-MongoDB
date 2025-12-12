
const mongoose = require('mongoose');

const ingredientSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    quantity: { type: String, trim: true }
});

const recipeSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true },
        description: { type: String, trim: true },
        ingredients: { type: [ingredientSchema], default: [] },
        steps: { type: [String], default: [] },
        servings: { type: Number, min: 1 },
        prepTimeMinutes: { type: Number, min: 0 },
        cookTimeMinutes: { type: Number, min: 0 },
        tags: { type: [String], default: [] }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Recipe', recipeSchema);