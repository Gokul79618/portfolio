// ============================================
// LOADING ANIMATION
// ============================================

window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
            loader.style.transition = 'all 0.6s ease-in-out';
        }, 2000);
    }
});

// ============================================
// SCROLL PROGRESS INDICATOR
// ============================================

const updateScrollProgress = () => {
    const scrollProgress = document.getElementById('scrollProgress');
    if (!scrollProgress) return;

    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    scrollProgress.style.width = scrollPercent + '%';
};

window.addEventListener('scroll', updateScrollProgress);

// ============================================
// HAMBURGER MENU
// ============================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when nav link is clicked
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ============================================
// TYPING ANIMATION
// ============================================

const typingText = document.querySelector('.typing-text');

if (typingText) {
    const phrases = [
        'Aspiring Full Stack Developer',
        'Java & Spring Boot Developer',
        'Machine Learning Enthusiast',
        'Software Engineer'
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 80;
    const deletingSpeed = 40;
    const delayBetweenPhrases = 2000;

    const typeCharacter = () => {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typingText.textContent = currentPhrase.substring(0, charIndex);

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            setTimeout(typeCharacter, delayBetweenPhrases);
            return;
        }

        if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
        }

        const speed = isDeleting ? deletingSpeed : typingSpeed;
        setTimeout(typeCharacter, speed);
    };

    typeCharacter();
}

// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = `${entry.target.style.animation || 'fadeInUp 0.8s ease-out forwards'}`;
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for reveal animations
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// ============================================
// ANIMATED SKILL BARS
// ============================================

const animateProficiencyBars = () => {
    const proficiencyFills = document.querySelectorAll('.proficiency-fill');
    
    const skillsSection = document.querySelector('.skills');
    if (!skillsSection) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                proficiencyFills.forEach(fill => {
                    const width = fill.style.width;
                    fill.style.width = '0';
                    setTimeout(() => {
                        fill.style.animation = `progressFill 1.2s ease-out forwards`;
                        fill.style.width = width;
                    }, 100);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    observer.observe(skillsSection);
};

animateProficiencyBars();

// ============================================
// BACK TO TOP BUTTON
// ============================================

const backToTopBtn = document.getElementById('backToTop');

if (backToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// SMOOTH ACTIVE NAV LINK
// ============================================

const updateActiveNavLink = () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href').includes(currentSection)) {
            link.style.color = 'var(--primary-color)';
        }
    });
};

window.addEventListener('scroll', updateActiveNavLink);

// ============================================
// CONTACT FORM HANDLING
// ============================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        // Validate form
        if (!name || !email || !subject || !message) {
            alert('Please fill in all fields');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }

        // Create mailto link
        const mailtoLink = `mailto:kgokul7376@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

        // Open email client
        window.location.href = mailtoLink;

        // Reset form
        contactForm.reset();

        // Show success message
        alert('Thank you for your message! Opening email client...');
    });
}

// ============================================
// PARALLAX EFFECT
// ============================================

window.addEventListener('scroll', () => {
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        const scrollPosition = window.scrollY;
        const elements = heroSection.querySelectorAll('[class*="float"]');
        
        elements.forEach(element => {
            element.style.transform = `translateY(${scrollPosition * 0.5}px)`;
        });
    }
});

// ============================================
// LINK CLICK SMOOTH SCROLL
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// PROJECT HOVER EFFECT
// ============================================

const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        projectCards.forEach(c => {
            if (c !== this) {
                c.style.opacity = '0.6';
                c.style.filter = 'blur(2px)';
            }
        });
    });

    card.addEventListener('mouseleave', function() {
        projectCards.forEach(c => {
            c.style.opacity = '1';
            c.style.filter = 'blur(0)';
        });
    });
});

// ============================================
// CARD ANIMATIONS ON HOVER
// ============================================

const cards = document.querySelectorAll('[class*="card"]');

cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = this.style.transform || 'translateY(0)';
    });
});

// ============================================
// INTERSECTION OBSERVER FOR LAZY ANIMATIONS
// ============================================

const elementsToAnimate = document.querySelectorAll(
    '.skill-category, .cert-card, .course-card, .soft-skill-card, .achievement-item, .highlight-item'
);

const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            animationObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

elementsToAnimate.forEach(element => {
    element.style.opacity = '0';
    animationObserver.observe(element);
});

// ============================================
// MOBILE MENU CLOSE ON OUTSIDE CLICK
// ============================================

document.addEventListener('click', (e) => {
    const nav = document.querySelector('.navbar');
    const menu = document.getElementById('navMenu');
    const burger = document.getElementById('hamburger');

    if (nav && !nav.contains(e.target) && menu && burger) {
        if (menu.classList.contains('active')) {
            menu.classList.remove('active');
            burger.classList.remove('active');
        }
    }
});

// ============================================
// KEYBOARD NAVIGATION
// ============================================

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const menu = document.getElementById('navMenu');
        const burger = document.getElementById('hamburger');
        
        if (menu && burger) {
            menu.classList.remove('active');
            burger.classList.remove('active');
        }
    }
});

// ============================================
// DYNAMIC YEAR IN FOOTER
// ============================================

const footerYear = document.querySelector('.footer-content p');
if (footerYear) {
    const currentYear = new Date().getFullYear();
    if (footerYear.textContent.includes('2026')) {
        footerYear.textContent = footerYear.textContent.replace('2026', currentYear);
    }
}

// ============================================
// LAZY LOADING OBSERVER
// ============================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// PAGE VISIBILITY API - PAUSE ANIMATIONS
// ============================================

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        document.body.style.animationPlayState = 'paused';
    } else {
        document.body.style.animationPlayState = 'running';
    }
});

// ============================================
// PREVENT RIGHT CLICK CONTEXT MENU (Optional)
// ============================================

// Uncomment if needed for additional protection
// document.addEventListener('contextmenu', (e) => {
//     e.preventDefault();
// });

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Get scroll position percentage
const getScrollPercentage = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    return (scrollTop / docHeight) * 100;
};

// Debounce function for performance
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Throttle function for performance
const throttle = (func, limit) => {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

// ============================================
// INITIALIZE
// ============================================

// Run initialization on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initializePortfolio();
    });
} else {
    initializePortfolio();
}

function initializePortfolio() {
    // Add any additional initialization code here
    console.log('Portfolio initialized successfully!');
    
    // Add initial animations
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.style.animationDelay = `${index * 0.1}s`;
    });
}

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Debounced scroll event
const debouncedScroll = debounce(() => {
    updateScrollProgress();
    updateActiveNavLink();
}, 100);

window.addEventListener('scroll', debouncedScroll);

// Prevent layout thrashing
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            updateScrollProgress();
            ticking = false;
        });
        ticking = true;
    }
}, { passive: true });

// ============================================
// ACCESSIBILITY IMPROVEMENTS
// ============================================

// Add focus visible styles
document.querySelectorAll('button, a').forEach(element => {
    element.addEventListener('focus', function() {
        this.style.outline = '2px solid var(--primary-color)';
        this.style.outlineOffset = '2px';
    });

    element.addEventListener('blur', function() {
        this.style.outline = 'none';
    });
});

// ============================================
// ERROR HANDLING
// ============================================

window.addEventListener('error', (event) => {
    console.error('Error:', event.error);
});

// Handle promise rejections
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled rejection:', event.reason);
});

// ============================================
// PRINT STYLES
// ============================================

window.addEventListener('beforeprint', () => {
    document.body.style.background = '#ffffff';
});

window.addEventListener('afterprint', () => {
    document.body.style.background = '';
});
