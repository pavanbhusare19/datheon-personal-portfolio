
// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Dark and Light Theme
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {
        themeToggle.textContent = "☀️";
        localStorage.setItem("portfolioTheme", "light");
    } else {
        themeToggle.textContent = "🌙";
        localStorage.setItem("portfolioTheme", "dark");
    }
});

// Restore saved theme
const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "☀️";
}

// Footer current year
const footer = document.querySelector("footer p");
footer.textContent = `© ${new Date().getFullYear()} Pavan Bhusare. All Rights Reserved.`;

// Welcome message
console.log("Welcome to Pavan Bhusare's Portfolio!");
