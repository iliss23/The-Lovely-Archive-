
document.addEventListener("DOMContentLoaded", function () {

    const backToTop = document.getElementById("backToTop");

    if (!backToTop) {
        console.error("Back to Top button not found!");
        return;
    }

    // Check scrolling position
    function checkScroll() {

        if (window.scrollY > 300) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    }

    // Run when scrolling
    window.addEventListener("scroll", checkScroll);

    // Check initial position
    checkScroll();

    // Back to top when clicked
    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});
