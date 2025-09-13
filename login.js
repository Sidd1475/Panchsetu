// Login Page JavaScript

class LoginManager {
    constructor() {
        this.currentRole = 'patient';
        this.isLoading = false;
        this.demoCredentials = {
            patient: {
                email: 'patient@panchsetu.com',
                password: 'patient123'
            },
            doctor: {
                email: 'doctor@panchsetu.com',
                password: 'doctor123',
                license: 'AYUR123456'
            },
            therapist: {
                email: 'therapist@panchsetu.com',
                password: 'therapist123',
                therapistId: 'TH001'
            }
        };
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.initializeAnimations();
        this.setupFormValidation();
    }

    // Bind all event listeners
    bindEvents() {
        // Role tab switching
        document.querySelectorAll('.role-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                const role = tab.getAttribute('data-role');
                this.switchRole(role);
            });
        });

        // Demo tab switching
        document.querySelectorAll('.demo-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                const demo = tab.getAttribute('data-demo');
                this.switchDemo(demo);
            });
        });

        // Form submissions
        document.getElementById('patientForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin('patient');
        });

        document.getElementById('doctorForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin('doctor');
        });

        document.getElementById('therapistForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin('therapist');
        });

        // Auto-fill demo credentials
        document.querySelectorAll('.demo-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                const demo = tab.getAttribute('data-demo');
                this.autoFillCredentials(demo);
            });
        });

        // Input focus effects
        document.querySelectorAll('.input-group input').forEach(input => {
            input.addEventListener('focus', () => {
                this.addFocusEffect(input);
            });
            
            input.addEventListener('blur', () => {
                this.removeFocusEffect(input);
            });
        });

        // Real-time validation
        document.querySelectorAll('input[required]').forEach(input => {
            input.addEventListener('input', () => {
                this.validateField(input);
            });
        });
    }

    // Initialize animations
    initializeAnimations() {
        // Stagger animation for role tabs
        document.querySelectorAll('.role-tab').forEach((tab, index) => {
            tab.style.animationDelay = `${index * 0.1}s`;
            tab.classList.add('animate-in');
        });

        // Animate form elements
        const formElements = document.querySelectorAll('.form-group');
        formElements.forEach((element, index) => {
            element.style.animationDelay = `${index * 0.1}s`;
            element.classList.add('animate-in');
        });
    }

    // Setup form validation
    setupFormValidation() {
        // Add validation styles
        const style = document.createElement('style');
        style.textContent = `
            .form-group.error input {
                border-color: #e74c3c;
                box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.1);
            }
            .form-group.success input {
                border-color: #27ae60;
                box-shadow: 0 0 0 3px rgba(39, 174, 96, 0.1);
            }
            .error-message {
                color: #e74c3c;
                font-size: 0.8rem;
                margin-top: 0.5rem;
                display: block;
            }
            .success-message {
                color: #27ae60;
                font-size: 0.8rem;
                margin-top: 0.5rem;
                display: block;
            }
        `;
        document.head.appendChild(style);
    }

    // Switch between user roles
    switchRole(role) {
        if (this.isLoading) return;

        // Update active role tab
        document.querySelectorAll('.role-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`[data-role="${role}"]`).classList.add('active');

        // Update active login form
        document.querySelectorAll('.login-form').forEach(form => {
            form.classList.remove('active');
        });
        document.getElementById(`${role}-login`).classList.add('active');

        // Update demo tab
        document.querySelectorAll('.demo-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`[data-demo="${role}"]`).classList.add('active');

        // Update demo info
        document.querySelectorAll('.demo-info').forEach(info => {
            info.classList.remove('active');
        });
        document.getElementById(`${role}-demo`).classList.add('active');

        this.currentRole = role;

        // Add switch animation
        const activeForm = document.getElementById(`${role}-login`);
        activeForm.style.animation = 'none';
        setTimeout(() => {
            activeForm.style.animation = 'fadeIn 0.5s ease';
        }, 10);
    }

    // Switch demo credentials display
    switchDemo(demo) {
        document.querySelectorAll('.demo-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`[data-demo="${demo}"]`).classList.add('active');

        document.querySelectorAll('.demo-info').forEach(info => {
            info.classList.remove('active');
        });
        document.getElementById(`${demo}-demo`).classList.add('active');
    }

    // Auto-fill demo credentials
    autoFillCredentials(role) {
        const credentials = this.demoCredentials[role];
        const form = document.getElementById(`${role}Form`);
        
        if (!form) return;

        // Fill email
        const emailInput = form.querySelector('input[type="email"]');
        if (emailInput) {
            emailInput.value = credentials.email;
            this.validateField(emailInput);
        }

        // Fill password
        const passwordInput = form.querySelector('input[type="password"]');
        if (passwordInput) {
            passwordInput.value = credentials.password;
            this.validateField(passwordInput);
        }

        // Fill role-specific fields
        if (role === 'doctor') {
            const licenseInput = form.querySelector('input[name="license"]');
            if (licenseInput) {
                licenseInput.value = credentials.license;
                this.validateField(licenseInput);
            }
        } else if (role === 'therapist') {
            const therapistIdInput = form.querySelector('input[name="therapistId"]');
            if (therapistIdInput) {
                therapistIdInput.value = credentials.therapistId;
                this.validateField(therapistIdInput);
            }
        }

        // Switch to the corresponding role
        this.switchRole(role);
    }

    // Add focus effect to input
    addFocusEffect(input) {
        const inputGroup = input.closest('.input-group');
        const icon = inputGroup.querySelector('i');
        
        inputGroup.style.transform = 'scale(1.02)';
        if (icon) {
            icon.style.color = '#2d5a27';
            icon.style.transform = 'scale(1.1)';
        }
    }

    // Remove focus effect from input
    removeFocusEffect(input) {
        const inputGroup = input.closest('.input-group');
        const icon = inputGroup.querySelector('i');
        
        inputGroup.style.transform = 'scale(1)';
        if (icon) {
            icon.style.color = '#4a7c59';
            icon.style.transform = 'scale(1)';
        }
    }

    // Validate individual field
    validateField(input) {
        const formGroup = input.closest('.form-group');
        const value = input.value.trim();
        const fieldName = input.name;
        
        // Remove existing messages
        const existingMessage = formGroup.querySelector('.error-message, .success-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Remove existing classes
        formGroup.classList.remove('error', 'success');

        if (!value) {
            formGroup.classList.add('error');
            this.showFieldMessage(formGroup, 'This field is required', 'error');
            return false;
        }

        // Email validation
        if (fieldName === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                formGroup.classList.add('error');
                this.showFieldMessage(formGroup, 'Please enter a valid email address', 'error');
                return false;
            }
        }

        // Password validation
        if (fieldName === 'password') {
            if (value.length < 6) {
                formGroup.classList.add('error');
                this.showFieldMessage(formGroup, 'Password must be at least 6 characters', 'error');
                return false;
            }
        }

        // License validation
        if (fieldName === 'license') {
            if (value.length < 6) {
                formGroup.classList.add('error');
                this.showFieldMessage(formGroup, 'License number must be at least 6 characters', 'error');
                return false;
            }
        }

        // Therapist ID validation
        if (fieldName === 'therapistId') {
            if (value.length < 3) {
                formGroup.classList.add('error');
                this.showFieldMessage(formGroup, 'Therapist ID must be at least 3 characters', 'error');
                return false;
            }
        }

        formGroup.classList.add('success');
        this.showFieldMessage(formGroup, 'Looks good!', 'success');
        return true;
    }

    // Show field validation message
    showFieldMessage(formGroup, message, type) {
        const messageElement = document.createElement('span');
        messageElement.className = `${type}-message`;
        messageElement.textContent = message;
        formGroup.appendChild(messageElement);

        // Auto-remove success messages
        if (type === 'success') {
            setTimeout(() => {
                if (messageElement.parentNode) {
                    messageElement.remove();
                }
            }, 2000);
        }
    }

    // Handle login form submission
    async handleLogin(role) {
        if (this.isLoading) return;

        const form = document.getElementById(`${role}Form`);
        const formData = new FormData(form);
        
        // Validate all fields
        const inputs = form.querySelectorAll('input[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        if (!isValid) {
            this.showNotification('Please fix the errors above', 'error');
            return;
        }

        // Start loading state
        this.setLoadingState(true);

        // Simulate API call
        try {
            const loginData = {
                email: formData.get('email'),
                password: formData.get('password'),
                role: role
            };

            // Add role-specific data
            if (role === 'doctor') {
                loginData.license = formData.get('license');
            } else if (role === 'therapist') {
                loginData.therapistId = formData.get('therapistId');
            }

            // Simulate network delay
            await this.simulateLogin(loginData);
            
            // Show success and redirect
            this.showSuccessModal(role, loginData.email);
            
        } catch (error) {
            this.showNotification('Login failed. Please check your credentials.', 'error');
        } finally {
            this.setLoadingState(false);
        }
    }

    // Simulate login API call
    simulateLogin(loginData) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Check against demo credentials
                const demoCreds = this.demoCredentials[loginData.role];
                let isValid = false;

                if (loginData.role === 'patient') {
                    isValid = loginData.email === demoCreds.email && 
                             loginData.password === demoCreds.password;
                } else if (loginData.role === 'doctor') {
                    isValid = loginData.email === demoCreds.email && 
                             loginData.password === demoCreds.password &&
                             loginData.license === demoCreds.license;
                } else if (loginData.role === 'therapist') {
                    isValid = loginData.email === demoCreds.email && 
                             loginData.password === demoCreds.password &&
                             loginData.therapistId === demoCreds.therapistId;
                }

                if (isValid) {
                    // Store user session
                    localStorage.setItem('panchsetu_user', JSON.stringify({
                        role: loginData.role,
                        email: loginData.email,
                        loginTime: new Date().toISOString()
                    }));
                    resolve();
                } else {
                    reject(new Error('Invalid credentials'));
                }
            }, 2000);
        });
    }

    // Set loading state
    setLoadingState(loading) {
        this.isLoading = loading;
        const loginBtn = document.querySelector(`#${this.currentRole}Form .btn-login`);
        
        if (loading) {
            loginBtn.classList.add('loading');
            loginBtn.disabled = true;
        } else {
            loginBtn.classList.remove('loading');
            loginBtn.disabled = false;
        }
    }

    // Show success modal
    showSuccessModal(role, email) {
        const modal = document.getElementById('successModal');
        const welcomeMessage = document.getElementById('welcomeMessage');
        
        const roleNames = {
            patient: 'Patient',
            doctor: 'Doctor',
            therapist: 'Therapist'
        };

        welcomeMessage.textContent = `Welcome back, ${roleNames[role]}!`;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';

        // Redirect after delay
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 3000);
    }

    // Show notification
    showNotification(message, type) {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'error' ? 'exclamation-circle' : 'check-circle'}"></i>
                <span>${message}</span>
            </div>
        `;

        // Add styles
        const style = document.createElement('style');
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 1001;
                padding: 1rem 1.5rem;
                border-radius: 10px;
                color: white;
                font-weight: 500;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
                animation: slideInRight 0.3s ease;
            }
            .notification-error {
                background: linear-gradient(135deg, #e74c3c, #c0392b);
            }
            .notification-success {
                background: linear-gradient(135deg, #27ae60, #229954);
            }
            .notification-content {
                display: flex;
                align-items: center;
                gap: 0.5rem;
            }
            @keyframes slideInRight {
                from {
                    opacity: 0;
                    transform: translateX(100px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(notification);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideInRight 0.3s ease reverse';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.remove();
                    }
                }, 300);
            }
        }, 5000);
    }
}

// Password toggle functionality
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const toggle = input.parentNode.querySelector('.password-toggle i');
    
    if (input.type === 'password') {
        input.type = 'text';
        toggle.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        toggle.className = 'fas fa-eye';
    }
}

// Initialize login manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new LoginManager();
});

// Add smooth animations for form elements
document.addEventListener('DOMContentLoaded', () => {
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            animation: slideInUp 0.6s ease both;
        }
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const activeForm = document.querySelector('.login-form.active');
        if (activeForm) {
            const submitBtn = activeForm.querySelector('.btn-login');
            if (submitBtn && !submitBtn.disabled) {
                submitBtn.click();
            }
        }
    }
});

// Add form auto-save functionality
document.addEventListener('DOMContentLoaded', () => {
    // Save form data to localStorage
    document.querySelectorAll('input').forEach(input => {
        const key = `panchsetu_${input.name}_${input.closest('.login-form').id}`;
        
        // Load saved data
        const savedValue = localStorage.getItem(key);
        if (savedValue && !input.value) {
            input.value = savedValue;
        }
        
        // Save on input
        input.addEventListener('input', () => {
            localStorage.setItem(key, input.value);
        });
    });
});
