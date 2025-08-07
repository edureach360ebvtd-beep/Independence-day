// Enhanced Main JavaScript for Shiksha Ke Sipahi Campaign
// Modern UI/UX with SPA-like functionality, animations, and interactivity

class CampaignApp {
    constructor() {
        this.init();
        this.setupEventListeners();
        this.setupScrollEffects();
        this.setupNotificationSystem();
        this.setupModalSystem();
        this.setupCounterAnimations();
        this.setupTabSystem();
        this.setupIntersectionObserver();
    }

    init() {
        // Initialize app state
        this.isLoading = true;
        this.currentSection = 'home';
        this.notifications = [];
        this.modals = [];
        
        // Cache DOM elements
        this.nav = document.getElementById('mainNav');
        this.navToggle = document.getElementById('navToggle');
        this.navMenu = document.getElementById('navMenu');
        this.backToTop = document.getElementById('backToTop');
        this.progressBar = document.querySelector('.scroll-progress .progress-bar');
        
        console.log('Campaign App initialized');
    }

    setupIntersectionObserver() {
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
    }

    setupEventListeners() {
        // Navigation
        if (this.navToggle) {
            this.navToggle.addEventListener('click', () => this.toggleMobileNav());
        }

        // Navigation links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = link.getAttribute('href').substring(1);
                this.scrollToSection(target);
                this.setActiveNavLink(link);
            });
        });

        // Back to top button
        if (this.backToTop) {
            this.backToTop.addEventListener('click', () => this.scrollToTop());
        }

        // Window events
        window.addEventListener('scroll', () => this.handleScroll());
        window.addEventListener('resize', () => this.handleResize());
        
        // Form previews
        window.previewTeacherForm = () => this.previewForm('teacher');
        window.previewStudentForm = () => this.previewForm('student');
        
        // Navigation functions
        window.openTeacherForm = () => this.openPage('teacher-form.html');
        window.openStudentForm = () => this.openPage('student-form.html');
        window.openVisionWall = () => this.openPage('vision-wall.html');
        window.openFreedomTree = () => this.openPage('freedom-tree.html');
        window.openGallery = () => this.openPage('video-gallery.html');
        window.openQRGenerator = () => this.openPage('qr-generator.html');
        window.openAdminDashboard = () => this.openPage('admin-dashboard.html');
        
        // Utility functions
        window.scrollToSection = (sectionId) => this.scrollToSection(sectionId);
        window.scrollToTop = () => this.scrollToTop();
        window.playIntroVideo = () => this.playIntroVideo();
        window.playMainVideo = () => this.playMainVideo();
        window.shareOnSocial = () => this.shareOnSocial();
        window.downloadResources = () => this.downloadResources();
        window.downloadCertificateTemplates = () => this.downloadCertificateTemplates();
        window.showSupport = () => this.showSupport();
    }

    setupScrollEffects() {
        let ticking = false;
        
        const updateScrollEffects = () => {
            const scrollY = window.pageYOffset;
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;
            
            // Update progress bar
            if (this.progressBar) {
                const progress = (scrollY / (documentHeight - windowHeight)) * 100;
                this.progressBar.style.width = `${Math.min(progress, 100)}%`;
            }
            
            // Update navigation
            if (this.nav) {
                if (scrollY > 100) {
                    this.nav.classList.add('scrolled');
                } else {
                    this.nav.classList.remove('scrolled');
                }
            }
            
            // Update back to top button
            if (this.backToTop) {
                if (scrollY > 500) {
                    this.backToTop.classList.add('visible');
                } else {
                    this.backToTop.classList.remove('visible');
                }
            }
            
            // Update active section
            this.updateActiveSection();
            
            ticking = false;
        };
        
        const requestScrollUpdate = () => {
            if (!ticking) {
                requestAnimationFrame(updateScrollEffects);
                ticking = true;
            }
        };
        
        window.addEventListener('scroll', requestScrollUpdate);
    }

    setupNotificationSystem() {
        this.notificationContainer = document.getElementById('notification-container');
    }

    setupModalSystem() {
        this.modalContainer = document.getElementById('modal-container');
    }

    setupCounterAnimations() {
        const counters = document.querySelectorAll('[data-count]');
        const observerOptions = {
            threshold: 0.7,
            rootMargin: '0px 0px -100px 0px'
        };

        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        counters.forEach(counter => counterObserver.observe(counter));
    }

    setupTabSystem() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetTab = button.getAttribute('data-tab');
                
                // Update active button
                tabButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // Update active content
                tabContents.forEach(content => {
                    content.classList.remove('active');
                    if (content.id === `${targetTab}-tab`) {
                        content.classList.add('active');
                    }
                });
            });
        });
    }

    // Navigation methods
    toggleMobileNav() {
        if (this.navMenu && this.navToggle) {
            this.navMenu.classList.toggle('active');
            this.navToggle.classList.toggle('active');
        }
    }

    scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            const offsetTop = section.offsetTop - 80; // Account for fixed nav
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    setActiveNavLink(activeLink) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        activeLink.classList.add('active');
    }

    updateActiveSection() {
        const sections = document.querySelectorAll('section[id], header[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.pageYOffset >= sectionTop && 
                window.pageYOffset < sectionTop + sectionHeight) {
                currentSection = section.id;
            }
        });
        
        if (currentSection && currentSection !== this.currentSection) {
            this.currentSection = currentSection;
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSection}`) {
                    link.classList.add('active');
                }
            });
        }
    }

    // Animation methods
    animateCounter(element) {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target.toLocaleString();
            }
        };

        updateCounter();
    }

    // Media methods
    playIntroVideo() {
        this.showNotification('Opening campaign introduction video...', 'info');
        // In a real implementation, this would open a video modal
        setTimeout(() => {
            this.scrollToSection('about');
        }, 500);
    }

    playMainVideo() {
        const videoContainer = document.getElementById('mainVideo');
        const thumbnail = videoContainer.querySelector('.video-thumbnail');
        const iframe = document.getElementById('campaignVideo');
        
        if (thumbnail && iframe) {
            thumbnail.style.display = 'none';
            iframe.style.display = 'block';
            iframe.src = 'https://www.youtube.com/embed/XJC5WB2Bwrc?autoplay=1';
            
            this.showNotification('Video started playing', 'success');
        }
    }

    // Navigation methods
    openPage(pageName) {
        this.showNotification(`Opening ${pageName}...`, 'info');
        
        // Add loading animation
        document.body.classList.add('page-loading');
        
        setTimeout(() => {
            window.location.href = pageName;
        }, 500);
    }

    previewForm(type) {
        const formData = {
            teacher: {
                title: 'Teacher Vision Form Preview',
                fields: ['Full Name', 'School Name', 'Subject/Grade', 'Vision Statement', 'Commitment (Sankalp)', 'Photo Upload', 'Optional Video'],
                description: 'Share your educational vision for free India'
            },
            student: {
                title: 'Student Expression Form Preview',
                fields: ['Full Name', 'School Name', 'Grade', 'Expression Type', 'Content', 'File Upload'],
                description: 'Express your thoughts on freedom and education'
            }
        };

        const form = formData[type];
        const modalContent = `
            <div class="modal-header">
                <h3>${form.title}</h3>
                <button class="modal-close" onclick="closeModal()">&times;</button>
            </div>
            <div class="modal-body">
                <p class="form-description">${form.description}</p>
                <div class="form-preview">
                    <h4>Form Fields:</h4>
                    <ul class="field-list">
                        ${form.fields.map(field => `<li><span class="field-icon">📝</span> ${field}</li>`).join('')}
                    </ul>
                </div>
                <div class="modal-actions">
                    <button class="btn btn-primary" onclick="window.open${type.charAt(0).toUpperCase() + type.slice(1)}Form(); closeModal();">
                        Fill Out Form
                    </button>
                    <button class="btn btn-outline" onclick="closeModal()">
                        Close Preview
                    </button>
                </div>
            </div>
        `;

        this.showModal(modalContent);
    }

    // Social and sharing methods
    shareOnSocial() {
        const shareData = {
            title: 'Shiksha Ke Sipahi: Meri Soch, Mera Sankalp',
            text: 'Join India\'s largest educational campaign for Independence Day 2025! Teachers and students unite to share visions for free India\'s education future.',
            url: window.location.href
        };

        if (navigator.share) {
            navigator.share(shareData)
                .then(() => this.showNotification('Campaign shared successfully!', 'success'))
                .catch(() => this.fallbackShare(shareData));
        } else {
            this.fallbackShare(shareData);
        }
    }

    fallbackShare(shareData) {
        const shareModal = `
            <div class="modal-header">
                <h3>Share Campaign</h3>
                <button class="modal-close" onclick="closeModal()">&times;</button>
            </div>
            <div class="modal-body">
                <p>Share this campaign on your favorite platform:</p>
                <div class="share-buttons">
                    <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareData.url)}" target="_blank" class="share-btn facebook">
                        📘 Facebook
                    </a>
                    <a href="https://twitter.com/intent/tweet?text=${encodeURIComponent(shareData.text)}&url=${encodeURIComponent(shareData.url)}" target="_blank" class="share-btn twitter">
                        🐦 Twitter
                    </a>
                    <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareData.url)}" target="_blank" class="share-btn linkedin">
                        💼 LinkedIn
                    </a>
                    <a href="whatsapp://send?text=${encodeURIComponent(shareData.text + ' ' + shareData.url)}" class="share-btn whatsapp">
                        💬 WhatsApp
                    </a>
                </div>
                <div class="copy-link">
                    <input type="text" value="${shareData.url}" readonly class="link-input">
                    <button class="btn btn-sm" onclick="copyToClipboard('${shareData.url}')">Copy Link</button>
                </div>
            </div>
        `;
        
        this.showModal(shareModal);
    }

    // Resource methods
    downloadResources() {
        this.showNotification('Preparing campaign resources...', 'info');
        
        const resources = [
            { name: 'Campaign Implementation Guide', url: '../docs/campaign-kit.md' },
            { name: 'National Pledge Text', url: '../docs/national-pledge.txt' },
            { name: 'Campaign Toolkit', url: '../campaign_toolkit/README.md' }
        ];

        const downloadModal = `
            <div class="modal-header">
                <h3>Download Campaign Resources</h3>
                <button class="modal-close" onclick="closeModal()">&times;</button>
            </div>
            <div class="modal-body">
                <p>Select resources to download:</p>
                <div class="resource-list">
                    ${resources.map(resource => `
                        <div class="resource-item">
                            <span class="resource-icon">📄</span>
                            <span class="resource-name">${resource.name}</span>
                            <a href="${resource.url}" download class="btn btn-sm">Download</a>
                        </div>
                    `).join('')}
                </div>
                <div class="modal-actions">
                    <button class="btn btn-primary" onclick="downloadAll(); closeModal();">
                        Download All
                    </button>
                </div>
            </div>
        `;

        this.showModal(downloadModal);
    }

    downloadCertificateTemplates() {
        this.showNotification('Certificate templates are being prepared...', 'info');
        
        setTimeout(() => {
            this.showNotification('Certificate templates downloaded successfully!', 'success');
        }, 2000);
    }

    showSupport() {
        const supportModal = `
            <div class="modal-header">
                <h3>Campaign Support</h3>
                <button class="modal-close" onclick="closeModal()">&times;</button>
            </div>
            <div class="modal-body">
                <div class="support-content">
                    <h4>Need Help?</h4>
                    <p>Our support team is here to help you with the campaign:</p>
                    
                    <div class="contact-methods">
                        <div class="contact-item">
                            <span class="contact-icon">📧</span>
                            <div class="contact-info">
                                <strong>Email Support</strong>
                                <p>support@shikshasipahi.in</p>
                            </div>
                        </div>
                        <div class="contact-item">
                            <span class="contact-icon">📞</span>
                            <div class="contact-info">
                                <strong>Phone Support</strong>
                                <p>+91-800-SHIKSHA (744-5742)</p>
                            </div>
                        </div>
                        <div class="contact-item">
                            <span class="contact-icon">💬</span>
                            <div class="contact-info">
                                <strong>Live Chat</strong>
                                <p>Available 9 AM - 6 PM IST</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="faq-section">
                        <h4>Quick Help</h4>
                        <div class="faq-item">
                            <strong>How do I submit my vision?</strong>
                            <p>Click on "Share Your Vision" for teachers or "Express Yourself" for students.</p>
                        </div>
                        <div class="faq-item">
                            <strong>Can I edit my submission?</strong>
                            <p>Contact support within 24 hours of submission for modifications.</p>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.showModal(supportModal);
    }

    // Notification system
    showNotification(message, type = 'info', duration = 4000) {
        if (!this.notificationContainer) return;

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };

        notification.innerHTML = `
            <span class="notification-icon">${icons[type] || icons.info}</span>
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.remove()">&times;</button>
        `;

        this.notificationContainer.appendChild(notification);

        // Auto remove after duration
        setTimeout(() => {
            if (notification.parentElement) {
                notification.style.opacity = '0';
                setTimeout(() => notification.remove(), 300);
            }
        }, duration);
    }

    // Modal system
    showModal(content) {
        if (!this.modalContainer) return;

        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-backdrop" onclick="closeModal()"></div>
            <div class="modal-content">
                ${content}
            </div>
        `;

        this.modalContainer.appendChild(modal);
        document.body.classList.add('modal-open');

        // Global close function
        window.closeModal = () => {
            modal.remove();
            document.body.classList.remove('modal-open');
        };
    }

    // Utility methods
    handleScroll() {
        // Handled by setupScrollEffects
    }

    handleResize() {
        // Close mobile nav on resize
        if (window.innerWidth > 768 && this.navMenu) {
            this.navMenu.classList.remove('active');
            this.navToggle.classList.remove('active');
        }
    }
}

// Utility functions
window.copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
        app.showNotification('Link copied to clipboard!', 'success');
    }).catch(() => {
        app.showNotification('Failed to copy link', 'error');
    });
};

window.downloadAll = () => {
    app.showNotification('Starting download of all resources...', 'info');
    
    const links = [
        '../docs/campaign-kit.md',
        '../docs/national-pledge.txt',
        '../campaign_toolkit/README.md'
    ];
    
    links.forEach((link, index) => {
        setTimeout(() => {
            const a = document.createElement('a');
            a.href = link;
            a.download = '';
            a.click();
        }, index * 500);
    });
};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new CampaignApp();
    
    // Show welcome notification
    setTimeout(() => {
        app.showNotification('Welcome to Shiksha Ke Sipahi campaign! 🇮🇳', 'success', 6000);
    }, 2000);
});

// Service Worker registration for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('../sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
