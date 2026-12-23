// Update copyright year
document.getElementById('year').textContent = new Date().getFullYear();

// Form submission handling
document.getElementById('subscribe-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    
    if (!email.includes('@') || !email.includes('.')) {
        alert('Please enter a valid email address.');
        return;
    }
    
    alert(`Thank you! We'll notify you at ${email} when the program launches.`);
    document.getElementById('email').value = '';
});

// Scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animateOnScroll = () => {
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (sectionTop < windowHeight * 0.75) {
                section.classList.add('animate');
            }
        });
    };

    // Initial check
    animateOnScroll();

    // Check on scroll
    window.addEventListener('scroll', animateOnScroll);
});