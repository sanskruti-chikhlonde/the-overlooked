const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("active");

    const isOpen = mainNav.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuToggle.textContent = isOpen ? "✕" : "☰";
});
}

// Highlight the current navigation page
const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".main-nav a").forEach((link) => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.setAttribute("aria-current", "page");
    }
});

const imageComparison = document.querySelector(".image-comparison");
const comparisonDark = document.querySelector(".comparison-dark");
const comparisonDivider = document.querySelector(".comparison-divider"); 

if (imageComparison && comparisonDark && comparisonDivider) {


    let isDragging = false;

    function updateComparison(clientX) {
        const bounds = imageComparison.getBoundingClientRect();
        const position = Math.max(
            0,
            Math.min(100, ((clientX - bounds.left) / bounds.width) * 100)
        );

        comparisonDark.style.clipPath = `inset(0 0 0 ${position}%)`;
        comparisonDivider.style.left = `${position}%`;

        comparisonDivider.setAttribute("aria-valuenow", Math.round(position));
    }

    const initialBounds = imageComparison.getBoundingClientRect();
    updateComparison(initialBounds.left + initialBounds.width / 2);

    comparisonDivider.addEventListener("pointerdown", (event) => {
    isDragging = true;
    event.preventDefault();
    comparisonDivider.setPointerCapture(event.pointerId);
    updateComparison(event.clientX);
});

comparisonDivider.addEventListener("keydown", (event) => {
    let position = parseFloat(comparisonDivider.getAttribute("aria-valuenow"));

    if (event.key === "ArrowRight") position += 2;
    else if (event.key === "ArrowLeft") position -= 2;
    else if (event.key === "Home") position = 0;
    else if (event.key === "End") position = 100;
    else return;

    event.preventDefault();

    const bounds = imageComparison.getBoundingClientRect();
    updateComparison(bounds.left + (position / 100) * bounds.width);
});

imageComparison.addEventListener("pointermove", (event) => {
    if (isDragging) {
        updateComparison(event.clientX);
    }
});

window.addEventListener("pointerup", () => {
    isDragging = false;
});

window.addEventListener("pointercancel", () => {
    isDragging = false;
});
}