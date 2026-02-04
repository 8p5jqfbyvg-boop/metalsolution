// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const links = document.querySelectorAll('.nav-links li');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('toggle');
});

// Close menu when clicking a link
links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('toggle');
    });
});

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth Scroll for Anchor Links (Polishing native behavior)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70, // Offset for sticky navbar
                behavior: 'smooth'
            });
        }
    });
});

// Counter Animation
const animateCounters = () => {
    const counters = document.querySelectorAll('.number[data-target]');
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const increment = target / 100; // Speed of counting

            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
};

// Intersection Observer for Animations and Payloads
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            // Check if element contains counters to start counting
            if (entry.target.querySelector('.number[data-target]')) {
                const counters = entry.target.querySelectorAll('.number[data-target]');
                counters.forEach(c => {
                    // Simple re-implementation for scoped entry
                    const update = () => {
                        const t = +c.getAttribute('data-target');
                        const val = +c.innerText;
                        const inc = t / 50;
                        if (val < t) {
                            c.innerText = Math.ceil(val + inc);
                            setTimeout(update, 30);
                        } else {
                            c.innerText = t;
                        }
                    };
                    update();
                });
            }

            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements with .animate-on-scroll
document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// Auto-add animation to key sections (Legacy Support)
// This ensures all sections animate even if HTML classes weren't fully updated
const legacySelectors = '.section-title, .about-content, .service-card, .gallery-item, .contact, .features-list li';
document.querySelectorAll(legacySelectors).forEach(el => {
    if (!el.classList.contains('animate-on-scroll')) {
        el.classList.add('animate-on-scroll');
        // Default to fade-up unless specified
        if (!el.classList.contains('animate-zoom') && !el.classList.contains('animate-fade-left')) {
            el.classList.add('animate-fade-up');
        }
        observer.observe(el);
    }
});
