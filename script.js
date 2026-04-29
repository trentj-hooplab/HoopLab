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

// Form submission handling
const form = document.querySelector('.waitlist-form');
const submitBtn = document.querySelector('.btn-submit');

if (form) {
    form.addEventListener('submit', function(e) {
        // Let the form submit to Mailchimp, but provide feedback
        const email = form.querySelector('input[name="EMAIL"]');
        
        // Basic email validation
        if (!email.value || !isValidEmail(email.value)) {
            e.preventDefault();
            email.focus();
            email.style.borderColor = '#ff6b7a';
            setTimeout(() => {
                email.style.borderColor = '';
            }, 2000);
            return;
        }

        // Show loading state
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Joining...';
        submitBtn.disabled = true;

        // Reset after 2 seconds
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Email validation function
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(233, 69, 96, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(233, 69, 96, 0.1)';
    }
});

// Animate elements on scroll (optional)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe cards for animation
document.querySelectorAll('.about-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
});

// Log to console for debugging (optional)
console.log('Hooplab Soul - Landing page loaded successfully');