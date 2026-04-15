const express = require('express');
const Router = express.Router();
const{createRecipe, getAllRecipe, getRecipeById, updateRecipe, deleteRecipe} = require('../controllers/recipeController');
const auth = require('../middleware/authMiddleware')

Router.post('/', auth, createRecipe);
Router.get('/', getAllRecipe);
Router.get('/:id', getRecipeById);
Router.put('/:id', auth, updateRecipe);
Router.delete('/:id', auth, deleteRecipe);

module.exports = Router