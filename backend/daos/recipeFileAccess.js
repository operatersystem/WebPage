import fs from "fs";

const recipeFilePath = "files/recipes.json";
const submissionFilePath = "files/submissions.json";

function readRecipes() {
    const recipeBuffer = fs.readFileSync(recipeFilePath);
    return JSON.parse(recipeBuffer.toString());
}

function readSubmissions() {
    const submissionBuffer = fs.readFileSync(submissionFilePath);
    return JSON.parse(submissionBuffer.toString());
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