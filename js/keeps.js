const keepsGrid = document.getElementById("keeps-grid");
const savedCount = document.getElementById("saved-count");
const keepsEmpty = document.getElementById("keeps-empty");

// Get saved frames from localStorage
let savedFrames = JSON.parse(localStorage.getItem("savedFrames")) || [];

const columnGap = 25;
const columnCount = 3;

// Get image dimensions
function getImageDimensions(frame) {
return new Promise((resolve) => {
const img = new Image();

    img.src = `assets/images/${frame.category}/${frame.image}`;

    img.onload = () => {
        resolve({
            frame,
            ratio: img.naturalWidth / img.naturalHeight
        });
    };

    img.onerror = () => {
        resolve({ frame, ratio: 1.2 });
    };
});

}

// Create a saved photo card
function createKeepCard(frame, index) {
    const card = document.createElement("div");

    card.className = "keep-item";

    card.innerHTML = `
        <button
            class="keep-image-button"
            type="button"
            data-index="${index}"
            aria-label="View ${frame.title}"
        >
            <img
                src="assets/images/${frame.category}/${frame.image}"
                alt="${frame.title}"
                loading="lazy"
            >
        </button>

        <div class="keep-info">
            <div>
                <p>${frame.title}</p>
                <span>${frame.category.toUpperCase()}</span>
            </div>
        </div>
    `;

    return card;
}

// Render masonry gallery
async function renderKeeps() {

keepsGrid.innerHTML = "";

savedCount.textContent = savedFrames.length;

if (savedFrames.length === 0) {
    keepsEmpty.style.display = "flex";
    keepsGrid.style.display = "none";
    return;
}

keepsEmpty.style.display = "none";
keepsGrid.style.display = "grid";

const imageDetails = await Promise.all(
    savedFrames.map(getImageDimensions)
);

const columns = [];
const columnHeights = [0, 0, 0];

for (let i = 0; i < columnCount; i++) {
    const column = document.createElement("div");

    column.className = "keeps-column";

    columns.push(column);
    keepsGrid.appendChild(column);
}

const columnWidth =
    (keepsGrid.clientWidth - (columnGap * (columnCount - 1))) /
    columnCount;

imageDetails.forEach(({ frame, ratio }, index) => {

    // Find the shortest column
    const shortestColumn = columnHeights.indexOf(
        Math.min(...columnHeights)
    );

    const card = createKeepCard(frame, index);

    columns[shortestColumn].appendChild(card);

    // Estimate card height
    const imageHeight = columnWidth / ratio;
    const cardHeight = imageHeight + 65;

    columnHeights[shortestColumn] += cardHeight + columnGap;
});

}

// Remove saved photo
keepsGrid.addEventListener("click", (event) => {

const removeButton = event.target.closest(".remove-keep");

if (!removeButton) return;

const index = Number(removeButton.dataset.index);

savedFrames.splice(index, 1);

localStorage.setItem("savedFrames", JSON.stringify(savedFrames));

renderKeeps();

});

// Initial render
renderKeeps();