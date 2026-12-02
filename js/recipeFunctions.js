const recipeApiUrl = "http://chronos.cs.elon.edu/akaufman3/api";

document.addEventListener("DOMContentLoaded", loadHomeRecipes);
document.addEventListener("DOMContentLoaded", loadRecipeDetails);

async function loadHomeRecipes() {
    const recipeContainer = document.getElementById("recipe-list");

    if (!recipeContainer) {
        return;
    }

    recipeContainer.textContent = "Loading recipes...";

    try {
        const response = await fetch(recipeApiUrl + "/recipes");

        if (response.status !== 200) {
            recipeContainer.textContent =
                "Unable to load recipes. Please try again later.";
            return;
        }

        const recipes = await response.json();

        recipeContainer.innerHTML = "";

        for (const recipe of recipes) {
            const recipeCard = buildRecipeCard(recipe);
            recipeContainer.append(recipeCard);
        }
    } catch (error) {
        console.log(error);
        recipeContainer.textContent =
            "Unable to connect to the recipe server. Please try again later.";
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

async function loadRecipeDetails() {
    const recipeContainer = document.querySelector("main");

    if (!recipeContainer) {
        return;
    }

    let recipeId;

    if (recipeContainer.id === "recipe-1") {
        recipeId = 1;
    } else if (recipeContainer.id === "recipe-2") {
        recipeId = 2;
    } else if (recipeContainer.id === "recipe-3") {
        recipeId = 3;
    } else {
        return;
    }

    recipeContainer.textContent = "Loading recipe...";

    try {
        const response = await fetch(
            recipeApiUrl + "/recipe/" + recipeId
        );

        if (response.status === 404) {
            recipeContainer.textContent = "Recipe not found.";
            return;
        }

        if (response.status !== 200) {
            recipeContainer.textContent =
                "Unable to load this recipe. Please try again later.";
            return;
        }

        const recipe = await response.json();
        buildRecipeDetails(recipe, recipeContainer);
    } catch (error) {
        console.log(error);
        recipeContainer.textContent =
            "Unable to connect to the recipe server. Please try again later.";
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