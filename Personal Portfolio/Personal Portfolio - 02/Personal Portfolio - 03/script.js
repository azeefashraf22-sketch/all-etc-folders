// ============ PRELOADER ============
window.addEventListener('load', () => {
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.classList.add('hidden');
        }

        // Initialize AOS (Animate On Scroll)
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 80,
        });

        // Trigger animations
        animateSkillBars();
        animateCounters();
    }, 2000); // Reduced time slightly for better UX
});

// NOTE: Custom Cursor Logic Removed as requested.

// ============ PARTICLES.JS ============
if (typeof particlesJS !== 'undefined') {
    particlesJS('particles-js', {
        particles: {
            number: { value: 40, density: { enable: true, value_area: 1000 } },
            color: { value: ['#6c63ff', '#00b894', '#a855f7', '#c0c0c0'] },
            shape: { type: 'circle' },
            opacity: {
                value: 0.15,
                random: true,
                anim: { enable: true, speed: 0.4, opacity_min: 0.04, sync: false }
            },
            size: {
                value: 3,
                random: true,
                anim: { enable: true, speed: 1.5, size_min: 0.3, sync: false }
            },
            line_linked: {
                enable: true,
                distance: 140,
                color: '#6c63ff',
                opacity: 0.06,
                width: 1
            },
            move: {
                enable: true,
                speed: 0.6,
                direction: 'none',
                random: true,
                straight: false,
                out_mode: 'out',
                attract: { enable: true, rotateX: 600, rotateY: 1200 }
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: { enable: true, mode: 'grab' },
                onclick: { enable: true, mode: 'push' },
                resize: true
            },
            modes: {
                grab: { distance: 130, line_linked: { opacity: 0.18 } },
                push: { particles_nb: 2 }
            }
        },
        retina_detect: true
    });
}

// ============ TYPED.JS ============
if (typeof Typed !== 'undefined') {
    new Typed('#typed-output', {
        strings: [
            'Full Stack Developer',
            'MERN Stack Expert',
            'React.js Developer',
            'Node.js Developer',
            'UI/UX Enthusiast',
            'Problem Solver'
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

// ============ NAVBAR SCROLL & ACTIVE STATE ============
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link[data-section]');
const sections = document.querySelectorAll('section[id]');

function handleNavbarScroll() {
    // Add shadow/background on scroll
    navbar.classList.toggle('scrolled', window.scrollY > 50);

    // Active Link Logic
    let current = '';
    sections.forEach(sec => {
        const top = sec.offsetTop - 100;
        if (window.scrollY >= top && window.scrollY < top + sec.offsetHeight) {
            current = sec.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('data-section') === current);
    });
}
window.addEventListener('scroll', handleNavbarScroll);

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            closeNavMenu(); // Close mobile menu if open
        }
    });
});

// ============ MOBILE MENU ============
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

if (navToggle) {
    navToggle.addEventListener('click', toggleNavMenu);
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (navMenu && navToggle && !navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        closeNavMenu();
    }
});

// ============ VANILLA TILT (Hover 3D Effect) ============
if (typeof VanillaTilt !== 'undefined') {
    // Projects
    VanillaTilt.init(document.querySelectorAll('.project-card'), {
        max: 7, speed: 400, glare: true, 'max-glare': 0.08, scale: 1.02,
    });
    // Services
    VanillaTilt.init(document.querySelectorAll('.service-card'), {
        max: 8, speed: 400, glare: true, 'max-glare': 0.06,
    });
    // Tech Icons
    VanillaTilt.init(document.querySelectorAll('.tech-icon-card'), {
        max: 12, speed: 300, glare: true, 'max-glare': 0.1, scale: 1.05,
    });
    // Stats
    VanillaTilt.init(document.querySelectorAll('.stat-card'), {
        max: 7, speed: 400, glare: true, 'max-glare': 0.06,
    });
}

// ============ SKILL BARS ANIMATION ============
function animateSkillBars() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.width = entry.target.getAttribute('data-width') + '%';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    document.querySelectorAll('.skill-bar-fill').forEach(bar => observer.observe(bar));
}

// ============ NUMBER COUNTERS ANIMATION ============
function animateCounters() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const target = parseInt(entry.target.getAttribute('data-target'));
                const duration = 2000;
                const start = performance.now();
                function update(now) {
                    const elapsed = now - start;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    entry.target.textContent = Math.floor(eased * target);
                    if (progress < 1) requestAnimationFrame(update);
                    else entry.target.textContent = target;
                }
                requestAnimationFrame(update);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    document.querySelectorAll('.stat-number').forEach(c => observer.observe(c));
}

// ============ PROJECT FILTERS ============
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        projectCards.forEach((card, i) => {
            const cat = card.getAttribute('data-category');
            if (filter === 'all' || cat === filter) {
                card.classList.remove('hidden');
                // Add a small fade-up animation for visual appeal
                card.style.animation = `fadeUp .5s ease ${i * .05}s both`;
            } else {
                card.classList.add('hidden');
                card.style.animation = '';
            }
        });
    });
});

// Add keyframe for filter animation dynamically
const css = document.createElement('style');
css.textContent = `@keyframes fadeUp{from{ opacity: 0; transform: translateY(30px) }to{ opacity: 1; transform: translateY(0) } }`;
document.head.appendChild(css);

// ============ CONTACT FORM HANDLING ============
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const btn = this.querySelector('.btn-submit');
        const orig = btn.innerHTML;

        // Show loading state
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Sending...</span>';
        btn.style.pointerEvents = 'none';

        // Simulate sending (2 seconds)
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check-circle"></i> <span>Message Sent!</span>';
            btn.style.background = 'linear-gradient(135deg, #00b894, #00a884)';
            this.reset();

            // Reset button after 3 seconds
            setTimeout(() => {
                btn.innerHTML = orig;
                btn.style.background = '';
                btn.style.pointerEvents = '';
            }, 3000);
        }, 2000);
    });
}

// ============ SCROLL TO TOP BUTTON ============
const scrollTopBtn = document.getElementById('scrollTopBtn');
const scrollCircle = document.getElementById('scrollProgressCircle');

function handleScrollTop() {
    if (scrollTopBtn) {
        scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
    }
    if (scrollCircle) {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        const pct = window.scrollY / h;
        // 138 is the stroke-dasharray value
        scrollCircle.style.strokeDashoffset = 138 - (pct * 138);
    }
}
window.addEventListener('scroll', handleScrollTop);

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ============ NEWSLETTER FORM ============
const nlForm = document.querySelector('.newsletter-form');
if (nlForm) {
    nlForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const btn = this.querySelector('button');
        const icon = btn.querySelector('i');

        // Success animation
        btn.innerHTML = '<i class="fas fa-check"></i>';
        btn.style.background = 'linear-gradient(135deg, #00b894, #00a884)';

        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-paper-plane"></i>';
            btn.style.background = '';
            this.querySelector('input').value = '';
        }, 2500);
    });
}

// ============ KEYBOARD ACCESSIBILITY ============
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNavMenu();
});

// ============ PARALLAX EFFECT FOR HERO ICONS ============
window.addEventListener('scroll', () => {
    const s = window.scrollY;
    // Only apply if user is near top to save performance
    if (s < 1000) {
        document.querySelectorAll('.floating-tech').forEach(el => {
            el.style.transform = `translate(calc(-50% + var(--x)), calc(-50% + var(--y) + ${s * -0.06}px))`;
        });
    }
});

// ============ CONSOLE SIGNATURE ============
console.log('%c👋 Mohammad Azeef Portfolio', 'background:linear-gradient(135deg,#6c63ff,#00b894);color:#fff;padding:15px 25px;font-size:18px;font-weight:bold;border-radius:10px;');