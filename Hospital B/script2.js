document.addEventListener('DOMContentLoaded', () => {
    const passwordForm = document.getElementById('password-form');
    const passwordPage = document.getElementById('password-page');
    const welcomePage = document.getElementById('welcome-page');
    const newPasswordInput = document.getElementById('new-password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    const togglePasswordButtons = document.querySelectorAll('.toggle-password');
    const getStartedBtn = document.querySelector('.get-started-btn');

    // Password visibility toggle
    togglePasswordButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const input = e.target.previousElementSibling;
            if (input.type === 'password') {
                input.type = 'text';
                e.target.classList.replace('fa-eye-slash', 'fa-eye');
            } else {
                input.type = 'password';
                e.target.classList.replace('fa-eye', 'fa-eye-slash');
            }
        });
    });

    // Form submission
    passwordForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Basic password validation
        if (newPasswordInput.value !== confirmPasswordInput.value) {
            alert('Passwords do not match');
            return;
        }

        if (newPasswordInput.value.length < 1) {
            alert('Password must be at least 1 characters long');
            return;
        }

        // Switch to welcome page
        passwordPage.style.display = 'none';
        window.location.href = 'welcome.html';

        
    });

  // Get Started button
getStartedBtn.addEventListener('click', () => {
    // Show alert
    alert('Welcome! Redirecting to home...');

    // Redirect to another page
    window.location.href = 'all2/grad proj/graduation_projectamany/all/all2/index.html';  // هنا بتحطي اسم الصفحة اللي عايزة تروحيها
});

});