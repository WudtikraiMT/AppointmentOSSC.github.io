/**
 * MOPH Queue System - Home Page JavaScript
 */

// Initialize home page specific functionality
document.addEventListener('DOMContentLoaded', () => {
    initHomePage();
});

function initHomePage() {
    // Animate elements on scroll
    initScrollAnimations();

    // Smooth scroll for CTA buttons
    initSmoothScroll();

    // Initialize service card hover effects
    initServiceCards();

    // Initialize announcement dismiss (if needed)
    initAnnouncement();
}

// Scroll animations using IntersectionObserver
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.step-card, .service-card, .quick-card, .rule-card, .announcement-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        observer.observe(el);
    });
}

// Smooth scroll for anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Focus for accessibility
                target.setAttribute('tabindex', '-1');
                target.focus({ preventScroll: true });
            }
        });
    });
}

// Service card interactions
function initServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card, .quick-card');

    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-4px)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });

        // Keyboard support
        card.addEventListener('focusin', () => {
            card.style.transform = 'translateY(-4px)';
        });

        card.addEventListener('focusout', () => {
            card.style.transform = 'translateY(0)';
        });
    });
}

// Announcement banner (could be dismissible)
function initAnnouncement() {
    const announcement = document.querySelector('.announcement-card');
    if (!announcement) return;

    // Could add a dismiss button here if needed
    // For now, just ensure it's accessible
    announcement.setAttribute('role', 'region');
    announcement.setAttribute('aria-label', i18n.t('ann_title'));
}

// Parallax effect for hero illustration (optional, subtle)
function initHeroParallax() {
    const illustration = document.querySelector('.illustration-svg');
    if (!illustration) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const rate = scrolled * 0.1;
                illustration.style.transform = `translateY(${rate}px)`;
                ticking = false;
            });
            ticking = true;
        }
    });
}

// Counter animation for stats (if added later)
function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.count);
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;

                const updateCounter = () => {
                    current += step;
                    if (current < target) {
                        counter.textContent = Math.floor(current).toLocaleString();
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target.toLocaleString();
                    }
                };

                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// Handle language change for dynamic content
function handleLanguageChange() {
    // Re-initialize any dynamic content after language change
    // This is called from i18n.js when language changes
    initScrollAnimations();
}

// Listen for language change
document.addEventListener('languageChanged', handleLanguageChange);

// Export for potential use in other scripts
window.HomePage = {
    init: initHomePage,
    initScrollAnimations,
    initSmoothScroll
};