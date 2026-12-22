// ====================================
// FEATURE 1: DARK / LIGHT MODE
// ====================================

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("portfolio-theme");

// Restore previously selected theme
if (savedTheme === "light") {

    document.body.classList.add("light-theme");

    themeToggle.textContent = "☾ Dark Mode";

}

// Change theme when button is clicked
themeToggle.addEventListener("click", () => {

    const isLight = document.body.classList.toggle("light-theme");

    if (isLight) {

        themeToggle.textContent = "☾ Dark Mode";

        localStorage.setItem("portfolio-theme", "light");

    } else {

        themeToggle.textContent = "☀ Light Mode";

        localStorage.setItem("portfolio-theme", "dark");

    }

});


// ====================================
// FEATURE 2: CONTACT FORM VALIDATION
// ====================================

const contactForm = document.getElementById("contactForm");

const emailInput = document.getElementById("email");

const emailError = document.getElementById("emailError");

const formSuccess = document.getElementById("formSuccess");

// Basic email validation pattern
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

contactForm.addEventListener("submit", (event) => {

    // Prevent normal form submission
    event.preventDefault();

    const email = emailInput.value.trim();

    emailError.textContent = "";

    formSuccess.textContent = "";

    // Check empty email
    if (email === "") {

        emailError.textContent = "Please enter your email address.";

        emailInput.focus();

        return;

    }

    // Check invalid email
    if (!emailPattern.test(email)) {

        emailError.textContent = "Please enter a valid email address.";

        emailInput.focus();

        return;

    }

    // Valid email
    formSuccess.textContent = "Email format looks valid!";

});

// Clear error while typing
emailInput.addEventListener("input", () => {

    emailError.textContent = "";

});


// ====================================
// FEATURE 3: BACK TO TOP BUTTON
// ====================================

const backToTop = document.getElementById("backToTop");

// Show button after scrolling
window.addEventListener("scroll", () => {

    if (window.scrollY > 350) {

        backToTop.classList.add("visible");

    } else {

        backToTop.classList.remove("visible");

    }

});

// Scroll smoothly to page top
backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});
