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

console.log(galleryImages);
console.log("Total images:", galleryImages.length);

const previousPreview = document.getElementById("previous-preview");
const activeImage = document.getElementById("active-image");
const nextPreview = document.getElementById("next-preview");

const activeTitle = document.getElementById("active-title");
const activeCategory = document.getElementById("active-category");
const activeDescription = document.getElementById("active-description");

const previousButton = document.getElementById("previous-image");
const nextButton = document.getElementById("next-image");

console.log("Active image:", activeImage);
console.log("Next button:", nextButton);

let currentIndex = 0;
console.log("Current image:", galleryImages[currentIndex].title);

// Display Active Image
function showActiveImage() {

    const currentImage = galleryImages[currentIndex];

    activeImage.src = currentImage.image;
    activeImage.alt = currentImage.title;

    activeTitle.textContent = currentImage.title;

}

showActiveImage();

// Next Image Button
nextButton.addEventListener("click", function () {

    currentIndex = (currentIndex + 1) % galleryImages.length;

    showActiveImage();
    showSideImages();

});

// Previous Image Button

previousButton.addEventListener("click", function () {

    currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;

    showActiveImage();
    showSideImages();

});

function showSideImages() {

    const previousIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    const nextIndex = (currentIndex + 1) % galleryImages.length;

    previousPreview.src = galleryImages[previousIndex].image;
    previousPreview.alt = galleryImages[previousIndex].title;

    nextPreview.src = galleryImages[nextIndex].image;
    nextPreview.alt = galleryImages[nextIndex].title;

}

showSideImages();

// Preload Gallery Images
galleryImages.forEach(function (item) {

    const image = new Image();

    image.src = item.image;

});