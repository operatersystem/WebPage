document.addEventListener("DOMContentLoaded", loadHomeRecipes);
document.addEventListener("DOMContentLoaded", loadRecipeDetails);


function loadHomeRecipes() {
    const recipeContainer = document.getElementById("recipe-list");

    if (recipeContainer) {
        recipeContainer.innerHTML = "";

        for (const recipe of recipeList) {
            const recipeCard = buildRecipeCard(recipe);
            recipeContainer.append(recipeCard);
        }
    }
}

function buildRecipeCard(recipe) {
    const recipeCard = document.createElement("div");
    recipeCard.className = "recipe-card";

    addTextElement("h3", recipe.title, recipeCard);
    addTextElement("p", recipe.cardDescription, recipeCard);

    const recipeLink = document.createElement("a");
    recipeLink.setAttribute("href", recipe.page);
    recipeLink.textContent = "View recipe";
    recipeCard.append(recipeLink);

    return recipeCard;
}


function loadRecipeDetails() {
    for (const recipe of recipeList) {
        const recipeContainer =
            document.getElementById("recipe-" + recipe.id);

        if (recipeContainer) {
            buildRecipeDetails(recipe, recipeContainer);
        }
    }
}


function buildRecipeDetails(recipe, recipeContainer) {
    recipeContainer.innerHTML = "";

    addTextElement("h2", recipe.title, recipeContainer);
    addTextElement("p", recipe.description, recipeContainer);

    const recipeImage = buildRecipeImage(
        recipe.image,
        recipe.imageAlt
    );
    recipeContainer.append(recipeImage);

    const ingredientsSection = buildIngredients(recipe);
    recipeContainer.append(ingredientsSection);

    const directionsSection = buildDirections(recipe);
    recipeContainer.append(directionsSection);

    const backParagraph = document.createElement("p");

    const backLink = document.createElement("a");
    backLink.setAttribute("href", "index.html");
    backLink.textContent = "Back to recipes";

    backParagraph.append(backLink);
    recipeContainer.append(backParagraph);
}


function addTextElement(tagName, content, parentElement) {
    const newElement = document.createElement(tagName);
    newElement.textContent = content;
    parentElement.append(newElement);
}


function buildRecipeImage(imageSource, imageAlt) {
    const image = document.createElement("img");
    image.className = "recipe-image";
    image.setAttribute("src", imageSource);
    image.setAttribute("alt", imageAlt);

    return image;
}


function buildIngredients(recipe) {
    const ingredientsSection = document.createElement("section");
    addTextElement("h3", "Ingredients", ingredientsSection);

    for (const group of recipe.ingredientGroups) {
        if (group.heading !== "") {
            addTextElement("h4", group.heading, ingredientsSection);
        }

        const ingredientList = document.createElement("ul");

        for (const ingredient of group.items) {
            addTextElement("li", ingredient, ingredientList);
        }

        ingredientsSection.append(ingredientList);
    }

    return ingredientsSection;
}


function buildDirections(recipe) {
    const directionsSection = document.createElement("section");
    addTextElement("h3", "Directions", directionsSection);

    const directionList = document.createElement("ol");

    for (const step of recipe.directions) {
        const directionItem = document.createElement("li");

        addTextElement("h4", step.title, directionItem);
        addTextElement("p", step.text, directionItem);

        const stepImage = buildRecipeImage(
            step.image,
            step.imageAlt
        );
        directionItem.append(stepImage);

        directionList.append(directionItem);
    }

    directionsSection.append(directionList);

    return directionsSection;
}