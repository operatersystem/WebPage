import {
    readRecipes,
    readSubmissions
} from "./daos/recipeFileAccess.js";

const recipes = readRecipes();
const submissions = readSubmissions();

console.log("Recipe count:", recipes.length);

for (const recipe of recipes) {
    console.log(recipe.id, recipe.title);
}

console.log("Submission count:", submissions.length);