// Enhanced form validation JavaScript for all campaign forms

document.addEventListener('DOMContentLoaded', function() {
    // Teacher form character counters
    const visionTextarea = document.getElementById('vision');
    const sankalpTextarea = document.getElementById('sankalp');
    
    if (visionTextarea) {
        const visionCount = document.getElementById('vision-count');
        visionTextarea.addEventListener('input', function() {
            const length = this.value.length;
            const maxLength = 200;
            
            if (visionCount) {
                visionCount.textContent = length;
                
                if (length > maxLength * 0.9) {
                    visionCount.style.color = 'red';
                } else {
                    visionCount.style.color = '';
                }
            }
        });
    }
    
    if (sankalpTextarea) {
        const sankalpCount = document.getElementById('sankalp-count');
        sankalpTextarea.addEventListener('input', function() {
            const length = this.value.length;
            const maxLength = 200;
            
            if (sankalpCount) {
                sankalpCount.textContent = length;
                
                if (length > maxLength * 0.9) {
                    sankalpCount.style.color = 'red';
                } else {
                    sankalpCount.style.color = '';
                }
            }
        });
    }
    
    // Student form character counter
    const contentTextarea = document.getElementById('content');
    if (contentTextarea) {
        const contentCount = document.getElementById('content-count');
        contentTextarea.addEventListener('input', function() {
            const length = this.value.length;
            const maxLength = 500;
            
            if (contentCount) {
                contentCount.textContent = length;
                
                if (length > maxLength * 0.9) {
                    contentCount.style.color = 'red';
                } else {
                    contentCount.style.color = '';
                }
            }
        });
    }
    
    // Form submission handling
    const teacherForm = document.getElementById('teacher-form');
    if (teacherForm) {
        teacherForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const name = document.getElementById('teacher-name').value;
            const school = document.getElementById('school-name').value;
            const subject = document.getElementById('subject').value;
            const vision = document.getElementById('vision').value;
            const sankalp = document.getElementById('sankalp').value;
            
            if (!name || !school || !subject || !vision || !sankalp) {
                alert('Please fill in all required fields.');
                return;
            }
            
            if (vision.length > 200 || sankalp.length > 200) {
                alert('Please ensure your vision and sankalp are within 200 characters each.');
                return;
            }
            
            // Enhanced validation
            if (vision.length < 10 || sankalp.length < 10) {
                alert('Please provide more detailed vision and sankalp statements (minimum 10 characters each).');
                return;
            }
            
            // Add animation effect on submission
            const submitBtn = document.querySelector('#teacher-form .btn');
            if (submitBtn) {
                submitBtn.style.transform = 'scale(0.95)';
                submitBtn.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)';
                
                setTimeout(() => {
                    submitBtn.style.transform = 'scale(1)';
                    submitBtn.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
                }, 300);
            }
            
            // In a real implementation, this would send data to a server
            alert('Thank you for submitting your vision! You will receive your certificate shortly.\n\nYour Vision:\n' + vision + '\n\nYour Sankalp:\n' + sankalp);
            this.reset();
            
            // Reset character counters
            const visionCount = document.getElementById('vision-count');
            const sankalpCount = document.getElementById('sankalp-count');
            
            if (visionCount) visionCount.textContent = '0';
            if (sankalpCount) sankalpCount.textContent = '0';
            
            if (visionCount) visionCount.style.color = '';
            if (sankalpCount) sankalpCount.style.color = '';
        });
    }
    
    const studentForm = document.getElementById('student-form');
    if (studentForm) {
        studentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const name = document.getElementById('student-name').value;
            const school = document.getElementById('school-name').value;
            const grade = document.getElementById('grade').value;
            const expressionType = document.getElementById('expression-type').value;
            const content = document.getElementById('content').value;
            
            if (!name || !school || !grade || !expressionType || !content) {
                alert('Please fill in all required fields.');
                return;
            }
            
            if (content.length > 500) {
                alert('Please ensure your expression is within 500 characters.');
                return;
            }
            
            // Enhanced validation
            if (content.length < 20) {
                alert('Please provide a more detailed expression (minimum 20 characters).');
                return;
            }
            
            // Add animation effect on submission
            const submitBtn = document.querySelector('#student-form .btn');
            if (submitBtn) {
                submitBtn.style.transform = 'scale(0.95)';
                submitBtn.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)';
                
                setTimeout(() => {
                    submitBtn.style.transform = 'scale(1)';
                    submitBtn.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
                }, 300);
            }
            
            // In a real implementation, this would send data to a server
            alert('Thank you for sharing your expression! It will be displayed in the Grand Assembly.\n\nYour Expression:\n' + content);
            this.reset();
            
            // Reset character counter
            const contentCount = document.getElementById('content-count');
            if (contentCount) contentCount.textContent = '0';
            if (contentCount) contentCount.style.color = '';
        });
    }
    
    // Add focus effects to form inputs
    const formInputs = document.querySelectorAll('input, textarea, select');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.transform = 'scale(1.02)';
            this.style.boxShadow = '0 0 10px rgba(51, 102, 204, 0.5)';
        });
        
        input.addEventListener('blur', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '';
        });
    });
});
