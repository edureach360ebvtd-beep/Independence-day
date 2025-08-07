// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Observe all animation elements
    const animationElements = document.querySelectorAll('.fade-in-up, .fade-in, .slide-in-from-left, .slide-in-from-right');
    animationElements.forEach(el => {
        observer.observe(el);
    });

    // Get form elements
    const form = document.getElementById('participationForm');
    const fullNameInput = document.getElementById('fullName');
    const organizationInput = document.getElementById('organization');
    const cityInput = document.getElementById('city');
    const stateInput = document.getElementById('state');
    const gradeSubjectInput = document.getElementById('gradeSubject');
    const visionTextarea = document.getElementById('vision');
    const sankalpTextarea = document.getElementById('sankalp');
    const photoInput = document.getElementById('photo');
    const videoInput = document.getElementById('video');
    
    // Get counter elements
    const visionCounter = document.getElementById('visionCount');
    const sankalpCounter = document.getElementById('sankalpCount');
    
    // Get certificate name element
    const liveCertificateName = document.getElementById('liveCertificateName');
    
    // Get progress bar
    const submitProgress = document.getElementById('submitProgress');
    const progressBar = submitProgress.querySelector('.progress-bar');

    // Live certificate name update function
    function updateCertificateName() {
        const name = fullNameInput.value.trim();
        if (name) {
            liveCertificateName.textContent = name;
            liveCertificateName.style.fontSize = name.length > 20 ? '2.5rem' : '3.5rem';
        } else {
            liveCertificateName.textContent = '[Your Name Here]';
            liveCertificateName.style.fontSize = '3.5rem';
        }
    }

    // Character counter update function
    function updateCharacterCount(textarea, counter, maxLength) {
        const currentLength = textarea.value.length;
        counter.textContent = currentLength;
        
        // Change color based on remaining characters
        const remaining = maxLength - currentLength;
        if (remaining < 30) {
            counter.style.color = '#dc3545'; // Red
        } else if (remaining < 60) {
            counter.style.color = '#fd7e14'; // Orange
        } else {
            counter.style.color = '#6c757d'; // Gray
        }

        // Prevent exceeding max length
        if (currentLength > maxLength) {
            textarea.value = textarea.value.substring(0, maxLength);
            counter.textContent = maxLength;
        }
    }

    // Event listeners for live updates
    if (fullNameInput && liveCertificateName) {
        fullNameInput.addEventListener('input', updateCertificateName);
        fullNameInput.addEventListener('keyup', updateCertificateName);
        fullNameInput.addEventListener('paste', function() {
            setTimeout(updateCertificateName, 10);
        });
    }

    // Character counters for textareas
    if (visionTextarea && visionCounter) {
        visionTextarea.addEventListener('input', function() {
            updateCharacterCount(this, visionCounter, 300);
        });
        // Initialize counter
        updateCharacterCount(visionTextarea, visionCounter, 300);
    }

    if (sankalpTextarea && sankalpCounter) {
        sankalpTextarea.addEventListener('input', function() {
            updateCharacterCount(this, sankalpCounter, 300);
        });
        // Initialize counter
        updateCharacterCount(sankalpTextarea, sankalpCounter, 300);
    }

    // File upload validation
    if (photoInput) {
        photoInput.addEventListener('change', function() {
            const file = this.files[0];
            if (file) {
                // Validate file type
                if (!file.type.startsWith('image/')) {
                    showNotification('Please select a valid image file (JPG, PNG, GIF, etc.).', 'error');
                    this.value = '';
                    return;
                }
                // Validate file size (5MB limit)
                if (file.size > 5 * 1024 * 1024) {
                    showNotification('Image file size should be less than 5MB.', 'error');
                    this.value = '';
                    return;
                }
                showNotification('Photo uploaded successfully!', 'success');
            }
        });
    }

    if (videoInput) {
        videoInput.addEventListener('change', function() {
            const file = this.files[0];
            if (file) {
                // Validate file type
                if (!file.type.startsWith('video/')) {
                    showNotification('Please select a valid video file (MP4, MOV, AVI, etc.).', 'error');
                    this.value = '';
                    return;
                }
                // Validate file size (50MB limit)
                if (file.size > 50 * 1024 * 1024) {
                    showNotification('Video file size should be less than 50MB.', 'error');
                    this.value = '';
                    return;
                }
                showNotification('Video uploaded successfully!', 'success');
            }
        });
    }

    // Form validation and submission
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Clear previous error states
            clearAllErrors();

            let isValid = true;
            let firstInvalidField = null;

            // Validate required fields
            const requiredFields = [
                { field: fullNameInput, name: 'Full Name' },
                { field: organizationInput, name: 'School/Organization' },
                { field: cityInput, name: 'City' },
                { field: stateInput, name: 'State' },
                { field: gradeSubjectInput, name: 'Grade/Subject Taught' },
                { field: visionTextarea, name: 'Vision' },
                { field: sankalpTextarea, name: 'Sankalp (Commitment)' }
            ];

            requiredFields.forEach(({ field, name }) => {
                if (!field || !field.value.trim()) {
                    addFieldError(field, `${name} is required`);
                    isValid = false;
                    if (!firstInvalidField) firstInvalidField = field;
                }
            });

            // Validate character limits
            if (visionTextarea && visionTextarea.value.length > 300) {
                addFieldError(visionTextarea, 'Vision must be 300 characters or less');
                isValid = false;
                if (!firstInvalidField) firstInvalidField = visionTextarea;
            }

            if (sankalpTextarea && sankalpTextarea.value.length > 300) {
                addFieldError(sankalpTextarea, 'Sankalp must be 300 characters or less');
                isValid = false;
                if (!firstInvalidField) firstInvalidField = sankalpTextarea;
            }

            if (!isValid) {
                // Focus on first invalid field
                if (firstInvalidField) {
                    firstInvalidField.focus();
                    firstInvalidField.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                
                const errorCount = form.querySelectorAll('.is-invalid').length;
                showNotification(`Please fill in all required fields. ${errorCount} field(s) need attention.`, 'error');
                return;
            }

            // If form is valid, simulate submission with progress bar
            simulateFormSubmission();
        });
    }

    // Form validation helper functions
    function clearAllErrors() {
        const invalidFields = form.querySelectorAll('.is-invalid');
        invalidFields.forEach(field => {
            field.classList.remove('is-invalid');
            const feedback = field.parentNode.querySelector('.invalid-feedback');
            if (feedback) feedback.remove();
        });
    }

    function addFieldError(field, message) {
        if (!field) return;
        
        field.classList.add('is-invalid');
        
        // Remove existing error message
        const existingFeedback = field.parentNode.querySelector('.invalid-feedback');
        if (existingFeedback) existingFeedback.remove();
        
        // Add new error message
        const feedback = document.createElement('div');
        feedback.className = 'invalid-feedback';
        feedback.textContent = message;
        field.parentNode.appendChild(feedback);
    }

    // Simulate form submission with progress bar
    function simulateFormSubmission() {
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        
        // Show progress bar
        submitProgress.style.display = 'block';
        submitButton.disabled = true;
        submitButton.innerHTML = '<i class="bi bi-hourglass-split me-2"></i>Submitting...';
        
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress > 100) progress = 100;
            
            progressBar.style.width = progress + '%';
            progressBar.setAttribute('aria-valuenow', progress);
            
            if (progress >= 100) {
                clearInterval(interval);
                
                setTimeout(() => {
                    // Hide progress bar
                    submitProgress.style.display = 'none';
                    submitButton.disabled = false;
                    submitButton.innerHTML = originalText;
                    
                    // Show success message
                    showNotification('Thank you for your submission! Your entry has been recorded for Shiksha Ke Sipahi 2025. Check your certificate below!', 'success');
                    
                    // Scroll to certificate section
                    setTimeout(() => {
                        const certificateSection = document.getElementById('certificate');
                        if (certificateSection) {
                            certificateSection.scrollIntoView({ 
                                behavior: 'smooth',
                                block: 'center'
                            });
                        }
                    }, 1000);
                    
                    // Reset progress bar
                    progressBar.style.width = '0%';
                    progressBar.setAttribute('aria-valuenow', '0');
                    
                }, 500);
            }
        }, 100);
    }

    // Notification system
    function showNotification(message, type) {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification-toast');
        existingNotifications.forEach(notification => notification.remove());

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `alert alert-${type === 'success' ? 'success' : 'danger'} notification-toast`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            max-width: 400px;
            z-index: 9999;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            border-radius: 8px;
            animation: slideInRight 0.3s ease-out;
        `;
        
        notification.innerHTML = `
            <div class="d-flex justify-content-between align-items-start">
                <div class="flex-grow-1">
                    <i class="bi ${type === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill'} me-2"></i>
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-sm ms-2" onclick="this.parentElement.parentElement.remove()"></button>
            </div>
        `;

        // Add to document
        document.body.appendChild(notification);

        // Auto-remove after 6 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.style.animation = 'slideOutRight 0.3s ease-in forwards';
                setTimeout(() => notification.remove(), 300);
            }
        }, 6000);
    }

    // Add notification animations to head
    const notificationStyles = document.createElement('style');
    notificationStyles.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        @media (max-width: 576px) {
            .notification-toast {
                left: 20px !important;
                right: 20px !important;
                max-width: none !important;
            }
        }
    `;
    document.head.appendChild(notificationStyles);

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Particle effect for hero section (optional enhancement)
    function createParticles() {
        const heroSection = document.querySelector('.hero-section');
        if (!heroSection) return;

        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 2px;
                height: 2px;
                background-color: rgba(255, 153, 51, 0.5);
                border-radius: 50%;
                animation: float ${3 + Math.random() * 4}s ease-in-out infinite;
                animation-delay: ${Math.random() * 2}s;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                z-index: 1;
            `;
            heroSection.appendChild(particle);
        }
    }

    // Add float animation for particles
    const particleStyles = document.createElement('style');
    particleStyles.textContent = `
        @keyframes float {
            0%, 100% {
                transform: translateY(0px) rotate(0deg);
                opacity: 1;
            }
            50% {
                transform: translateY(-20px) rotate(180deg);
                opacity: 0.5;
            }
        }
    `;
    document.head.appendChild(particleStyles);

    // Initialize particles
    createParticles();

    // Enhanced form interactions
    const formControls = document.querySelectorAll('.form-control');
    formControls.forEach(control => {
        control.addEventListener('focus', function() {
            this.classList.remove('is-invalid');
            const feedback = this.parentNode.querySelector('.invalid-feedback');
            if (feedback) feedback.remove();
        });
        
        control.addEventListener('blur', function() {
            if (this.hasAttribute('required') && !this.value.trim()) {
                this.style.borderColor = '#ffc107';
            }
        });
        
        control.addEventListener('input', function() {
            if (this.hasAttribute('required') && this.value.trim()) {
                this.style.borderColor = '#198754';
            }
        });
    });

    // Add hover effects to participant cards
    const participantCards = document.querySelectorAll('.participant-card');
    participantCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add hover effects to benefit cards
    const benefitCards = document.querySelectorAll('.benefit-card');
    benefitCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.benefit-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
                icon.style.transition = 'all 0.3s ease';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.benefit-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });

    // WhatsApp button enhancement
    const whatsappButton = document.querySelector('.whatsapp-float');
    if (whatsappButton) {
        whatsappButton.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 1s infinite';
        });
        
        whatsappButton.addEventListener('mouseleave', function() {
            this.style.animation = 'none';
        });
    }

    // Add pulse animation
    const pulseStyles = document.createElement('style');
    pulseStyles.textContent = `
        @keyframes pulse {
            0% {
                box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.7);
            }
            70% {
                box-shadow: 0 0 0 10px rgba(37, 211, 102, 0);
            }
            100% {
                box-shadow: 0 0 0 0 rgba(37, 211, 102, 0);
            }
        }
    `;
    document.head.appendChild(pulseStyles);

    // Initialize certificate name on page load
    updateCertificateName();

    console.log('Shiksha Ke Sipahi 2025 application initialized successfully!');
});