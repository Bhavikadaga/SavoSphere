const Recipe = require('../models/recipe')

const createRecipe = async(req, res)=>{
    try{
        const {title, description, ingredients, instruction, image, category, cookingtime, difficulty} = req.body;

        const recipe = await Recipe.create({title,
                                            description,
                                            ingredients,
                                            instruction,
                                            image,
                                            category,
                                            cookingtime,
                                            difficulty,
                                            createdBy: req.user.id
                                        });

        res.status(201).json({
            message: 'Recipe created successfully',
            recipe
        });
    } catch(error){
        return res.status(500).json({message: error.message});
    }
}

const getAllRecipe = async(req, res)=>{
    try{
        const recipes = await Recipe.find().populate('createdBy', 'name email')

        res.status(200).json({
            message:"got all Recipies sucesfully",
            recipes
        })
    }catch(error){
        res.status(500).json({message:error.message})
    }
}

const getRecipeById = async(req, res) =>{
    try{
        const { id } = req.params;
        const recipe = await Recipe.findById(id).populate('createdBy', 'name email');
        if(!recipe){
            return res.status(401).json({message: "Recipe not found"})
        }
        res.status(200).json({recipe})
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
}

const updateRecipe = async(req, res) =>{
    console.log('UPDATE ROUTE HIT!');
    try{
        const {id} = req.params
        const recipe = await Recipe.findById(id)
        if(!recipe){
            return res.status(404).json({message:'Recipe not found'})
        }
        console.log('Recipe createdBy:', recipe.createdBy); 
        console.log('Logged in user:', req.user.id);  
        console.log('Are they equal?', recipe.createdBy.toString() === req.user.id);
        if(recipe.createdBy.toString() !== req.user.id){
            return res.status(403).json({message:'you are not authourised to update this recipe'})
        }

        const updatedRecipe = await Recipe.findByIdAndUpdate(
            id, 
            req.body,
            {new: true}
        ).populate('createdBy', 'name email')

        res.status(200).json({
            message: 'recipe updated',
            recipe: updatedRecipe
        })

    }catch(error){
        return res.status(500).json({message: error.message})
    }
}

const deleteRecipe = async(req, res) =>{
    try{
        const {id} = req.params;
        const recipe = await Recipe.findById(id);

        if(!recipe){
            return res.status(404).json({message: 'No such recipe'})
        }
        if(recipe.createdBy.toString() !== req.user.id){
            return res.status(403).json({message: "You're not authorised"})
        }

        await Recipe.findByIdAndDelete(id);

        return res.status(200).json({message:'Recipe deleted succesfully'})
    }catch(error){
        return res.status(500).json({message:error.message})
    }
}

module.exports = {
    createRecipe,
    getAllRecipe,
    getRecipeById,
    updateRecipe,
    deleteRecipe
}