// Scroll reveal animation (IntersectionObserver)
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// TYPEWRITER EFFECT FOR ROLE LINE
const roles = ["Full Stack Developer", "Front End Developer"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingSpeed = 120;      // ms per character type
const deletingSpeed = 80;     // ms per character delete
const pauseBetweenWords = 1500; // ms pause before deleting

const typedRoleElement = document.getElementById("typed-role");

function typeRole() {
  if (!typedRoleElement) return;

  const currentRole = roles[roleIndex];

  if (!isDeleting) {
    // Type characters
    typedRoleElement.textContent = currentRole.slice(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentRole.length) {
      // Word complete -> wait then start deleting
      isDeleting = true;
      setTimeout(typeRole, pauseBetweenWords);
      return;
    }
  } else {
    // Delete characters
    typedRoleElement.textContent = currentRole.slice(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length; // next word
    }
  }

  const delay = isDeleting ? deletingSpeed : typingSpeed;
  setTimeout(typeRole, delay);
}

// Start typewriter when page loads
typeRole();