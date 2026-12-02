import {
    getRecipeList,
    getRecipe
} from "../services/recipeService.js";

function getRecipeListAPI(req, res) {
    try {
        const recipes = getRecipeList();
        res.json(recipes);
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Unable to load recipes."
        });
    }
}

function getRecipeAPI(req, res) {
    try {
        const recipeId = Number(req.params.id);
        const recipe = getRecipe(recipeId);

        if (recipe) {
            res.json(recipe);
        } else {
            res.status(404).json({
                message: "Recipe not found."
            });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Unable to load this recipe."
        });
    }
}

export {
    getRecipeListAPI,
    getRecipeAPI
};