// Mobile navigation
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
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

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Wait for DOM to be fully loaded before initializing animations
document.addEventListener('DOMContentLoaded', function() {
    // Initialize animations only
    initializeAnimations();
    
    // Initialize portfolio filter functionality
    initializePortfolioFilters();
});

// Portfolio filter functionality for static HTML items
function initializePortfolioFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const category = button.getAttribute('data-category');
            
            portfolioItems.forEach(item => {
                if (category === 'All' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // Add click handlers for portfolio items and view project buttons
    portfolioItems.forEach(item => {
        const img = item.querySelector('img');
        const title = item.querySelector('h3').textContent;
        const viewProjectBtn = item.querySelector('.view-project');
        
        // Add click handler for modal on item click
        item.addEventListener('click', (e) => {
            if (!e.target.classList.contains('view-project')) {
                openModal(img.src, title);
            }
        });
        
        // Add click handler for view project button
        viewProjectBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            openModal(img.src, title);
        });
    });
}

// Modal functionality
const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalClose = document.querySelector('.modal-close');

function openModal(src, alt) {
    modalImage.src = src;
    modalImage.alt = alt;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        closeModal();
    }
});

// Contact form handling
const contactForm = document.querySelector('.contact-form');
const formSuccess = document.querySelector('.form-success');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Basic form validation
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    if (!name || !email || !message) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Simulate form submission
    setTimeout(() => {
        formSuccess.style.display = 'block';
        contactForm.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            formSuccess.style.display = 'none';
        }, 5000);
    }, 1000);
});

// Navbar scroll effect
let lastScrollY = window.scrollY;
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    const featuredSection = document.querySelector('#featured');
    const featuredOffset = featuredSection ? featuredSection.offsetTop - 100 : 300;
    
    if (currentScrollY >= featuredOffset) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
    
    lastScrollY = currentScrollY;
});

// Lazy loading for images
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.classList.remove('img-loading');
            imageObserver.unobserve(img);
        }
    });
});

// Observe all images for lazy loading
document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    img.classList.add('img-loading');
    imageObserver.observe(img);
});

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Parallax effect for featured section (subtle)
const featuredSection = document.querySelector('.featured');
const parallaxElements = document.querySelectorAll('.featured-item');

window.addEventListener('scroll', throttle(() => {
    const scrolled = window.pageYOffset;
    const sectionTop = featuredSection.offsetTop;
    const sectionHeight = featuredSection.offsetHeight;
    
    if (scrolled > sectionTop - window.innerHeight && scrolled < sectionTop + sectionHeight) {
        const rate = (scrolled - sectionTop) * -0.1;
        parallaxElements.forEach((element, index) => {
            element.style.transform = `translateY(${rate * (index + 1)}px)`;
        });
    }
}, 16));

// Initialize animations and interactions
function initializeAnimations() {
    // Add staggered animation delays to portfolio items
    document.querySelectorAll('.portfolio-item').forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
    
    // Add staggered animation delays to process steps
    document.querySelectorAll('.process-step').forEach((step, index) => {
        step.style.animationDelay = `${index * 0.2}s`;
    });
}

// Initialize animations for portfolio items
function initializePortfolioEffects() {
    // Add hover effects for portfolio items
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    portfolioItems.forEach(item => {
        // Add tilt effect
        const tiltEffect = function(e) {
            const boundingRect = item.getBoundingClientRect();
            const centerX = boundingRect.left + boundingRect.width / 2;
            const centerY = boundingRect.top + boundingRect.height / 2;
            const mouseX = e.clientX;
            const mouseY = e.clientY;
            
            const rotateX = (mouseY - centerY) / 20;
            const rotateY = (centerX - mouseX) / 20;
            
            item.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        };
        
        const resetTilt = function() {
            item.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        };
        
        item.addEventListener('mousemove', tiltEffect);
        item.addEventListener('mouseleave', resetTilt);
    });
    
    // Add animation for filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'translateY(-5px)';
        });
        
        button.addEventListener('mouseleave', () => {
            if (!button.classList.contains('active')) {
                button.style.transform = 'translateY(0)';
            }
        });
    });
}

// Wait for DOM to be fully loaded before initializing
document.addEventListener('DOMContentLoaded', function() {
    // Initialize animations and portfolio effects
    initializeAnimations();
    initializePortfolioEffects();
});

// Add smooth reveal animation for sections
const revealOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, revealOptions);

// Observe all sections for reveal animation
document.querySelectorAll('section').forEach(section => {
    revealObserver.observe(section);
});