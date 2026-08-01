// 1. PRELOADER WITH FALLBACK
function hidePreloader() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.classList.add('loader-hidden');
        setTimeout(() => { preloader.style.display = 'none'; }, 500);
    }
}
window.addEventListener('load', hidePreloader);
setTimeout(hidePreloader, 4000); // Har haal mein 4s baad hatega

// 2. MOBILE MENU
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// 3. TYPED JS
if (document.getElementById('typed-output')) {
    new Typed('#typed-output', {
        strings: ['Full Stack Developer', 'MERN Stack Expert', 'UI/UX Enthusiast'],
        typeSpeed: 60, backSpeed: 40, loop: true
    });
}

// 4. AOS ANIMATION (Disabled for Mobile to fix overflow)
AOS.init({
    duration: 1000,
    once: true,
    disable: window.innerWidth < 768
});

// 5. DARK MODE
const themeToggle = document.getElementById('theme-toggle');
themeToggle?.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
});

// 6. CONTACT FORM
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    emailjs.init("Rsi7f4BR6ILURlf-t"); // Your ID
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.getElementById('submit-btn');
        btn.innerText = "Sending...";
        emailjs.sendForm('service_htlbvwg', 'template_vyqqxm3', contactForm)
            .then(() => {
                Swal.fire("Success!", "Message Sent!", "success");
                contactForm.reset();
                btn.innerText = "Send Message";
            });
    });
}