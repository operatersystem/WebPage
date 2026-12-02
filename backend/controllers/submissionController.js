import {
    validateSubmission,
    createSubmission
} from "../services/submissionService.js";

function createSubmissionAPI(req, res) {
    try {
        const validationMessage = validateSubmission(req.body);

        if (validationMessage !== "") {
            res.status(400).json({
                message: validationMessage
            });
            return;
        }

        const submission = createSubmission(req.body);

        res.status(201).json({
            message: "Your recipe was submitted successfully.",
            submissionId: submission.id
        });
    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Unable to save your recipe. Please try again."
        });
    }
}

export {
    createSubmissionAPI
};