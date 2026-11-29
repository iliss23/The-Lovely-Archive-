
document.addEventListener("DOMContentLoaded", function () {

    const popup = document.getElementById("welcomePopup");
    const greeting = document.getElementById("welcomeGreeting");
    const message = document.getElementById("welcomeMessage");

    if (!popup || !greeting || !message) {
        return;
    }

    // Get visitor's local time
    const hour = new Date().getHours();

    // Automatic greeting
    if (hour >= 5 && hour < 12) {

        greeting.textContent = "Good Morning! ☀️";
        message.textContent =
            "A beautiful morning to explore Lovelynn's little world!";

    } else if (hour >= 12 && hour < 18) {

        greeting.textContent = "Good Afternoon! 🌷";
        message.textContent =
            "Hope your afternoon is filled with lovely moments!";

    } else if (hour >= 18 && hour < 22) {

        greeting.textContent = "Good Evening! 🌙";
        message.textContent =
            "Welcome to a little world filled with memories and stories.";

    } else {

        greeting.textContent = "Good Night! ✨";
        message.textContent =
            "Slow down, relax and enjoy exploring her little world.";

    }

    // Show popup
    popup.classList.remove("hide");
    popup.classList.add("show");

});


// Close welcome popup
function closeWelcomePopup() {

    const popup = document.getElementById("welcomePopup");

    if (popup) {
        popup.classList.remove("show");
        popup.classList.add("hide");
    }

}
