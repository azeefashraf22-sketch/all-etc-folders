// 1. PRELOADER
// ==========================================
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('hidden');
        // Initialize AOS after preloader
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 80,
            delay: 0,
        });
        // Trigger initial animations
        animateSkillBars();
        animateCounters();
    }, 2800);
});

// ==========================================
// 2. CUSTOM CURSOR
// ==========================================
const cursorOuter = document.getElementById('cursorOuter');
const cursorInner = document.getElementById('cursorInner');

let mouseX = 0, mouseY = 0;
let outerX = 0, outerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;


    // Inner cursor follows immediately
    cursorInner.style.left = mouseX + 'px';
    cursorInner.style.top = mouseY + 'px';
});

// Smooth outer cursor animation
function animateCursor() {
    outerX += (mouseX - outerX) * 0.15;
    outerY += (mouseY - outerY) * 0.15;


    cursorOuter.style.left = outerX + 'px';
    cursorOuter.style.top = outerY + 'px';

    requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor hover effects
const hoverElements = document.querySelectorAll('a, button, .filter-btn, .project-card, .service-card, .tech-icon-card, .social-link, .contact-social-link');

hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorOuter.classList.add('hover');
        cursorInner.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
        cursorOuter.classList.remove('hover');
        cursorInner.classList.remove('hover');
    });
});

// ==========================================
// 3. PARTICLES.JS CONFIGURATION
// ==========================================
if (typeof particlesJS !== 'undefined') {
    particlesJS('particles-js', {
        particles: {
            number: {
                value: 60,
                density: {
                    enable: true,
                    value_area: 900
                }
            },
            color: {
                value: ['#6c63ff', '#00d4aa', '#a855f7']
            },
            shape: {
                type: 'circle'
            },
            opacity: {
                value: 0.3,
                random: true,
                anim: {
                    enable: true,
                    speed: 0.5,
                    opacity_min: 0.1,
                    sync: false
                }
            },
            size: {
                value: 3,
                random: true,
                anim: {
                    enable: true,
                    speed: 2,
                    size_min: 0.5,
                    sync: false
                }
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: '#6c63ff',
                opacity: 0.12,
                width: 1
            },
            move: {
                enable: true,
                speed: 1,
                direction: 'none',
                random: true,
                straight: false,
                out_mode: 'out',
                bounce: false,
                attract: {
                    enable: true,
                    rotateX: 600,
                    rotateY: 1200
                }
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: {
                    enable: true,
                    mode: 'grab'
                },
                onclick: {
                    enable: true,
                    mode: 'push'
                },
                resize: true
            },
            modes: {
                grab: {
                    distance: 140,
                    line_linked: {
                        opacity: 0.4
                    }
                },
                push: {
                    particles_nb: 3
                }
            }
        },
        retina_detect: true
    });
}

// ==========================================
// 4. TYPED.JS - TYPEWRITER EFFECT
// ==========================================
if (typeof Typed !== 'undefined') {
    new Typed('#typed-output', {
        strings: [
            'Full Stack Developer',
            'MERN Stack Expert',
            'React.js Developer',
            'Node.js Developer',
            'UI/UX Enthusiast',
            'Problem Solver',
            'Creative Coder'
        ],
        typeSpeed: 60,
        backSpeed: 40,
        backDelay: 2000,
        startDelay: 1000,
        loop: true,
        showCursor: true,
        cursorChar: '|',
    });
}

// ==========================================
// 5. NAVBAR - SCROLL & ACTIVE STATE
// ==========================================
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link[data-section]');
const sections = document.querySelectorAll('section[id]');

function handleNavbarScroll() {
    // Navbar background on scroll
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    text

    // Active nav link based on scroll position
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === current) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', handleNavbarScroll);

// Smooth scroll for nav links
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
        // Close mobile menu
        closeNavMenu();
    });
});

// ==========================================
// 6. MOBILE MENU
// ==========================================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

function toggleNavMenu() {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
}

function closeNavMenu() {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
}

navToggle.addEventListener('click', toggleNavMenu);

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        closeNavMenu();
    }
});

// ==========================================
// 7. SWIPER.JS - TESTIMONIAL SLIDER
// ==========================================
if (typeof Swiper !== 'undefined') {
    new Swiper('.testimonial-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            640: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
        },
    });
}

// ==========================================
// 8. VANILLA TILT.JS - 3D CARD EFFECTS
// ==========================================
if (typeof VanillaTilt !== 'undefined') {
    // Project cards tilt
    VanillaTilt.init(document.querySelectorAll('.project-card'), {
        max: 8,
        speed: 400,
        glare: true,
        'max-glare': 0.15,
        scale: 1.02,
    });


    // Service cards tilt
    VanillaTilt.init(document.querySelectorAll('.service-card'), {
        max: 10,
        speed: 400,
        glare: true,
        'max-glare': 0.1,
    });

    // Tech icon cards tilt
    VanillaTilt.init(document.querySelectorAll('.tech-icon-card'), {
        max: 15,
        speed: 300,
        glare: true,
        'max-glare': 0.2,
        scale: 1.05,
    });

    // Stat cards tilt
    VanillaTilt.init(document.querySelectorAll('.stat-card'), {
        max: 8,
        speed: 400,
        glare: true,
        'max-glare': 0.1,
    });
}

// ==========================================
// 9. SKILL BARS ANIMATION
// ==========================================
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-bar-fill');


    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width + '%';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    skillBars.forEach(bar => observer.observe(bar));
}

// ==========================================
// 10. COUNTER ANIMATION
// ==========================================
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const target = parseInt(entry.target.getAttribute('data-target'));
                const duration = 2000;
                const start = performance.now();

                function updateCounter(currentTime) {
                    const elapsed = currentTime - start;
                    const progress = Math.min(elapsed / duration, 1);

                    // Easing function (ease-out cubic)
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const current = Math.floor(eased * target);

                    entry.target.textContent = current;

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        entry.target.textContent = target;
                    }
                }

                requestAnimationFrame(updateCounter);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// ==========================================
// 11. PROJECT FILTERS
// ==========================================
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Active state
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        text

        const filter = btn.getAttribute('data-filter');

        projectCards.forEach((card, index) => {
            const category = card.getAttribute('data-category');

            if (filter === 'all' || category === filter) {
                card.classList.remove('hidden');
                card.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s both`;
            } else {
                card.classList.add('hidden');
                card.style.animation = '';
            }
        });
    });
});

// Add fadeInUp keyframes dynamically
const styleSheet = document.createElement('style');
styleSheet.textContent = `@keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }`;
document.head.appendChild(styleSheet);

// ==========================================
// 12. CONTACT FORM
// ==========================================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    text

    const submitBtn = this.querySelector('.btn-submit');
    const originalContent = submitBtn.innerHTML;

    // Loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Sending...</span>';
    submitBtn.style.pointerEvents = 'none';

    // Simulate sending
    setTimeout(() => {
        // Success state
        submitBtn.innerHTML = '<i class="fas fa-check-circle"></i> <span>Message Sent!</span>';
        submitBtn.style.background = 'linear-gradient(135deg, #00d4aa, #00b894)';

        // Reset form
        this.reset();

        // Reset button after delay
        setTimeout(() => {
            submitBtn.innerHTML = originalContent;
            submitBtn.style.background = '';
            submitBtn.style.pointerEvents = '';
        }, 3000);
    }, 2000);
});

// ==========================================
// 13. SCROLL TO TOP BUTTON
// ==========================================
const scrollTopBtn = document.getElementById('scrollTopBtn');
const scrollProgressCircle = document.getElementById('scrollProgressCircle');

function handleScrollTop() {
    // Show/hide button
    if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }

    text

    // Progress ring
    if (scrollProgressCircle) {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = window.scrollY / scrollHeight;
        const circumference = 2 * Math.PI * 22; // radius = 22
        const offset = circumference - (scrollPercent * circumference);
        scrollProgressCircle.style.strokeDashoffset = offset;
    }
}

window.addEventListener('scroll', handleScrollTop);

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==========================================
// 14. FORM INPUT ANIMATIONS
// ==========================================
document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
    input.addEventListener('focus', function () {
        this.parentElement.classList.add('focused');
    });

    input.addEventListener('blur', function () {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
});

// ==========================================
// 15. LAZY LOADING SECTIONS
// ==========================================
const revealSections = document.querySelectorAll('.section');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('section-revealed');
        }
    });
}, { threshold: 0.1 });

revealSections.forEach(section => sectionObserver.observe(section));

// ==========================================
// 16. PARALLAX EFFECTS
// ==========================================
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;

    text

    // Floating tech icons parallax
    document.querySelectorAll('.floating-tech').forEach(el => {
        const speed = 0.3;
        el.style.transform = `translate(calc(-50% + var(--x)), calc(-50% + var(--y) + ${scrolled * speed * -0.2}px))`;
    });
});

// ==========================================
// 17. NEWSLETTER FORM
// ==========================================
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const input = this.querySelector('input');
        const btn = this.querySelector('button');

        text

        btn.innerHTML = '<i class="fas fa-check"></i>';
        btn.style.background = 'linear-gradient(135deg, #00d4aa, #00b894)';

        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-paper-plane"></i>';
            btn.style.background = '';
            input.value = '';
        }, 2500);
    });
}

// ==========================================
// 18. KEYBOARD NAVIGATION
// ==========================================
document.addEventListener('keydown', (e) => {
    // ESC to close mobile menu
    if (e.key === 'Escape') {
        closeNavMenu();
    }
});

// ==========================================
// 19. PERFORMANCE - DEBOUNCE SCROLL
// ==========================================
function debounce(func, wait = 10) {
    let timeout;
    return function (...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

// Apply debounced scroll handler
window.addEventListener('scroll', debounce(() => {
    handleNavbarScroll();
    handleScrollTop();
}, 5));

// ==========================================
// 20. CONSOLE MESSAGE
// ==========================================
console.log(
    '%c👋 Hey Developer! ',
    'background: linear-gradient(135deg, #6c63ff, #00d4aa); color: white; padding: 15px 25px; font-size: 18px; font-weight: bold; border-radius: 10px;'
);
console.log(
    '%cThis portfolio was built with ❤️ by Muhammad Ahmed',
    'color: #6c63ff; font-size: 14px; padding: 5px 0;'
);
console.log(
    '%cTechnologies: HTML5, CSS3, JavaScript, AOS.js, Typed.js, Swiper.js, Particles.js, Vanilla Tilt',
    'color: #00d4aa; font-size: 12px;'
);