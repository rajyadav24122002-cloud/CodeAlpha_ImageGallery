let images = [];
let currentIndex = 0;

// Filter Images
function filterImages(category) {
    const allImages = document.querySelectorAll(".image");
    
    document.querySelectorAll(".filters button").forEach(btn => {
        btn.classList.remove("active");
    });

    event.target.classList.add("active");

    allImages.forEach(image => {
        const img = image.querySelector("img");

        if (category === "all" || img.dataset.category === category) {
            image.style.display = "block";
        } else {
            image.style.display = "none";
        }
    });
}

// Open Lightbox
function openLightbox(img) {
    images = Array.from(
        document.querySelectorAll(".image img")
    ).filter(image =>
        image.parentElement.style.display !== "none"
    );

    currentIndex = images.indexOf(img);

    document.getElementById("largeImage").src = img.src;
    document.getElementById("lightbox").style.display = "flex";
}

// Close Lightbox
function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

// Next / Previous Image
function changeImage(direction) {
    currentIndex += direction;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    document.getElementById("largeImage").src =
        images[currentIndex].src;
}

// Close with Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeLightbox();
    }
});