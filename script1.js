
document.addEventListener("DOMContentLoaded", function () {

    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.querySelector(".theme-icon");
    const themeText = document.querySelector(".theme-text");

    if (!themeToggle) {
        console.error("Dark mode button not found!");
        return;
    }

    // Load saved theme
    const savedTheme = localStorage.getItem("websiteTheme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    // Update button
    function updateThemeButton() {

        const isDark = document.body.classList.contains("dark-mode");

        if (themeIcon) {
            themeIcon.textContent = isDark ? "☀" : "☾";
        }

        if (themeText) {
            themeText.textContent = isDark ? "Light" : "Dark";
        }
    }

    updateThemeButton();

    // Toggle dark mode
    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        const isDark = document.body.classList.contains("dark-mode");

        localStorage.setItem(
            "websiteTheme",
            isDark ? "dark" : "light"
        );

        updateThemeButton();

        console.log("Theme changed:", isDark);
    });

});
