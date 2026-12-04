# Alex's Cookbook backend

This Node.js backend serves the cookbook's recipe catalog and accepts reader-submitted recipes. `app.js` starts Express on port `9007`, enables JSON body parsing and CORS, and registers the routes. The API reads the catalog and stores new submissions in a separate file.

## Folder layout

| Folder | Purpose |
| --- | --- |
| `controllers/` | Express handlers in `recipeController.js` and `submissionController.js`. They read request values, call services, and send JSON responses with the appropriate HTTP status. |
| `services/` | Application logic in `recipeService.js` and `submissionService.js`. The recipe service lists and looks up catalog entries. The submission service validates input, assigns IDs, and builds records for storage. |
| `daos/` | File access in `recipeFileAccess.js`. It reads and parses both JSON files and writes the submissions file. |
| `files/` | The recipe catalog in `recipes.json` and reader submissions in `submissions.json`. |
| `node_modules/` | Installed dependencies. `package.json` declares Express, body-parser, and CORS, and `package-lock.json` records resolved versions. |

The root-level `testFileAccess.js` script reads both files through the DAO and logs the record counts and each recipe's ID and title.

## Request flow

- **`GET /`** is handled directly in `app.js` and returns a JSON message confirming the server is running.
- **`GET /recipes`** calls `getRecipeListAPI` in the recipe controller. The handler calls `getRecipeList` in the recipe service, which calls `readRecipes` in the DAO. The controller returns the full parsed recipe array as JSON.
- **`GET /recipe/:id`** calls `getRecipeAPI` in the recipe controller. The handler converts `req.params.id` to a number and passes it to `getRecipe`. The service reads the catalog through the same DAO and finds a record whose ID strictly equals that number. The controller returns the record or a `404` JSON response.
- **`POST /submission`** calls `createSubmissionAPI` in the submission controller. The handler passes the parsed JSON body to `validateSubmission` and returns `400` with the first validation message if a check fails. For valid input, it calls `createSubmission`, which reads and updates the submissions array through the DAO. After the write succeeds, the controller returns `201` with a confirmation message and `submissionId`.

The recipe and submission controllers log exceptions they catch and return a route-specific `500` JSON response.

## File storage

- **`files/recipes.json`** is a JSON array of catalog entries with numeric IDs, titles, card and detail descriptions, page and image paths, image alt text, ingredient groups, and directions. The recipe endpoints read this file on each request.
- **`files/submissions.json`** is a separate JSON array. Each record includes a numeric `id`, `submitterName`, `submitterEmail`, `recipeTitle`, `category`, `ingredients`, and `directions`. The service checks required fields, minimum lengths, basic email format, and the allowed categories. It trims the free-text fields, assigns an ID of `1` for an empty array or one above the highest existing ID, and appends the record. The DAO serializes and rewrites the entire submissions array. A successful submission writes only to this file.

The DAO uses synchronous Node.js file operations. Its paths are relative to the process's working directory, so run `node app.js` or `node testFileAccess.js` from the backend folder.

## Guidelines for changes

- Prioritize changes that fix bugs or improve the website.
- Preserve the existing API routes, HTTP status codes, and JSON fields the frontend relies on.
- If a proposed change affects that contract, explain what the frontend would need to change and ask the user for approval before implementing it.
