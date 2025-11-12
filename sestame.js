document.addEventListener('DOMContentLoaded', () => {
            
            const form = document.getElementById('registrationForm');
            const username = document.getElementById('username');
            const password = document.getElementById('password');
            const confirmPassword = document.getElementById('confirmPassword');
            const phone = document.getElementById('phone');
            const age = document.getElementById('age');
            
            const usernameError = document.getElementById('usernameError');
            const passwordError = document.getElementById('passwordError');
            const confirmPasswordError = document.getElementById('confirmPasswordError');
            const phoneError = document.getElementById('phoneError');
            const ageError = document.getElementById('ageError');
            
            const usernameCounter = document.getElementById('usernameCounter');
            const passwordToggle = document.getElementById('passwordToggle');
            const submitButton = document.getElementById('submitButton');
            const successMessage = document.getElementById('successMessage');

            
            const validationState = {
                username: false,
                password: false,
                confirmPassword: false,
                phone: true, 
                age: false,
            };

            function updateFieldUI(inputEl, errorEl, isValid, message) {
                inputEl.classList.remove('input-error', 'input-success');

                if (isValid) {
                    inputEl.classList.add('input-success');
                    errorEl.textContent = '';
                    errorEl.classList.remove('show');
                } else {
                    inputEl.classList.add('input-error');
                    errorEl.textContent = message;
                    errorEl.classList.add('show');
                }
            }

            function resetOptionalFieldUI(inputEl, errorEl) {
                inputEl.classList.remove('input-error', 'input-success');
                errorEl.textContent = '';
                errorEl.classList.remove('show');
            }
            
            function validateForm() {
                const allValid = Object.values(validationState).every(Boolean);
                submitButton.disabled = !allValid;
            }

            function validateUsername() {
                const value = username.value;
                const regex = /^[a-zA-Z0-9_]+$/;
                let isValid = false;
                let message = '';
                usernameCounter.textContent = `${value.length}/15`;
                usernameCounter.classList.toggle('error', value.length > 15);
                
                if (value.length === 0) {
                    message = 'Username is required.';
                } else if (value.length < 3) {
                    message = 'Username must be at least 3 characters long.';
                } else if (value.length > 15) {
                    message = 'Username must be 15 characters or less.';
                } else if (!regex.test(value)) {
                    message = 'Only letters, numbers, and underscores allowed.';
                } else {
                    isValid = true;
                }
                
                updateFieldUI(username, usernameError, isValid, message);
                validationState.username = isValid;
                validateForm();
            }
            
            function validatePassword() {
                const value = password.value;
                let isValid = false;
                let message = '';
                
                if (value.length === 0) {
                    message = 'Password is required.';
                } else if (value.length < 8) {
                    message = 'Password must be at least 8 characters long.';
                } else {
                    isValid = true;
                }
                
                updateFieldUI(password, passwordError, isValid, message);
                validationState.password = isValid;
                
                validateConfirmPassword();
            }

            function validateConfirmPassword() {
                const value = confirmPassword.value;
                let isValid = false;
                let message = '';
                
                if (value.length === 0) {
                    message = 'Please confirm your password.';
                } else if (value !== password.value) {
                    message = 'Passwords do not match.';
                } else {
                    isValid = true;
                }
                
                updateFieldUI(confirmPassword, confirmPasswordError, isValid, message);
                validationState.confirmPassword = isValid;
                validateForm();
            }

            function validatePhone() {
                const value = phone.value;
                const regex = /^\d{11}$/; 
                let isValid = false;
                let message = '';

                if (value.length === 0) {
                    isValid = true;
                    resetOptionalFieldUI(phone, phoneError);
                } else if (!regex.test(value)) {
                    message = 'Please enter a valid 11-digit phone number.';
                } else {
                    isValid = true;
                }
                
                if (value.length > 0) {
                    updateFieldUI(phone, phoneError, isValid, message);
                }
                
                validationState.phone = isValid;
                validateForm();
            }

            function validateAge() {
                const value = age.value;
                let isValid = false;
                let message = '';
                
                if (value.length === 0) {
                    message = 'Age is required.';
                } else {
                    const ageNum = parseInt(value, 10);
                    if (isNaN(ageNum)) {
                        message = 'Please enter a valid number.';
                    } else if (ageNum < 18) {
                        message = 'You must be at least 18 years old.';
                    } else if (ageNum > 100) {
                        message = 'Please enter an age less than 100.';
                    } else {
                        isValid = true;
                    }
                }
                
                updateFieldUI(age, ageError, isValid, message);
                validationState.age = isValid;
                validateForm();
            }

            username.addEventListener('input', validateUsername);
            password.addEventListener('input', validatePassword);
            confirmPassword.addEventListener('input', validateConfirmPassword);
            phone.addEventListener('input', validatePhone);
            age.addEventListener('input', validateAge);
            
            passwordToggle.addEventListener('click', () => {
                const isPassword = password.type === 'password';
                password.type = isPassword ? 'text' : 'password';
                passwordToggle.classList.toggle('fa-eye', !isPassword);
                passwordToggle.classList.toggle('fa-eye-slash', isPassword);
            });

            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                validateUsername();
                validatePassword();
                validateConfirmPassword();
                validatePhone();
                validateAge();
                
                if (Object.values(validationState).every(Boolean)) {
                    console.log('Form Submitted!', {
                        username: username.value,
                        password: password.value,
                        phone: phone.value,
                        age: age.value,
                    });
                    
                    successMessage.classList.remove('hidden');
                    form.reset();
                    Object.keys(validationState).forEach(key => {
                        validationState[key] = false;
                    });
                    validationState.phone = true;
                    
                    [username, password, confirmPassword, phone, age].forEach(input => {
                        input.classList.remove('input-success', 'input-error');
                    });
                    usernameCounter.textContent = '0/15';
                    usernameCounter.classList.remove('error');
                    validateForm(); 
                    
                    setTimeout(() => {
                        successMessage.classList.add('hidden');
                    }, 5000);
                    
                } else {
                    console.log('Form validation failed.');
                }
            });
            
            submitButton.disabled = true;
        });