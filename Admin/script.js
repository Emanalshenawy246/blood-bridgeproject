// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Toggle password visibility
    const togglePasswordButtons = document.querySelectorAll('.toggle-password');
    if (togglePasswordButtons) {
        togglePasswordButtons.forEach(button => {
            button.addEventListener('click', function() {
                const passwordInput = this.previousElementSibling;
                const icon = this.querySelector('i');
                
                if (passwordInput.type === 'password') {
                    passwordInput.type = 'text';
                    icon.classList.remove('fa-eye-slash');
                    icon.classList.add('fa-eye');
                } else {
                    passwordInput.type = 'password';
                    icon.classList.remove('fa-eye');
                    icon.classList.add('fa-eye-slash');
                }
            });
        });
    }

    // Login form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            // Validation
           if (!email || !password) {
                alert('Please fill in all fields');
                return;
            }
          
            
            // Redirect to dashboard
            // window.location.href = 'dashboard.html';
        });
    }

    // Signup form submission
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const fullName = document.getElementById('fullName').value;
            const age = document.getElementById('age').value;
            const gender = document.getElementById('gender').value;
            const mobile = document.getElementById('mobile').value;
            const bloodType = document.getElementById('bloodType').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const location = document.getElementById('location').value;
            
            // Validation
            if (!fullName || !age || !gender || !mobile || !bloodType || !email || !password || !confirmPassword || !location) {
                alert('Please fill in all fields');
                return;
            }
            
            if (password !== confirmPassword) {
                alert('Passwords do not match');
                return;
            }
          
            
            // Redirect to login
            // window.location.href = 'login.html';
        });
    }

    // Forgot password form submission
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('forgotEmail').value;
            
            // Validation
            if (!email) {
                alert('Please enter your email');
                return;
            }
            
            // Simulate password reset (replace with actual API call)
            console.log('Password reset request for:', email);
            alert('Password reset code sent to your email!');
            // Could redirect to a verification page
            // window.location.href = 'verify-code.html';
        });
    }

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const fullName = document.getElementById('fullName').value;
            const mobile = document.getElementById('mobile').value;
            
            // Validation
            if (!email || !fullName || !mobile) {
                alert('Please fill in all fields');
                return;
            }
            
            // Simulate form submission (replace with actual API call)
            console.log('Contact form submission:', { email, fullName, mobile });
            alert('Thank you for your message! We will get back to you soon.');
            // Reset form
            contactForm.reset();
        });
    }




    //virafication

    document.addEventListener("DOMContentLoaded", function () {
        const inputs = document.querySelectorAll(".code-inputs input");
    
        // التنقل التلقائي بين الحقول عند إدخال رقم
        inputs.forEach((input, index) => {
            input.addEventListener("input", function () {
                if (this.value.length === 1 && index < inputs.length - 1) {
                    inputs[index + 1].focus();
                }
            });
    
            input.addEventListener("keydown", function (event) {
                if (event.key === "Backspace" && index > 0 && this.value === "") {
                    inputs[index - 1].focus();
                }
            });
        });
    
        // زر التحقق
        document.querySelector(".verify-btn").addEventListener("click", function () {
            let code = "";
            inputs.forEach(input => code += input.value);
    
            if (code.length === 6) {
                alert("Code Verified: " + code);
            } else {
                alert("Please enter a complete 6-digit code.");
            }
        });
    
        // زر إعادة إرسال الكود
        document.querySelector(".resend-link").addEventListener("click", function (event) {
            event.preventDefault();
            alert("A new verification code has been sent to your email.");
        });
    });

    //Registration
    
    

    
});