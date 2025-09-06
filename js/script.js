document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    let formData = new FormData(this);

    fetch('backend.php', { method: 'POST', body: formData })
    .then(res => res.text())
    .then(data => {
        if (data.trim() === "success") {
            alert("Message sent successfully!");
            this.reset();
        } else {
            alert("Error sending message.");
        }
    });
});
// Portfolio Slider
const slideTrack = document.getElementById("slideTrack");
const slides = document.querySelectorAll(".slide");
const prevBtn = document.querySelector(".arrow.left");
const nextBtn = document.querySelector(".arrow.right");

let index = 0;
const slideWidth = slides[0].offsetWidth + 20; // image + margin
const totalSlides = slides.length;

// Move slider
function updateSlider() {
  slideTrack.style.transform = `translateX(-${index * slideWidth}px)`;
}

// Next slide
nextBtn.addEventListener("click", () => {
  index = (index + 1) % totalSlides;
  updateSlider();
});

// Prev slide
prevBtn.addEventListener("click", () => {
  index = (index - 1 + totalSlides) % totalSlides;
  updateSlider();
});

// Auto scroll
setInterval(() => {
  index = (index + 1) % totalSlides;
  updateSlider();
}, 4000);
