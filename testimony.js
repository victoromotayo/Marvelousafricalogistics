let currentIndex = 0;

function moveCarousel(direction) {
  const testimonials = document.querySelectorAll(".testimonial");
  const totalTestimonials = testimonials.length;
  const testimonialsPerSlide = window.innerWidth >= 768 ? 2 : 1; // 2 on desktop, 1 on mobile

  // Hide all testimonials
  testimonials.forEach((testimonial) => {
    testimonial.style.display = "none";
  });

  // Update index
  currentIndex = (currentIndex + direction * testimonialsPerSlide + totalTestimonials) % totalTestimonials;

  // Show testimonials for the current slide
  for (let i = 0; i < testimonialsPerSlide; i++) {
    const index = (currentIndex + i) % totalTestimonials;
    testimonials[index].style.display = "block";
  }
}

// Initialize carousel
moveCarousel(0);

// Auto-rotate carousel every 5 seconds
setInterval(() => {
  moveCarousel(1);
}, 5000);