const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme ==="dark") {
    document.body.classList.add("dark-theme");
}

function updateThemeButton() {
    if (!themeToggle) return;

    const isDark = document.body.classList.contains("dark-theme");

    themeToggle.textContent = isDark
        ? "The World in Colors"
        : "The World in Shadows";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
    );
}

updateThemeButton();

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");

        const isDark = document.body.classList.contains("dark-theme");

        localStorage.setItem("theme", isDark ? "dark" : "light");

        updateThemeButton();
    });
}