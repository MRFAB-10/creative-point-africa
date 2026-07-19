/* ==========================================
   NAVIGATION & HAMBURGER MENU
   ========================================== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        hamburger.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.style.display = 'none';
            hamburger.classList.remove('active');
        });
    });
}

/* ==========================================
   SMOOTH SCROLLING
   ========================================== */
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

/* ==========================================
   BUTTON CLICK HANDLERS
   ========================================== */
const registerButtons = document.querySelectorAll('.btn-primary, .register-btn');
const tourButtons = document.querySelectorAll('.btn-secondary');

registerButtons.forEach(button => {
    button.addEventListener('click', function() {
        if (this.textContent.includes('REGISTER')) {
            handleRegistration();
        }
    });
});

tourButtons.forEach(button => {
    button.addEventListener('click', function() {
        if (this.textContent.includes('TOUR')) {
            handleTourBooking();
        }
    });
});

function handleRegistration() {
    alert('Welcome! Registration form will be available soon.\nContact: info@creativepointafrica.com');
}

function handleTourBooking() {
    alert('Thank you for your interest!\nPlease contact our team to book a school tour.\nEmail: info@creativepointafrica.com\nPhone: +234 XXX XXX XXXX');
}

/* ==========================================
   ANIMATED COUNTER FOR IMPACT STATS
   ========================================== */
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && entry.target.classList.contains('impact')) {
            const stats = entry.target.querySelectorAll('.stat-card h4');
            stats.forEach(stat => {
                const target = parseInt(stat.textContent);
                if (!stat.classList.contains('animated')) {
                    animateCounter(stat, target);
                    stat.classList.add('animated');
                }
            });
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const impactSection = document.querySelector('.impact');
if (impactSection) {
    observer.observe(impactSection);
}

/* ==========================================
   GALLERY MODAL FUNCTIONALITY
   ========================================== */
function createModal(imageSrc) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        cursor: pointer;
    `;

    const img = document.createElement('img');
    img.src = imageSrc;
    img.style.cssText = `
        max-width: 90%;
        max-height: 90%;
        border-radius: 10px;
    `;

    modal.appendChild(img);
    document.body.appendChild(modal);

    modal.addEventListener('click', () => {
        modal.remove();
    });
}

document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        const imgSrc = item.querySelector('img').src;
        createModal(imgSrc);
    });
});

/* ==========================================
   FORM VALIDATION
   ========================================== */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

/* ==========================================
   SCROLL ANIMATION - FADE IN ELEMENTS
   ========================================== */
const fadeInElements = document.querySelectorAll('.program-card, .benefit-item, .testimonial-card');

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1
});

fadeInElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    scrollObserver.observe(el);
});

/* ==========================================
   NAVBAR BACKGROUND ON SCROLL
   ========================================== */
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    }
});

/* ==========================================
   ACTIVE LINK HIGHLIGHTING
   ========================================== */
window.addEventListener('scroll', () => {
    let current = '';
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

/* ==========================================
   PARTNER LOGO HOVER ANIMATION
   ========================================== */
document.querySelectorAll('.partners-logos img').forEach(img => {
    img.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.15) rotateY(10deg)';
    });
    
    img.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotateY(0deg)';
    });
});

/* ==========================================
   LAZY LOADING FOR IMAGES
   ========================================== */
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

/* ==========================================
   FORM SUBMISSION HANDLER
   ========================================== */
const handleFormSubmit = (formData) => {
    console.log('Form submitted:', formData);
    
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ success: true, message: 'Form submitted successfully!' });
        }, 1000);
    });
};

/* ==========================================
   UTILITY FUNCTIONS
   ========================================== */

function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    const regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    const results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

function formatCurrency(amount, currency = '₦') {
    return currency + ' ' + amount.toLocaleString('en-NG');
}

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
    };
}

function debounce(func, delay) {
    let timeoutId;
    return function() {
        const context = this;
        const args = arguments;
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(context, args), delay);
    };
}

/* ==========================================
   INITIALIZE ON PAGE LOAD
   ========================================== */
document.addEventListener('DOMContentLoaded', () => {
    console.log('Creative Point Africa website loaded successfully!');
});

/* ==========================================
   ERROR HANDLING
   ========================================== */
window.addEventListener('error', (event) => {
    console.error('An error occurred:', event.error);
});

/* ==========================================
   PERFORMANCE MONITORING
   ========================================== */
if (window.performance) {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page Load Time:', pageLoadTime + 'ms');
    });
}