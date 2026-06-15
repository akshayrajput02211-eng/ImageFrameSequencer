gsap.registerPlugin(ScrollTrigger);

const canvas = document.querySelector("#canvas");
const context = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    loadImage(frames.currentIndex);
});

const frames = {
    currentIndex: 0,
    maxIndex: 382
};

const images = [];
let imagesLoaded = 0;

// Image ko canvas me center + cover fit karne ke liye
function drawImageCover(img) {
    const scaleX = canvas.width / img.width;
    const scaleY = canvas.height / img.height;

    const scale = Math.max(scaleX, scaleY);

    const newWidth = img.width * scale;
    const newHeight = img.height * scale;

    const offsetX = (canvas.width - newWidth) / 2;
    const offsetY = (canvas.height - newHeight) / 2;

    context.clearRect(0, 0, canvas.width, canvas.height);

    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";

    context.drawImage(
        img,
        offsetX,
        offsetY,
        newWidth,
        newHeight
    );
}

// Particular frame draw karega
function loadImage(index) {

    if (index >= 0 && index < images.length) {

        const img = images[index];

        drawImageCover(img);
    }
}

// Sare frames preload
function preloadImages() {

    for (let i = 1; i <= frames.maxIndex; i++) {

        const img = new Image();

        img.src =
            `./frame/frame_${String(i).padStart(4, "0")}.jpeg`;

        images.push(img);

        img.onload = () => {

            imagesLoaded++;

            if (imagesLoaded === 1) {
                loadImage(0);
            }

            if (imagesLoaded === frames.maxIndex) {
                console.log("All Images Loaded");
            }
        };
    }
}

preloadImages();
const imageSeq = {
    frame: 0
};

gsap.to(imageSeq, {
    frame: frames.maxIndex - 1,
    snap: "frame",
    ease: "none",

    scrollTrigger: {
        scrub: 0.15,
        trigger: "body",
        start: "top top",
        end: "600% top"
    },

    onUpdate: () => {
        loadImage(imageSeq.frame);
    }
});

console.log("GSAP Loaded");
console.log("Canvas Ready");