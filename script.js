// Navbar Scrolled State
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Reveal Elements on Scroll
const revealElements = document.querySelectorAll('.reveal');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Stop observing once revealed so it doesn't animate out
            observer.unobserve(entry.target);
        }
    });
};

const revealOptions = {
    threshold: 0.1, // trigger when 10% visible
    rootMargin: "0px 0px -50px 0px" // Trigger slightly before it hits the bottom
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

function initReveal() {
    revealElements.forEach(el => revealObserver.observe(el));
    
    // Trigger initially in case some elements are already in viewport on load
    setTimeout(() => {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.classList.add('active');
            }
        });
    }, 100);
}

document.addEventListener('DOMContentLoaded', initReveal);
