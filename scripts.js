// Scroll to contact
function scrollToContact() {
    document.getElementById("contact").scrollIntoView({ behavior: 'smooth' });
}
// Parents review slider
let reviews = document.querySelectorAll(".review");
let reviewIndex = 0;

if (reviews.length > 0) {
  setInterval(() => {
    reviews[reviewIndex].classList.remove("active");
    reviewIndex = (reviewIndex + 1) % reviews.length;
    reviews[reviewIndex].classList.add("active");
  }, 3000);
}
const imageSlides = document.querySelectorAll(".img-slide");
let imageIndex = 0;

function showImageSlide(index) {
  imageSlides.forEach(slide => slide.classList.remove("active"));
  imageSlides[index].classList.add("active");
}

function nextSlide() {
  imageIndex = (imageIndex + 1) % imageSlides.length;
  showImageSlide(imageIndex);
}

function prevSlide() {
  imageIndex = (imageIndex - 1 + imageSlides.length) % imageSlides.length;
  showImageSlide(imageIndex);
}

if (imageSlides.length > 0) {
  setInterval(nextSlide, 4000);
}



// Simple form handler (optional)
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thank you! We'll contact you soon.");
});
