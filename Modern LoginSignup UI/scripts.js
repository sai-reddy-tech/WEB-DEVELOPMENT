document.addEventListener('DOMContentLoaded', function() {
    const loginBtn = document.getElementById('login-btn');
    const signupBtn = document.getElementById('signup-btn');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const switchToLogin = document.getElementById('switch-to-login');

    // Form toggle functionality
    loginBtn.addEventListener('click', () => toggleForm(loginForm, signupForm, loginBtn, signupBtn));
    signupBtn.addEventListener('click', () => toggleForm(signupForm, loginForm, signupBtn, loginBtn));
    switchToLogin.addEventListener('click', (e) => {
        e.preventDefault();
        loginBtn.click();
    });

    function toggleForm(showForm, hideForm, activeBtn, inactiveBtn) {
        hideForm.classList.remove('active');
        showForm.classList.add('active');
        inactiveBtn.classList.remove('active');
        activeBtn.classList.add('active');
    }

    // Input validation
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('blur', validateInput);
        input.addEventListener('input', clearError);
    });

    function validateInput(e) {
        const input = e.target;
        const errorMsg = document.getElementById(input.id + '-error');
        let isValid = true;

        switch (input.id) {
            case 'login-email':
            case 'signup-email':
                if (!isValidEmail(input.value)) {
                    showError(errorMsg, 'Please enter a valid email address.');
                    isValid = false;
                }
                break;
            case 'signup-name':
                if (input.value.trim().length < 2) {
                    showError(errorMsg, 'Name must be at least 2 characters.');
                    isValid = false;
                }
                break;
            case 'login-password':
                if (input.value.length < 6) {
                    showError(errorMsg, 'Password must be at least 6 characters.');
                    isValid = false;
                }
                break;
            case 'signup-password':
                const strength = checkPasswordStrength(input.value);
                updatePasswordStrength(strength);
                if (input.value.length < 8) {
                    showError(errorMsg, 'Password must be at least 8 characters.');
                    isValid = false;
                }
                break;
            case 'signup-confirm-password':
                const password = document.getElementById('signup-password').value;
                if (input.value !== password) {
                    showError(errorMsg, 'Passwords do not match.');
                    isValid = false;
                }
                break;
        }

        input.classList.toggle('invalid', !isValid);
        return isValid;
    }

    function showError(errorElement, message) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }

    function clearError(e) {
        const errorMsg = document.getElementById(e.target.id + '-error');
        errorMsg.classList.remove('show');
        e.target.classList.remove('invalid');
    }

    function isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    function checkPasswordStrength(password) {
        let strength = 0;
        if (password.length >= 8) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        return strength;
    }

    function updatePasswordStrength(strength) {
        const strengthBar = document.getElementById('password-strength');
        const percentage = (strength / 5) * 100;
        strengthBar.style.setProperty('--strength-width', percentage + '%');
    }

    // Form submission
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const formInputs = form.querySelectorAll('input');
            let allValid = true;
            formInputs.forEach(input => {
                if (!validateInput({ target: input })) allValid = false;
            });
            if (allValid) {
                // Simulate submission (replace with actual API call)
                alert('Form submitted successfully!');
                form.reset();
            }
        });
    });
});