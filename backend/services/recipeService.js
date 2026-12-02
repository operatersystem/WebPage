import { readRecipes } from "../daos/recipeFileAccess.js";

function getRecipeList() {
    return readRecipes();
}

function getRecipe(id) {
    const recipes = readRecipes();

    for (const recipe of recipes) {
        if (recipe.id === id) {
            return recipe;
        }
    }

    return undefined;
}

export {
    getRecipeList,
    getRecipe
};