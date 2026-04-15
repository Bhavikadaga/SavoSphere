const mongoose = require('mongoose')

const recipeSchema = mongoose.Schema({
    title: {type: String, required: true},
    description: {type: String, required: true},
    ingredients: {veggies:[String],
                  spices:[String],
                  dairy:[String],
                  other:[String]
    },
    instruction: {type: String, required: true},
    image: {type: String, required: true},
    category: {type: String, required: true},
    cookingtime: {type: String, required: true},
    difficulty: {type: String, 
                 enum: ['Easy', 'Medium', 'Hard'],
                 required: true },
    createdBy: {type: mongoose.Schema.Types.ObjectId,
                ref: 'User',
                required: true}
}, {timestamps: true})

module.exports = mongoose.model('Recipe', recipeSchema);