
const Recipe = require('../models/Recipe');

// Create a new recipe
exports.createRecipe = async (req, res, next) => {
    try {
        const recipe = new Recipe(req.body);
        const saved = await recipe.save();
        res.status(201).json({ success: true, data: saved });
    } catch (err) {
        next(err);
    }
};

// Get all recipes
exports.getAllRecipes = async (req, res, next) => {
    try {
        const recipes = await Recipe.find().sort({ createdAt: -1 });
        res.json({ success: true, count: recipes.length, data: recipes });
    } catch (err) {
        next(err);
    }
};

// Get recipe by ID
exports.getRecipeById = async (req, res, next) => {
    try {
        const recipe = await Recipe.findById(req.params.id);
        if (!recipe) return res.status(404).json({ success: false, message: 'Recipe not found' });
        res.json({ success: true, data: recipe });
    } catch (err) {
        next(err);
    }
};

// Update recipe by ID
exports.updateRecipe = async (req, res, next) => {
    try {
        const updated = await Recipe.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!updated) return res.status(404).json({ success: false, message: 'Recipe not found' });
        res.json({ success: true, data: updated });
    } catch (err) {
        next(err);
    }
};

// Delete recipe by ID
exports.deleteRecipe = async (req, res, next) => {
    try {
        const deleted = await Recipe.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ success: false, message: 'Recipe not found' });
        res.json({ success: true, message: 'Recipe deleted' });
    } catch (err) {
        next(err);
    }
};