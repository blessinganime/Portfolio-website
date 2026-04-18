let slides = document.querySelectorAll('.slide');
let currentSlide = 0;

const showSlide = (index) => {
    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");
};

document.getElementById("nextBtn").addEventListener("click", () => {
    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0; // loop back to start
    }

    showSlide(currentSlide);
});

document.getElementById("prevBtn").addEventListener("click", () => {
    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = slides.length - 1; // go to last slide
    }

    showSlide(currentSlide);
});