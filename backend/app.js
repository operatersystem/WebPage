import express from "express";
import bodyParser from "body-parser";
import cors from "cors";

import {
    getRecipeListAPI,
    getRecipeAPI
} from "./controllers/recipeController.js";

import {
    createSubmissionAPI
} from "./controllers/submissionController.js";

const myApp = express();
const port = 9007;

myApp.use(bodyParser.json());
myApp.use(cors());

myApp.get("/", testServer);
myApp.get("/recipes", getRecipeListAPI);
myApp.get("/recipe/:id", getRecipeAPI);

myApp.post("/submission", createSubmissionAPI);

function testServer(req, res) {
    res.json({
        message: "Alex's Cookbook backend is running"
    });
}

myApp.listen(port, onServerStartup);

function onServerStartup() {
    console.log("Cookbook backend started on port " + port);
}