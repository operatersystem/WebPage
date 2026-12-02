/*
Right now, my website stores mock recipe data in recipeData.js. My frontend JavaScript reads this data and dynamically
creates my homepage recipe cards and each recipe's content using DOM manipulation. In the future, my recipes will be
kept in the backend. When someone accesses my site, the frontend will make a GET request to my API for the recipe list,
or an individual recipe. The backend will then return the JSON data, and my frontend JavaScript will then use that data
to make the HTML elements that display the recipes.

Considering CRUD for the future, my API will use POST to create the recipe, GET to read the recipes, PUT to update a
recipe, and DELETE to remove a recipe. GET will return either a list of recipes or one recipe. POST and PUT will
return the created or updated recipe, and DELETE will return the JSON data containing the deleted recipe's ID.

Author: Alex Kaufman
Date: 10/26/26
*/


const recipeList = [
    {
        "id": 1,
        "title": "Chicken Shawarma",
        "cardDescription": "Seasoned chicken served with a Mediterranean salad and homemade tzatziki.",
        "description": "Spiced chicken thighs served with a cucumber salad and homemade tzatziki.",
        "page": "shawarma.html",
        "image": "images/shawarma-finished.jpg",
        "imageAlt": "Finished chicken shawarma with salad and tzatziki",

        "ingredientGroups": [
            {
                "heading": "Chicken and marinade",
                "items": [
                    "About 2.2 lb boneless, skinless chicken thighs",
                    "3 1/2 tablespoons olive oil",
                    "Juice of 1 large lemon",
                    "5 garlic cloves, minced",
                    "2 1/4 teaspoons ground cumin",
                    "2 1/4 teaspoons paprika",
                    "1 1/4 teaspoons ground coriander",
                    "1 1/4 teaspoons turmeric",
                    "1 1/4 teaspoons salt",
                    "1/2 teaspoon black pepper",
                    "1/2 teaspoon cinnamon",
                    "1/4 teaspoon cayenne pepper, optional"
                ]
            },
            {
                "heading": "Tzatziki",
                "items": [
                    "1 cup plain Greek yogurt",
                    "1/2 cucumber, grated and squeezed dry",
                    "1 garlic clove, minced",
                    "1 tablespoon lemon juice",
                    "1 tablespoon olive oil",
                    "Fresh dill, salt, and pepper to taste"
                ]
            },
            {
                "heading": "Salad and serving",
                "items": [
                    "1 cucumber, chopped",
                    "2 tomatoes, chopped",
                    "1/2 red onion, diced",
                    "Red olives",
                    "Feta cheese",
                    "Fresh parsley and dill",
                    "Lemon juice and olive oil",
                    "Pita bread, optional"
                ]
            }
        ],

        "directions": [
            {
                "title": "Marinate the chicken",
                "text": "Mix the olive oil, lemon juice, garlic, and spices. Coat the whole chicken thighs in the marinade. Cover and refrigerate for 4 to 8 hours.",
                "image": "images/shawarma-marinade.jpg",
                "imageAlt": "Chicken thighs coated in shawarma marinade"
            },
            {
                "title": "Make the tzatziki",
                "text": "Grate the cucumber and squeeze out its extra water. Mix it with the Greek yogurt, garlic, lemon juice, olive oil, and dill. Add salt and pepper to taste, then refrigerate until serving.",
                "image": "images/shawarma-sauce.jpg",
                "imageAlt": "Bowl of homemade tzatziki sauce"
            },
            {
                "title": "Prepare the salad",
                "text": "Combine the cucumber, tomatoes, red onion, olives, feta, parsley, and dill. Toss with a little lemon juice and olive oil.",
                "image": "images/shawarma-salad.jpg",
                "imageAlt": "Cucumber, tomato, olive, and feta salad"
            },
            {
                "title": "Cook and serve",
                "text": "Heat the oven to 425F. Place the thighs on a baking sheet and cook for about 22 to 28 minutes, until the thickest part reaches at least 165F. Broil for 2 to 4 minutes for browned edges. Rest for 5 minutes, slice, and serve with the salad, tzatziki, and pita if desired.",
                "image": "images/shawarma-finished.jpg",
                "imageAlt": "Cooked shawarma chicken dish"
            }
        ]
    },

    {
        "id": 2,
        "title": "Chopped Cheese",
        "cardDescription": "A toasted sandwich with chopped ground beef, peppers, onions, and melted provolone.",
        "description": "Chopped beef, peppers, onions, and melted provolone on toasted bread.",
        "page": "chopped-cheese.html",
        "image": "images/chopped-finished.jpeg",
        "imageAlt": "Finished chopped cheese sandwich on toasted bread",

        "ingredientGroups": [
            {
                "heading": "",
                "items": [
                    "1 lb ground beef",
                    "2 sandwich rolls",
                    "1 bell pepper, sliced",
                    "1 onion, chopped",
                    "2 garlic cloves, minced",
                    "4 slices provolone cheese",
                    "1 to 2 teaspoons beef tallow",
                    "Salt, black pepper, and paprika to taste"
                ]
            }
        ],

        "directions": [
            {
                "title": "Cook the peppers and onions",
                "text": "Heat a stainless steel pan over medium-high heat. Add the beef tallow, then cook the peppers and onions for 4 to 6 minutes. Add the garlic and stir for another 30 to 60 seconds.",
                "image": "images/chopped-veggies.jpeg",
                "imageAlt": "Peppers and onions cooking in a pan"
            },
            {
                "title": "Brown and chop the beef",
                "text": "Add the ground beef to the pan. If the pan is mostly dry, add a little more tallow first. Let the beef brown for 1 to 2 minutes, then season it with salt, pepper, and paprika. Chop the beef into small pieces and mix it with the vegetables. Cook until the beef reaches 160F.",
                "image": "images/chopped-beef.jpeg",
                "imageAlt": "Ground beef chopped and mixed with cooked peppers and onions"
            },
            {
                "title": "Melt the cheese",
                "text": "Divide the beef mixture into two portions in the pan. Place two slices of provolone over each portion. Cover the pan for about 20 to 30 seconds, until the cheese melts.",
                "image": "images/chopped-combine.jpeg",
                "imageAlt": "Provolone melting over chopped beef"
            },
            {
                "title": "Toast and assemble",
                "text": "Toast the cut sides of the rolls in the pan. Transfer a portion of the cheesy beef to each roll and serve warm.",
                "image": "images/chopped-finished.jpeg",
                "imageAlt": "Cheesy chopped beef being added to toasted rolls"
            }
        ]
    },

    {
        "id": 3,
        "title": "Grilled Chicken Vodka Pasta",
        "cardDescription": "Grilled chicken and pasta tossed in a vodka sauce.",
        "description": "Grilled chicken served over pasta in a creamy vodka sauce.",
        "page": "vodka-pasta.html",
        "image": "images/vodka-finished.jpeg",
        "imageAlt": "Finished chicken vodka pasta with Parmesan and basil",

        "ingredientGroups": [
            {
                "heading": "Chicken",
                "items": [
                    "1 lb boneless, skinless chicken breasts",
                    "1 tablespoon olive oil",
                    "2 garlic cloves, minced",
                    "1 teaspoon dried oregano",
                    "Salt and black pepper to taste"
                ]
            },
            {
                "heading": "Pasta and sauce",
                "items": [
                    "12 oz rigatoni or another pasta",
                    "1 tablespoon olive oil",
                    "1 small onion, diced",
                    "2 garlic cloves, minced",
                    "1/2 cup tomato paste",
                    "1/4 cup vodka",
                    "3/4 cup heavy cream",
                    "1/2 cup grated Parmesan cheese",
                    "1/4 teaspoon red pepper flakes, optional",
                    "Fresh basil for serving"
                ]
            }
        ],

        "directions": [
            {
                "title": "Season the chicken",
                "text": "Coat the chicken with olive oil, garlic, oregano, salt, and pepper. Set it aside while preparing the pasta ingredients.",
                "image": "images/vodka-seasoned.jpeg",
                "imageAlt": "Chicken seasoned with garlic and oregano"
            },
            {
                "title": "Grill the chicken and boil the pasta",
                "text": "Grill the chicken until the thickest part reaches 165F. Let it rest before slicing. Meanwhile, boil the pasta according to the package directions. Save about 1 cup of pasta water before draining.",
                "image": "images/vodka-grilled.jpeg",
                "imageAlt": "Grilled chicken"
            },
            {
                "title": "Make the vodka sauce",
                "text": "Heat the olive oil in a pan. Cook the onion until softened, then add the garlic. Stir in the tomato paste and cook until it darkens slightly. Add the vodka and let it simmer for a few minutes. Lower the heat and stir in the cream and red pepper flakes.",
                "image": "images/vodka-sauce.jpeg",
                "imageAlt": "Creamy vodka sauce cooking in a pan"
            },
            {
                "title": "Combine and serve",
                "text": "Add the pasta and Parmesan to the sauce. Stir in a little reserved pasta water until the sauce coats the pasta. Place the sliced chicken on top and finish with fresh basil and more Parmesan.",
                "image": "images/vodka-finished.jpeg",
                "imageAlt": "Sliced grilled chicken being served over vodka pasta"
            }
        ]
    }
];