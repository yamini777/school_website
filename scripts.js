// Scroll to contact
function scrollToContact() {
    document.getElementById("contact").scrollIntoView({ behavior: 'smooth' });
}

// Simple form handler (optional)
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thank you! We'll contact you soon.");
});
