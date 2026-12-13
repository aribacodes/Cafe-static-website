// =========================================================
// MOBILE NAVIGATION
// =========================================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });

    });

}


// =========================================================
// MENU ITEM INTERACTION
// =========================================================

const menuItems = document.querySelectorAll(".menu-item");

menuItems.forEach(item => {

    item.addEventListener("mouseenter", () => {
        item.classList.add("is-active");
    });

    item.addEventListener("mouseleave", () => {
        item.classList.remove("is-active");
    });

});


// =========================================================
// CONTACT FORM
// =========================================================

const contactForms = document.querySelectorAll(".contact-form form");

contactForms.forEach(form => {

    form.addEventListener("submit", event => {

        event.preventDefault();

        const button = form.querySelector("button");

        if (!button) return;

        const originalText = button.innerHTML;

        button.innerHTML = "Message Sent ✓";
        button.disabled = true;

        setTimeout(() => {

            button.innerHTML = originalText;
            button.disabled = false;

            form.reset();

        }, 2500);

    });

});