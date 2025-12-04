document.addEventListener('DOMContentLoaded', function() {
    initMobileNav();
    initSmoothScroll();
    initScrollAnimations();
    initHeaderScroll();
    initFormHandling();
});

function initMobileNav() {
    const navToggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const body = document.body;

    if (!navToggle || !nav) return;

    navToggle.addEventListener('click', function() {
        navToggle.classList.toggle('active');
        nav.classList.toggle('active');
        body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
    });

    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            nav.classList.remove('active');
            body.style.overflow = '';
        });
    });

    document.addEventListener('click', function(e) {
        if (nav.classList.contains('active') && 
            !nav.contains(e.target) && 
            !navToggle.contains(e.target)) {
            navToggle.classList.remove('active');
            nav.classList.remove('active');
            body.style.overflow = '';
        }
    });
}

function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(function(link) {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    if (!animatedElements.length) return;
    
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -50px 0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        animatedElements.forEach(function(element, index) {
            element.style.transitionDelay = (index % 6) * 0.1 + 's';
            observer.observe(element);
        });
    } else {
        animatedElements.forEach(function(element) {
            element.classList.add('visible');
        });
    }
}

function initHeaderScroll() {
    const header = document.getElementById('header');
    
    if (!header) return;
    
    let lastScroll = 0;
    let ticking = false;
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                handleHeaderScroll(header, lastScroll);
                lastScroll = window.pageYOffset;
                ticking = false;
            });
            ticking = true;
        }
    });
}

function handleHeaderScroll(header, lastScroll) {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
        header.style.backgroundColor = 'rgba(10, 10, 10, 0.98)';
        header.style.borderBottom = '1px solid rgba(196, 30, 58, 0.3)';
    } else {
        header.style.boxShadow = 'none';
        header.style.backgroundColor = 'rgba(10, 10, 10, 0.9)';
        header.style.borderBottom = '1px solid #222222';
    }
}

function initFormHandling() {
    const form = document.querySelector('.contact-form');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();
        
        if (!name || !email || !phone || !message) {
            showFormMessage('Veuillez remplir tous les champs obligatoires.', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showFormMessage('Veuillez entrer une adresse email valide.', 'error');
            return;
        }
        
        if (!isValidPhone(phone)) {
            showFormMessage('Veuillez entrer un numéro de téléphone valide.', 'error');
            return;
        }
        
        console.log('Formulaire soumis:', { name, email, phone, message });
        
        showFormMessage('Merci ! Votre demande a bien été envoyée. Nous vous répondrons sous 24h.', 'success');
        form.reset();
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const cleanPhone = phone.replace(/[\s\.\-]/g, '');
    const phoneRegex = /^(?:(?:\+33|0033|0)[1-9])(?:[0-9]{8})$/;
    return phoneRegex.test(cleanPhone);
}

function showFormMessage(message, type) {
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const messageElement = document.createElement('div');
    messageElement.className = 'form-message form-message-' + type;
    messageElement.textContent = message;
    
    messageElement.style.cssText = '\
        padding: 1rem;\
        margin-top: 1rem;\
        border-radius: 8px;\
        text-align: center;\
        font-weight: 500;\
        animation: fadeIn 0.3s ease;\
    ';
    
    if (type === 'success') {
        messageElement.style.backgroundColor = 'rgba(34, 197, 94, 0.15)';
        messageElement.style.color = '#22c55e';
        messageElement.style.border = '1px solid rgba(34, 197, 94, 0.3)';
    } else {
        messageElement.style.backgroundColor = 'rgba(196, 30, 58, 0.15)';
        messageElement.style.color = '#e63950';
        messageElement.style.border = '1px solid rgba(196, 30, 58, 0.3)';
    }
    
    const form = document.querySelector('.contact-form');
    form.appendChild(messageElement);
    
    if (type === 'success') {
        setTimeout(function() {
            messageElement.style.opacity = '0';
            messageElement.style.transition = 'opacity 0.3s ease';
            setTimeout(function() {
                messageElement.remove();
            }, 300);
        }, 5000);
    }
}

const style = document.createElement('style');
style.textContent = '\
    @keyframes fadeIn {\
        from { opacity: 0; transform: translateY(-10px); }\
        to { opacity: 1; transform: translateY(0); }\
    }\
';
document.head.appendChild(style);
