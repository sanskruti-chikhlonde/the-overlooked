const galleryImages = [
   {
        image: "assets/images/unseen-img/butterfly-wing.jpg",
        title: "Butterfly-wing"
   },
   {
        image: "assets/images/unseen-img/spider-web.jpg",
        title: "Spider Web"
    },
    {
        image: "assets/images/unseen-img/dew-leaf.jpg",
        title: "Dew on a Leaf"
    },
    {
        image: "assets/images/unseen-img/dragonfly-wings.jpg",
        title: "Dragonfly Wings"
    },
    {
        image: "assets/images/unseen-img/leaf-texture.jpg",
        title: "Leaf Texture"
    },
    {
        image: "assets/images/unseen-img/hoverfly-flower.jpg",
        title: "Hoverfly and Flower"
    },
    {
        image: "assets/images/unseen-img/forest-light.jpg",
        title: "Forest Light"
    },
    {
        image: "assets/images/unseen-img/mushroom-raw.jpg",
        title: "Mushroom"
    },
    {
        image: "assets/images/unseen-img/cateye.jpg",
        title: "Cat Eye"
    },
    {
        image: "assets/images/unseen-img/apple.jpg",
        title: "Apple"
    },
    {
        image: "assets/images/unseen-img/coastal-aerial.jpg",
        title: "Coastal Aerial"
    },
    {
        image: "assets/images/unseen-img/art-detailing.jpg",
        title: "Art Detailing"
    },
    {
        image: "assets/images/unseen-img/stone-sculpture.jpg",
        title: "Stone Sculpture"
    },
    {
        image: "assets/images/unseen-img/wall-art.jpg",
        title: "Wall Art"
    },
    {
        image: "assets/images/unseen-img/sewing-machine.jpg",
        title: "Sewing Machine"
    }
];

function getGalleryImages() {
    return {
        previous: document.querySelector(".gallery-previous img"),
        active: document.querySelector(".gallery-active img"),
        next: document.querySelector(".gallery-next img")
    };
}

const activeTitle = document.getElementById("active-title");
const previousButton = document.getElementById("previous-image");
const nextButton = document.getElementById("next-image");

const previousSlot = document.querySelector(".gallery-previous");
const activeSlot = document.querySelector(".gallery-active");
const nextSlot = document.querySelector(".gallery-next");


let currentIndex = 0;
let isAnimating = false;

function getGalleryCards() {
    return {
        previous: previousSlot.querySelector(".gallery-image"),
        active: activeSlot.querySelector(".gallery-image"),
        next: nextSlot.querySelector(".gallery-image")
    };
}

// Display Active Image
function renderGallery() {

    const images = getGalleryImages();

    const previousIndex =
        (currentIndex - 1 + galleryImages.length) % galleryImages.length;

    const nextIndex =
        (currentIndex + 1) % galleryImages.length;

    const previousImage = galleryImages[previousIndex];
    const currentImage = galleryImages[currentIndex];
    const nextImage = galleryImages[nextIndex];

    images.previous.src = previousImage.image;
    images.previous.alt = previousImage.title;

    images.active.src = currentImage.image;
    images.active.alt = currentImage.title;

    images.next.src = nextImage.image;
    images.next.alt = nextImage.title;

    activeTitle.textContent = currentImage.title;

}

renderGallery();

function moveGallery(direction) {

    if (isAnimating) return;

    isAnimating = true;

    const cards = getGalleryCards();
    const oldPositions = new Map();

    Object.values(cards).forEach(card => {
        oldPositions.set(card, card.getBoundingClientRect());
    });

    if (direction === "next") {

        previousSlot.insertBefore(cards.active, previousButton);
        activeSlot.insertBefore(cards.next, activeTitle.parentElement);
        nextSlot.insertBefore(cards.previous, nextButton);

        currentIndex = (currentIndex + 1) % galleryImages.length;

    } else {

        nextSlot.insertBefore(cards.active, nextButton);
        activeSlot.insertBefore(cards.previous, activeTitle.parentElement);
        previousSlot.insertBefore(cards.next, previousButton);

        currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    }

    const newCards = getGalleryCards();

    Object.values(newCards).forEach(card => {

        const oldPosition = oldPositions.get(card);
        const newPosition = card.getBoundingClientRect();

        const moveX = oldPosition.left - newPosition.left;
        const moveY = oldPosition.top - newPosition.top;

        const scaleX = oldPosition.width / newPosition.width;
        const scaleY = oldPosition.height / newPosition.height;

        card.style.transition = "none";
        card.style.transform = `translate(${moveX}px, ${moveY}px)
                                scale(${scaleX}, ${scaleY})
                                `;

    });

    requestAnimationFrame(() => {

        requestAnimationFrame(() => {

            Object.values(newCards).forEach(card => {

                card.style.transition =
                    "transform 550ms cubic-bezier(0.22, 1, 0.36, 1)";

                card.style.transform = "translate(0, 0)";

            });

        });

    });

    setTimeout(() => {

        Object.values(newCards).forEach(card => {
            card.style.transition = "";
            card.style.transform = "";
        });

        renderGallery();

        isAnimating = false;

    }, 600);

}

previousButton.addEventListener("click", () => {
    moveGallery("previous");
});

nextButton.addEventListener("click", () => {
    moveGallery("next");
});

// Preload Gallery Images
galleryImages.forEach(function (item) {

    const image = new Image();

    image.src = item.image;

});