
document.addEventListener("DOMContentLoaded", function () {


    /* =========================================
       BACK TO TOP BUTTON
    ========================================= */

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 300) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }

        });

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    } else {
        console.error("Back to Top button not found!");
    }



    /* =========================================
       ACHIEVEMENT CATEGORY SWITCHING
    ========================================= */

    const educationButton = document.getElementById("educationButton");
    const sportsButton = document.getElementById("sportsButton");

    const educationSection = document.getElementById("education");
    const sportsSection = document.getElementById("sports");


    // Function to switch achievement categories

    function showAchievement(category) {

        // Hide all achievement sections
        document.querySelectorAll(".achievement-section").forEach(section => {
            section.classList.remove("active");
        });


        // Remove active class from all buttons
        if (educationButton) {
            educationButton.classList.remove("active");
        }

        if (sportsButton) {
            sportsButton.classList.remove("active");
        }


        // Show selected category
        if (category === "education") {

            educationSection.classList.add("active");
            educationButton.classList.add("active");

        } else if (category === "sports") {

            sportsSection.classList.add("active");
            sportsButton.classList.add("active");

        }

    }


    // Make function available to HTML onclick

    window.showAchievement = showAchievement;


});
