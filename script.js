// ----------------------------------
// Santosh's Portfolio - JavaScript
// Interactive Website Features
// ----------------------------------


// 1. DARK / LIGHT MODE

const themeToggle = document.getElementById("themeToggle");

// Load the previously saved theme
const savedTheme = localStorage.getItem("portfolio-theme");

// Apply saved theme when the page loads
if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "☾ Dark Mode";
}

// Change theme when the button is clicked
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


// 2. CONTACT FORM EMAIL VALIDATION

const contactForm = document.getElementById("contactForm");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");
const formSuccess = document.getElementById("formSuccess");

// Regular expression to check email format
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validate the form when submitted
contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const email = emailInput.value.trim();

    emailError.textContent = "";
    formSuccess.textContent = "";

    // Check whether the email field is empty
    if (email === "") {
        emailError.textContent = "Please enter your email address.";
        emailInput.focus();
        return;
    }

    // Check whether the email format is valid
    if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        emailInput.focus();
        return;
    }

    // Display success message
    formSuccess.textContent = "Email format is valid! Thank you.";

});

// Clear the error when the user starts typing
emailInput.addEventListener("input", () => {
    emailError.textContent = "";
    formSuccess.textContent = "";
});


// 3. BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

// Detect page scrolling
window.addEventListener("scroll", () => {

    if (window.scrollY > 350) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }

});

// Return to the top when the button is clicked
backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
