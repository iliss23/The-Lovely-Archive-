/* =========================================
   ACTIVE NAVIGATION LINK
========================================= */

// Get current page

const currentPage = decodeURIComponent(
    window.location.pathname.split("/").pop()
);


// Get all navigation links

const navLinks = document.querySelectorAll(
    ".nav-links a"
);


// Highlight current page

navLinks.forEach(function (link) {

    const linkPage = decodeURIComponent(
        link.getAttribute("href").split("/").pop()
    );

    link.classList.remove("active");

    if (
        linkPage === currentPage ||
        (currentPage === "" && linkPage === "index.html")
    ) {

        link.classList.add("active");

    }

});