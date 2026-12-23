document.addEventListener('DOMContentLoaded', function() {
    // Show/hide plan details
    document.querySelectorAll('.details-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            // Hide all details first
            document.querySelectorAll('.plan-details').forEach(detail => {
                detail.style.display = 'none';
            });
            
            // Show the selected details
            const targetDetails = document.querySelector(targetId);
            if (targetDetails) {
                targetDetails.style.display = 'block';
                
                // Smooth scroll to the details
                window.scrollTo({
                    top: targetDetails.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Close details sections
    document.querySelectorAll('.close-details').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            this.closest('.plan-details').style.display = 'none';
        });
    });
    
    // Close when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.plan-details') && !e.target.classList.contains('details-link')) {
            document.querySelectorAll('.plan-details').forEach(detail => {
                detail.style.display = 'none';
            });
        }
    });
    
    // Prevent plan details from closing when clicking inside
    document.querySelectorAll('.plan-details').forEach(detail => {
        detail.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    });
});