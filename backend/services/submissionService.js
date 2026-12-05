import {
    readSubmissions,
    writeSubmissions
} from "../daos/recipeFileAccess.js";

function validateSubmission(data) {
    if (!data) {
        return "Recipe submission data is required.";
    }

    if (typeof data.submitterName !== "string" ||
        data.submitterName.trim().length < 2) {
        return "Your name must contain at least 2 characters.";
    }

    if (typeof data.submitterEmail !== "string") {
        return "Enter your email address.";
    }

    const email = data.submitterEmail.trim();
    const atPosition = email.indexOf("@");

    if (atPosition <= 0 ||
        atPosition === email.length - 1 ||
        email.indexOf("@", atPosition + 1) !== -1 ||
        email.includes(" ") ||
        email.includes("\t") ||
        email.includes("\r") ||
        email.includes("\n") ||
        email.includes("\f")) {
        return "Enter a valid email address.";
    }

    if (typeof data.recipeTitle !== "string" ||
        data.recipeTitle.trim().length < 3) {
        return "Recipe title must contain at least 3 characters.";
    }

    const categories = [
        "Breakfast",
        "Lunch",
        "Dinner",
        "Dessert",
        "Other"
    ];

    if (!categories.includes(data.category)) {
        return "Choose a valid recipe category.";
    }

    if (typeof data.ingredients !== "string" ||
        data.ingredients.trim().length < 10) {
        return "Ingredients must contain at least 10 characters.";
    }

    if (typeof data.directions !== "string" ||
        data.directions.trim().length < 20) {
        return "Directions must contain at least 20 characters.";
    }

    return "";
}

function createSubmission(data) {
    const submissions = readSubmissions();

    let newId = 1;

    for (const submission of submissions) {
        if (submission.id >= newId) {
            newId = submission.id + 1;
        }
    }

    const newSubmission = {
        id: newId,
        submitterName: data.submitterName.trim(),
        submitterEmail: data.submitterEmail.trim(),
        recipeTitle: data.recipeTitle.trim(),
        category: data.category,
        ingredients: data.ingredients.trim(),
        directions: data.directions.trim()
    };

    submissions.push(newSubmission);
    writeSubmissions(submissions);

    return newSubmission;
}

export {
    validateSubmission,
    createSubmission
};