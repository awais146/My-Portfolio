// Global variables
let isPortfolioDropdownOpen = false;
let isMobileMenuOpen = false;
let isMobilePortfolioDropdownOpen = false;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Initialize hero animation
    setTimeout(() => {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.classList.add('visible');
        }
    }, 100);

    // Initialize scroll animations
    initializeScrollAnimations();
    
    // Initialize skills animation
    initializeSkillsAnimation();
    
    // Initialize header scroll effect
    initializeHeaderScroll();
    
    // Initialize contact form
    initializeContactForm();
    
    // Initialize performance optimizations
    initializePerformanceOptimizations();
});

// Navigation functions
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
    
    // Close mobile menu if open
    if (isMobileMenuOpen) {
        toggleMobileMenu();
    }
    
    // Close portfolio dropdown if open
    if (isPortfolioDropdownOpen) {
        togglePortfolioDropdown();
    }
    
    if (isMobilePortfolioDropdownOpen) {
        toggleMobilePortfolioDropdown();
    }
}

// Dropdown functions
function togglePortfolioDropdown() {
    isPortfolioDropdownOpen = !isPortfolioDropdownOpen;
    const dropdown = document.getElementById('portfolioDropdown');
    if (dropdown) {
        dropdown.classList.toggle('show', isPortfolioDropdownOpen);
    }
}

function toggleMobileMenu() {
    isMobileMenuOpen = !isMobileMenuOpen;
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('show', isMobileMenuOpen);
    }
}

function toggleMobilePortfolioDropdown() {
    isMobilePortfolioDropdownOpen = !isMobilePortfolioDropdownOpen;
    const dropdown = document.getElementById('mobilePortfolioDropdown');
    const icon = document.querySelector('.mobile-dropdown-icon');
    
    if (dropdown) {
        dropdown.classList.toggle('show', isMobilePortfolioDropdownOpen);
    }
    
    if (icon) {
        icon.classList.toggle('rotated', isMobilePortfolioDropdownOpen);
    }
}

// Header scroll effect
function initializeHeaderScroll() {
    const header = document.getElementById('header');
    let isScrolled = false;

    const handleScroll = debounce(() => {
        const scrolled = window.scrollY > 20;
        
        if (scrolled !== isScrolled) {
            isScrolled = scrolled;
            if (header) {
                if (scrolled) {
                    header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
                } else {
                    header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
                }
            }
        }
    }, 10);

    window.addEventListener('scroll', handleScroll);
}

// Scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add staggered animation for grid items
                if (entry.target.classList.contains('thumbnail-item') || 
                    entry.target.classList.contains('video-item')) {
                    const siblings = Array.from(entry.target.parentNode.children);
                    const index = siblings.indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 100}ms`;
                }
            }
        });
    }, observerOptions);

    // Observe elements for animations
    const elementsToAnimate = [
        '.about-image-container',
        '.about-text',
        '.skill-item',
        '.thumbnail-item',
        '.video-item'
    ];

    elementsToAnimate.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((element, index) => {
            observer.observe(element);
        });
    });
}

// Skills animation
function initializeSkillsAnimation() {
    const skillsData = [
        { name: 'filmora', percentage: 90, color: '#00c4cc' },
        { name: 'photoshop', percentage: 75, color: '#31a8ff' },
        { name: 'canva', percentage: 90, color: '#00c4cc' }
    ];

    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkills(skillsData);
            }
        });
    }, { threshold: 0.3 });

    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }
}

function animateSkills(skillsData) {
    skillsData.forEach((skill, index) => {
        const percentageElement = document.getElementById(`${skill.name}-percentage`);
        const progressElement = document.getElementById(`${skill.name}-progress`);
        
        if (percentageElement && progressElement) {
            let currentPercentage = 0;
            const increment = skill.percentage / 50;
            
            const timer = setInterval(() => {
                currentPercentage += increment;
                if (currentPercentage >= skill.percentage) {
                    currentPercentage = skill.percentage;
                    clearInterval(timer);
                }
                
                percentageElement.textContent = Math.round(currentPercentage) + '%';
                progressElement.style.width = currentPercentage + '%';
            }, 20);
        }
    });
}

// Contact form with Formspree
function initializeContactForm() {
    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    const formMessage = document.getElementById('formMessage');

    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Show loading state
            submitBtn.disabled = true;
            btnText.style.display = 'none';
            btnLoading.style.display = 'flex';
            
            try {
                const formData = new FormData(form);
                const response = await fetch(form.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    showMessage('Thank you! Your message has been sent successfully. I\'ll get back to you soon.', 'success');
                    form.reset();
                } else {
                    throw new Error('Form submission failed');
                }
            } catch (error) {
                showMessage('Sorry, there was an error sending your message. Please try again or contact me directly.', 'error');
            } finally {
                // Reset button state
                submitBtn.disabled = false;
                btnText.style.display = 'inline';
                btnLoading.style.display = 'none';
            }
        });
    }

    function showMessage(text, type) {
        formMessage.textContent = text;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
}

// Performance optimizations
function initializePerformanceOptimizations() {
    // Lazy load images
    const images = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '1';
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
        imageObserver.observe(img);
    });

    // Add hover effects
    const portfolioItems = document.querySelectorAll('.thumbnail-item, .video-item');
    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Close dropdowns when clicking outside
document.addEventListener('click', function(event) {
    const portfolioDropdown = document.getElementById('portfolioDropdown');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobilePortfolioDropdown = document.getElementById('mobilePortfolioDropdown');
    
    // Close portfolio dropdown if clicking outside
    if (isPortfolioDropdownOpen && portfolioDropdown && !portfolioDropdown.contains(event.target) && !event.target.closest('.dropdown')) {
        togglePortfolioDropdown();
    }
    
    // Close mobile menu if clicking outside
    if (isMobileMenuOpen && mobileMenu && !mobileMenu.contains(event.target) && !event.target.closest('.mobile-menu-btn')) {
        toggleMobileMenu();
    }
    
    // Close mobile portfolio dropdown if clicking outside
    if (isMobilePortfolioDropdownOpen && mobilePortfolioDropdown && !mobilePortfolioDropdown.contains(event.target) && !event.target.closest('.mobile-dropdown')) {
        toggleMobilePortfolioDropdown();
    }
});

// Handle window resize
window.addEventListener('resize', function() {
    // Close mobile menu on desktop
    if (window.innerWidth >= 640 && isMobileMenuOpen) {
        toggleMobileMenu();
    }
});

// Smooth scrolling for anchor links
document.addEventListener('click', function(event) {
    if (event.target.matches('a[href^="#"]')) {
        event.preventDefault();
        const targetId = event.target.getAttribute('href').substring(1);
        scrollToSection(targetId);
    }
});

// Debounce function for performance
function debounce(func, wait) {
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

// Add keyboard navigation support
document.addEventListener('keydown', function(event) {
    // Close dropdowns with Escape key
    if (event.key === 'Escape') {
        if (isPortfolioDropdownOpen) {
            togglePortfolioDropdown();
        }
        if (isMobileMenuOpen) {
            toggleMobileMenu();
        }
        if (isMobilePortfolioDropdownOpen) {
            toggleMobilePortfolioDropdown();
        }
    }
});

// Add error handling for images
document.addEventListener('error', function(event) {
    if (event.target.tagName === 'IMG') {
        event.target.style.display = 'none';
        console.warn('Image failed to load:', event.target.src);
    }
}, true);

// Add loading states for better UX
window.addEventListener('load', function() {
    // Add loaded class to body for CSS animations
    document.body.classList.add('loaded');
    
    // Initialize any remaining animations
    const heroContent = document.querySelector('.hero-content');
    if (heroContent && !heroContent.classList.contains('visible')) {
        heroContent.classList.add('visible');
    }
});