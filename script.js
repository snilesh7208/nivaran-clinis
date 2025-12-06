document.addEventListener('DOMContentLoaded', () => {

    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeMenu = document.querySelector('.close-menu');
    const mobileLinks = document.querySelectorAll('.mobile-menu-links a');

    function toggleMenu() {
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    }

    mobileToggle.addEventListener('click', toggleMenu);
    closeMenu.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    // Reviews Slider
    const reviewsContainer = document.querySelector('.reviews-container');
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');

    if (reviewsContainer && nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            reviewsContainer.scrollBy({
                left: reviewsContainer.offsetWidth,
                behavior: 'smooth'
            });
        });

        prevBtn.addEventListener('click', () => {
            reviewsContainer.scrollBy({
                left: -reviewsContainer.offsetWidth,
                behavior: 'smooth'
            });
        });
    }

    // Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.section-header, .service-card, .about-text, .about-image-wrapper, .trust-text, .trust-image, .contact-grid');

    animatedElements.forEach(el => {
        el.style.opacity = '0'; // Initial state before animation
        observer.observe(el);
    });

    // Header Scroll Effect
    const header = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = "var(--shadow-md)";
            header.style.padding = "0.5rem 0";
        } else {
            header.style.boxShadow = "var(--shadow-sm)";
            header.style.padding = "1rem 0";
        }
    });

});
