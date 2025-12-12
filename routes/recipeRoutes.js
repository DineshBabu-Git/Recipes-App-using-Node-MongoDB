
const express = require('express');
const router = express.Router();
const controller = require('../controllers/recipeController');
const { body, param } = require('express-validator');
const validateRequest = require('../middleware/validateRequest');

// Validation rules
const recipeValidation = [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('ingredients').optional().isArray().withMessage('Ingredients must be an array'),
    body('steps').optional().isArray().withMessage('Steps must be an array'),
    validateRequest
];

router.post('/', recipeValidation, controller.createRecipe);
router.get('/', controller.getAllRecipes);
router.get('/:id', param('id').isMongoId().withMessage('Invalid ID'), validateRequest, controller.getRecipeById);
router.put('/:id', param('id').isMongoId().withMessage('Invalid ID'), recipeValidation, controller.updateRecipe);
router.delete('/:id', param('id').isMongoId().withMessage('Invalid ID'), validateRequest, controller.deleteRecipe);

module.exports = router;