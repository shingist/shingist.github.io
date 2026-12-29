
/* =====================================
   1. AUTOMATIC FOOTER YEAR
===================================== */

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();


/* =====================================
   2. MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close the menu when a navigation link is clicked

const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        menuToggle.textContent = "☰";

    });

});


/* =====================================
   3. SCROLL REVEAL ANIMATIONS
===================================== */

const sections = document.querySelectorAll("main section");

sections.forEach(section => {
    section.classList.add("reveal");
});

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

sections.forEach(section => {
    revealObserver.observe(section);
});


/* =====================================
   4. ACTIVE NAVIGATION LINK
===================================== */

const navSections = document.querySelectorAll(
    "main section[id]"
);

const navObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navigationItems.forEach(link => {

                link.classList.remove("active-link");

                if (
                    link.getAttribute("href") ===
                    "#" + entry.target.id
                ) {
                    link.classList.add("active-link");
                }

            });

        }

    });

}, {
    rootMargin: "-30% 0px -60% 0px"
});

navSections.forEach(section => {
    navObserver.observe(section);
});
