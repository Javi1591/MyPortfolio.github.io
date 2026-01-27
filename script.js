// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Dark Mode Toggle
const darkModeToggle = document.querySelector('.dark-mode-toggle');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

// Check for saved user preference, if any, on page load
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark' || (!currentTheme && prefersDarkScheme.matches)) {
    document.body.classList.add('dark-mode');
}

if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        
        // Save preference
        const theme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
        localStorage.setItem('theme', theme);
    });
}

// Check if elements exist before adding event listeners
if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuToggle.setAttribute('aria-expanded', navMenu.classList.contains('active'));
        
        // Animate hamburger menu
        const spans = mobileMenuToggle.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            if (mobileMenuToggle) {
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
                const spans = mobileMenuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        }
    });
});

// Smooth Scrolling for Navigation Links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        
        // Only handle internal links (those starting with #)
        if (targetId && targetId.startsWith('#')) {
            e.preventDefault();
            const targetSection = document.querySelector(targetId);
            const navbar = document.querySelector('.navbar');
            
            if (targetSection && navbar) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Intersection Observer for Fade-in Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Optionally unobserve after animation
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with fade-in classes
const fadeInElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');
fadeInElements.forEach(element => {
    observer.observe(element);
});

// Stagger animation for skill cards
const skillCards = document.querySelectorAll('.skill-card');
skillCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
});

// Stagger animation for project cards
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.15}s`;
});

// Stagger animation for gallery items
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.1}s`;
});

// Utility: Debounce function for performance
function debounce(func, wait = 10) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Navbar background change on scroll
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

// Navbar background change on scroll (debounced)
if (navbar) {
    const handleNavbarScroll = debounce(() => {
        const currentScroll = window.pageYOffset;
        
        // Add shadow when scrolled
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    }, 10);
    
    window.addEventListener('scroll', handleNavbarScroll, { passive: true });
}

// Active navigation link highlight (debounced)
if (navbar && navLinks.length > 0) {
    const handleActiveLink = debounce(() => {
        const sections = document.querySelectorAll('.section, .hero');
        const navbarHeight = navbar.offsetHeight;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - navbarHeight - 100;
            const sectionBottom = sectionTop + section.offsetHeight;
            const scrollPosition = window.scrollY;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                const sectionId = section.getAttribute('id');
                if (sectionId) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            }
        });
    }, 100);
    
    window.addEventListener('scroll', handleActiveLink, { passive: true });
}

// Parallax effect for hero section
const hero = document.querySelector('.hero');
if (hero) {
    const handleParallax = debounce(() => {
        const scrolled = window.pageYOffset;
        if (scrolled < window.innerHeight) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    }, 10);
    
    window.addEventListener('scroll', handleParallax, { passive: true });
}

// Gallery item click effect
if (galleryItems.length > 0) {
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
        
        // Add keyboard support
        item.setAttribute('tabindex', '0');
        item.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
}

// Add animation to progress bar when visible
const progressBar = document.querySelector('.progress-fill');
const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Trigger progress bar animation
            const targetWidth = getComputedStyle(progressBar).width;
            progressBar.style.width = '0%';
            setTimeout(() => {
                progressBar.style.width = targetWidth;
            }, 300);
            progressObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

if (progressBar) {
    progressObserver.observe(progressBar);
}

// Smooth scroll to top when clicking logo
const logo = document.querySelector('.logo');
if (logo) {
    logo.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Page load fade-in effect
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Update copyright year dynamically
    const currentYearElement = document.getElementById('currentYear');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
});

// Development console messages
console.log('%c🎮 Game Developer Portfolio', 'color: #0021A5; font-size: 20px; font-weight: bold;');
console.log('%c🐊 Go Gators!', 'color: #FA4616; font-size: 16px; font-weight: bold;');

// Contact Form Validation
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const formStatus = document.querySelector('.form-status');
    
    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Validation functions
    function validateName() {
        const value = nameInput.value.trim();
        const errorMsg = nameInput.nextElementSibling;
        
        if (value === '') {
            nameInput.classList.add('error');
            errorMsg.textContent = 'Name is required';
            return false;
        } else if (value.length < 2) {
            nameInput.classList.add('error');
            errorMsg.textContent = 'Name must be at least 2 characters';
            return false;
        } else {
            nameInput.classList.remove('error');
            errorMsg.textContent = '';
            return true;
        }
    }
    
    function validateEmail() {
        const value = emailInput.value.trim();
        const errorMsg = emailInput.nextElementSibling;
        
        if (value === '') {
            emailInput.classList.add('error');
            errorMsg.textContent = 'Email is required';
            return false;
        } else if (!emailRegex.test(value)) {
            emailInput.classList.add('error');
            errorMsg.textContent = 'Please enter a valid email address';
            return false;
        } else {
            emailInput.classList.remove('error');
            errorMsg.textContent = '';
            return true;
        }
    }
    
    function validateSubject() {
        const value = subjectInput.value.trim();
        const errorMsg = subjectInput.nextElementSibling;
        
        if (value === '') {
            subjectInput.classList.add('error');
            errorMsg.textContent = 'Subject is required';
            return false;
        } else {
            subjectInput.classList.remove('error');
            errorMsg.textContent = '';
            return true;
        }
    }
    
    function validateMessage() {
        const value = messageInput.value.trim();
        const errorMsg = messageInput.nextElementSibling;
        
        if (value === '') {
            messageInput.classList.add('error');
            errorMsg.textContent = 'Message is required';
            return false;
        } else if (value.length < 10) {
            messageInput.classList.add('error');
            errorMsg.textContent = 'Message must be at least 10 characters';
            return false;
        } else {
            messageInput.classList.remove('error');
            errorMsg.textContent = '';
            return true;
        }
    }
    
    // Real-time validation
    nameInput.addEventListener('blur', validateName);
    emailInput.addEventListener('blur', validateEmail);
    subjectInput.addEventListener('blur', validateSubject);
    messageInput.addEventListener('blur', validateMessage);
    
    // Form submission
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Validate all fields
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isSubjectValid = validateSubject();
        const isMessageValid = validateMessage();
        
        if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
            const submitBtn = contactForm.querySelector('.submit-btn');
            const btnText = submitBtn.querySelector('.btn-text');
            const btnLoading = submitBtn.querySelector('.btn-loading');
            
            // Show loading state
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
            formStatus.className = 'form-status';
            formStatus.style.display = 'none';
            
            // Simulate form submission (replace with actual form handling)
            setTimeout(() => {
                // Success
                formStatus.className = 'form-status success';
                formStatus.textContent = 'Thank you! Your message has been sent successfully.';
                contactForm.reset();
                
                // Remove loading state
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    formStatus.style.display = 'none';
                }, 5000);
                
                // In production, you would send the form data to a server:
                /*
                const formData = new FormData(contactForm);
                try {
                    const response = await fetch('/api/contact', {
                        method: 'POST',
                        body: formData
                    });
                    
                    if (response.ok) {
                        formStatus.className = 'form-status success';
                        formStatus.textContent = 'Thank you! Your message has been sent.';
                        contactForm.reset();
                    } else {
                        throw new Error('Failed to send message');
                    }
                } catch (error) {
                    formStatus.className = 'form-status error';
                    formStatus.textContent = 'Sorry, there was an error sending your message. Please try again.';
                } finally {
                    submitBtn.classList.remove('loading');
                    submitBtn.disabled = false;
                }
                */
            }, 1500);
        } else {
            // Focus on first error
            if (!isNameValid) nameInput.focus();
            else if (!isEmailValid) emailInput.focus();
            else if (!isSubjectValid) subjectInput.focus();
            else if (!isMessageValid) messageInput.focus();
        }
    });
}
