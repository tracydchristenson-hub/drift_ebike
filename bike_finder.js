
/* =========================================
   DRIFT E-BIKE EXPERIENCE FINDER
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // Bike information
    const bikes = {

        city: {
            name: "City Bike",
            category: "City E-Bike",
            price: 870,
            link: "city_bikes.html",
            image: "images/product-shot.webp",

            description:
                "The City Bike is ideal for riders of all experience levels. Its aluminum frame is lightweight and low-maintenance, and the flat handlebars provide great control on city streets.",

            specs: {
                battery: "Standard",
                frame: "Urban",
                handlebar: "Flat",
                tires: "City"
            },

            reasons: [
                "Recommended for shorter distance rides and city riding.",
                "Great for casual riding and beginning riders.",
                "Inexpensive and low maintenance."
            ]
        },

        commuter: {
            name: "Utility Bike",
            category: "Utility E-Bike",
            price: 1075,
            link: "utility_bikes.html",
            image: "images/speedometer.webp",

            description:
                "The Utility Bike is designed for carrying heavy loads. It is hard-wearing and provides good control on city streets, including slightly bumpy roads.",

            specs: {
                battery: "Standard",
                frame: "Cruiser",
                handlebar: "Flat",
                tires: "Creamwall"
            },

            reasons: [
                "Recommended for carrying heavy loads.",
                "Good for city commutes.",
                "Not recommended for rough terrain."
            ]
        },

        adventure: {
            name: "Adventure Mountain Bike",
            category: "Mountain E-Bike",
            price: 1200,
            link: "mountain_bikes.html",
            image: "images/tires.webp",

            description:
                "The Adventure Mountain Bike is built for adventure. Its carbon frame provides strength and flexibility over rough terrain, while trail tires provide extra grip and durability.",

            specs: {
                battery: "Standard",
                frame: "Sport",
                handlebar: "Riser",
                tires: "Trail"
            },

            reasons: [
                "Recommended for sport riding and rough terrain.",
                "Can handle longer rides.",
                "Not recommended for inexperienced riders or city riding."
            ]
        }

    };


    // Default selections
    const selections = {
        experience: "all",
        terrain: "city",
        purpose: "commute"
    };


    // Question groups
    const groups = document.querySelectorAll(
        "#choose-experience .finder-options"
    );


    // Result elements
    const resultElements = {
        image: document.getElementById("finder-bike-image"),
        category: document.getElementById("finder-category"),
        name: document.getElementById("finder-bike-name"),
        price: document.getElementById("finder-price"),
        description: document.getElementById("finder-description"),
        reasons: document.getElementById("finder-reasons"),
        battery: document.getElementById("finder-battery"),
        frame: document.getElementById("finder-frame"),
        handlebar: document.getElementById("finder-handlebar"),
        tires: document.getElementById("finder-tires"),
        viewButton: document.getElementById("finder-view-bike")
    };


    /* -----------------------------------------
       RECOMMENDATION SYSTEM
    ----------------------------------------- */

    function getRecommendation() {

        const scores = {
            city: 0,
            commuter: 0,
            adventure: 0
        };

        // Location & Terrain
        if (selections.terrain === "city") {
            scores.city += 3;
            scores.commuter += 3;
        }

        if (selections.terrain === "mountain") {
            scores.adventure += 5;
        }

        // Why do you ride?
        switch (selections.purpose) {

            case "commute":
                scores.city += 3;
                scores.commuter += 4;
                break;

            case "fun":
                scores.city += 3;
                scores.adventure += 2;
                break;

            case "cargo":
                scores.commuter += 6;
                break;

            case "race":
                scores.adventure += 6;
                break;
        }

        // Ride Experience
        switch (selections.experience) {

            case "leisure":
                scores.city += 3;
                scores.commuter += 1;
                break;

            case "work":
                scores.commuter += 3;
                scores.city += 2;
                break;

            case "racing":
                scores.adventure += 5;
                break;

            case "all":
                scores.city += 1;
                scores.commuter += 1;
                scores.adventure += 1;
                break;
        }

        // Find the highest score
        const winner = Object.keys(scores).reduce((best, bike) => {
            return scores[bike] > scores[best] ? bike : best;
        });

        return bikes[winner];
    }


    /* -----------------------------------------
       UPDATE RESULT
    ----------------------------------------- */

    function updateRecommendation() {

        const bike = getRecommendation();

        // Bike image
        resultElements.image.src = bike.image;
        resultElements.image.alt = bike.name;

        // Bike information
        resultElements.category.textContent = bike.category;
        resultElements.name.textContent = bike.name;
        resultElements.price.textContent =
            "$" + bike.price.toLocaleString("en-US");

        resultElements.description.textContent = bike.description;

        // Specs
        resultElements.battery.textContent = bike.specs.battery;
        resultElements.frame.textContent = bike.specs.frame;
        resultElements.handlebar.textContent = bike.specs.handlebar;
        resultElements.tires.textContent = bike.specs.tires;

        // Recommendation reasons
        resultElements.reasons.innerHTML = "";

        bike.reasons.forEach(reason => {
            const li = document.createElement("li");
            li.textContent = reason;
            resultElements.reasons.appendChild(li);
        });

        // View Bike link
        resultElements.viewButton.href = bike.link;
    }


    /* -----------------------------------------
       SELECT OPTIONS
    ----------------------------------------- */

    groups.forEach(group => {

        group.querySelectorAll(".finder-option").forEach(button => {

            button.addEventListener("click", () => {

                // Update active button
                group.querySelectorAll(".finder-option").forEach(option => {
                    option.classList.remove("active");
                });

                button.classList.add("active");

                // Save selection
                const groupName = group.dataset.group;
                const selectedValue = button.dataset.value;

                selections[groupName] = selectedValue;

                // Refresh recommendation
                updateRecommendation();
            });

        });

    });


    /* -----------------------------------------
       RESET BUTTON
    ----------------------------------------- */

    document.getElementById("finder-reset").addEventListener("click", () => {

        selections.experience = "all";
        selections.terrain = "city";
        selections.purpose = "commute";

        groups.forEach(group => {

            group.querySelectorAll(".finder-option").forEach(button => {
                button.classList.remove("active");
            });

            let defaultValue;

            if (group.dataset.group === "experience") {
                defaultValue = "all";
            } else if (group.dataset.group === "terrain") {
                defaultValue = "city";
            } else {
                defaultValue = "commute";
            }

            const defaultButton = group.querySelector(
                `[data-value="${defaultValue}"]`
            );

            if (defaultButton) {
                defaultButton.classList.add("active");
            }

        });

        updateRecommendation();
    });


    /* -----------------------------------------
       EXPLORE ALL BIKES
    ----------------------------------------- */

    document.getElementById("finder-see-all").addEventListener("click", () => {

        const gallery = document.getElementById("bikes");

        if (gallery) {
            gallery.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });


    // Initial recommendation
    updateRecommendation();

});
