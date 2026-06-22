// Bugdata Investments Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Add fade-in animation to elements on scroll
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });
    
    fadeElements.forEach(element => {
        observer.observe(element);
    });
    
    // Add active class to nav links based on scroll position
    const navLinks = document.querySelectorAll('.nav ul li a');
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 60) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });
    
    // Mobile menu toggle (if needed for future enhancement)
    const createMobileMenu = () => {
        const nav = document.querySelector('.nav');
        const btn = document.createElement('button');
        btn.className = 'mobile-menu-btn';
        btn.innerHTML = '<i class="fas fa-bars"></i>';
        btn.setAttribute('aria-label', 'Toggle menu');
        
        nav.parentNode.insertBefore(btn, nav);
        
        btn.addEventListener('click', () => {
            nav.classList.toggle('mobile-active');
        });
    };
    
    // Initialize animations
    document.querySelectorAll('.stat-item, .product-card, .service-card, .value').forEach(el => {
        el.classList.add('fade-in');
    });
    
    // Simple form validation (if contact form is added later)
    const validateForm = (form) => {
        // Placeholder for form validation logic
        return true;
    };
});