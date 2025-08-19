

// Form submission handling
document.addEventListener('DOMContentLoaded', function() {
    // Regular request form submission
    const regularForm = document.getElementById('regularRequestForm');
    if (regularForm) {
        regularForm.addEventListener('submit', function(e) {
            e.preventDefault();
            window.location.href = 'confirmation.html';
        });
    }
    
    // Urgent request form submission
    const urgentForm = document.getElementById('urgentRequestForm');
    if (urgentForm) {
        urgentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            window.location.href = 'confirmation.html';
        });
    }
});