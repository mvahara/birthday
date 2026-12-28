const memories = [
    {
        image: "images/falak-1.jpg",
        caption: "Two pairs of shades, one unforgettable bond. Some memories never get old."
    },
    {
        image: "images/falak-2.jpg",
        caption: "Always facing different directions, but somehow always standing together."
    },
    {
        image: "images/falak-3.jpg",
        caption: "You were the star of the day, and I was lucky to be part of your story."
    },
    {
        image: "images/falak-4.jpg",
        caption: "Shaadi ke din bhi apne chhote bhai ko pareshan karna nahi chhoda!"
    },
    {
        image: "images/falak-5.jpg",
        caption: "One day, one photograph, a thousand feelings. I wish I could freeze this moment forever."
    }
];

let currentPhoto = 0;

const photo = document.getElementById("memoryPhoto");
const caption = document.getElementById("photoCaption");
const number = document.getElementById("photoNumber");

function showPhoto(index) {
    currentPhoto = index;

    photo.style.opacity = 0;

    setTimeout(() => {
        photo.src = memories[currentPhoto].image;
        caption.textContent = memories[currentPhoto].caption;
        number.textContent =
            String(currentPhoto + 1).padStart(2, "0") + " / 05";

        photo.style.opacity = 1;
    }, 250);
}

document.getElementById("nextBtn").addEventListener("click", () => {
    showPhoto((currentPhoto + 1) % memories.length);
});

document.getElementById("previousBtn").addEventListener("click", () => {
    showPhoto((currentPhoto - 1 + memories.length) % memories.length);
});

showPhoto(0);