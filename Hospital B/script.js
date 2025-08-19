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
            
            // Simulate login (replace with actual API call)
            console.log('Login attempt:', { email, password });
            alert('Login successful! Redirecting to dashboard...');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
            
            // Redirect to dashboard
            // window.location.href = 'dashboard.html';
        });
    }

    // Signup form submission
    document.addEventListener('DOMContentLoaded', function () {
  // Toggle password visibility
  const togglePasswordButtons = document.querySelectorAll('.toggle-password');
  togglePasswordButtons.forEach(button => {
    button.addEventListener('click', function () {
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

  // Handle signup form submission
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', async function (e) {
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

      if (!fullName || !age || !gender || !mobile || !bloodType || !email || !password || !confirmPassword || !location) {
        alert('Please fill in all fields');
        return;
      }

      if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
      }

      try {
        const response = await fetch('http://testpuplish.runasp.net/api/Auth/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            fullName,
            age,
            gender,
            mobile,
            bloodType,
            email,
            password,
            location,
          }),
        });

        if (response.ok) {
          const data = await response.json();
          alert('Signup successful! Redirecting...');
          // Save token if returned
          if (data.token) {
            localStorage.setItem('token', data.token);
          }
          window.location.href = 'welcome.html';
        } else {
          const errorData = await response.json();
          alert('Signup failed: ' + (errorData.message || 'Unknown error'));
        }
      } catch (error) {
        console.error('Network error:', error);
        alert('Network error occurred');
      }
    });
  }
});


    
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




    

    
});