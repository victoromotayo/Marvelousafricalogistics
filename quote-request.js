document.addEventListener('DOMContentLoaded', function() {
    const quoteForm = document.getElementById('quoteForm');
    const successMessage = document.getElementById('successMessage');
    
    quoteForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Collect form data
        const formData = new FormData(quoteForm);
        const formObject = {};
        formData.forEach((value, key) => {
            formObject[key] = value;
        });
        
        // Here you would typically send the data to your server
        // For demonstration, we'll just log it and show success
        console.log('Quote request submitted:', formObject);
        
        // Simulate form submission
        setTimeout(() => {
            quoteForm.reset();
            quoteForm.style.display = 'none';
            successMessage.style.display = 'block';
            
            // Scroll to success message
            successMessage.scrollIntoView({ behavior: 'smooth' });
        }, 1000);
    });
    
    // You would add actual form submission logic here in a real implementation
    // For example using fetch() to send data to your backend
});