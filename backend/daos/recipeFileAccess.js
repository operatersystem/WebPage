import fs from "fs";

const recipeFilePath = "files/recipes.json";
const submissionFilePath = "files/submissions.json";

function readRecipes() {
    const recipeBuffer = fs.readFileSync(recipeFilePath);
    return JSON.parse(recipeBuffer.toString());
}

function readSubmissions() {
    let submissionBuffer;
    try {
        submissionBuffer = fs.readFileSync(submissionFilePath);
    } catch (error) {
        if (error.code === "ENOENT") {
            return [];
        }
        throw error;
    }

    const submissions = JSON.parse(submissionBuffer.toString());
    if (!Array.isArray(submissions)) {
        throw new TypeError("Submissions file must contain a JSON array.");
    }
    return submissions;
}

function writeSubmissions(submissionList) {
    const jsonString = JSON.stringify(submissionList);
    fs.writeFileSync(submissionFilePath, jsonString);
}

export {
    readRecipes,
    readSubmissions,
    writeSubmissions
};
