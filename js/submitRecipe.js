document.addEventListener("DOMContentLoaded", setupRecipeForm);

function setupRecipeForm() {
    const recipeForm = document.getElementById("recipe-form");
    recipeForm.addEventListener("submit", handleRecipeSubmit);
}

async function handleRecipeSubmit(event) {
    event.preventDefault();

    const form = document.getElementById("recipe-form");
    const formMessage = document.getElementById("form-message");
    const submitButton = form.querySelector("button[type='submit']");

    formMessage.textContent = "";

    if (!validateRecipeForm()) {
        formMessage.style.color = "#a12622";
        formMessage.textContent =
            "Please correct the fields marked below.";
        return;
    }

    const submission = {
        submitterName:
            document.getElementById("submitter-name").value.trim(),
        submitterEmail:
            document.getElementById("submitter-email").value.trim(),
        recipeTitle:
            document.getElementById("recipe-title").value.trim(),
        category:
        document.getElementById("recipe-category").value,
        ingredients:
            document.getElementById("recipe-ingredients").value.trim(),
        directions:
            document.getElementById("recipe-directions").value.trim()
    };

    submitButton.disabled = true;
    formMessage.style.color = "#302f29";
    formMessage.textContent = "Submitting your recipe...";

    try {
        const response = await fetch(
            "http://chronos.cs.elon.edu/akaufman3/api/submission",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(submission)
            }
        );

        const result = await response.json();

        if (response.status === 201) {
            formMessage.style.color = "#274b39";
            formMessage.textContent = result.message;
            form.reset();
        } else {
            formMessage.style.color = "#a12622";
            formMessage.textContent = result.message;
        }
    } catch (error) {
        console.log(error);
        formMessage.style.color = "#a12622";
        formMessage.textContent =
            "Unable to confirm your submission. Please try again later.";
    } finally {
        submitButton.disabled = false;
    }
}

function validateRecipeForm() {
    const nameInput = document.getElementById("submitter-name");
    const emailInput = document.getElementById("submitter-email");
    const titleInput = document.getElementById("recipe-title");
    const categoryInput = document.getElementById("recipe-category");
    const ingredientsInput =
        document.getElementById("recipe-ingredients");
    const directionsInput =
        document.getElementById("recipe-directions");


    const errorMessages = document.getElementsByClassName("field-error");

    for (const message of errorMessages) {
        message.textContent = "";
    }

    const formFields = [
        nameInput,
        emailInput,
        titleInput,
        categoryInput,
        ingredientsInput,
        directionsInput
    ];

    for (const field of formFields) {
        field.classList.remove("input-error");
        field.setAttribute("aria-invalid", "false");
    }

    let isValid = true;

    if (nameInput.value.trim().length < 2) {
        showFieldError(
            nameInput,
            "name-error",
            "Enter your name using at least 2 characters."
        );
        isValid = false;
    }

    if (emailInput.value.trim() === "") {
        showFieldError(
            emailInput,
            "email-error",
            "Enter your email address."
        );
        isValid = false;
    } else if (emailInput.validity.typeMismatch) {
        showFieldError(
            emailInput,
            "email-error",
            "Enter a valid email address, such as alex@example.com."
        );
        isValid = false;
    }

    if (titleInput.value.trim().length < 3) {
        showFieldError(
            titleInput,
            "title-error",
            "Enter a recipe title using at least 3 characters."
        );
        isValid = false;
    }

    if (categoryInput.value === "") {
        showFieldError(
            categoryInput,
            "category-error",
            "Choose a recipe category."
        );
        isValid = false;
    }

    if (ingredientsInput.value.trim().length < 10) {
        showFieldError(
            ingredientsInput,
            "ingredients-error",
            "List your ingredients using at least 10 characters."
        );
        isValid = false;
    }

    if (directionsInput.value.trim().length < 20) {
        showFieldError(
            directionsInput,
            "directions-error",
            "Explain your directions using at least 20 characters."
        );
        isValid = false;
    }

    if (!isValid) {
        const firstInvalidField = document.querySelector(".input-error");
        firstInvalidField.focus();
    }

    return isValid;
}

function showFieldError(inputElement, messageId, message) {
    const errorMessage = document.getElementById(messageId);
    errorMessage.textContent = message;

    inputElement.classList.add("input-error");
    inputElement.setAttribute("aria-invalid", "true");
}