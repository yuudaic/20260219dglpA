document.addEventListener('DOMContentLoaded', () => {
    // Fade-in animation on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const fadeElems = document.querySelectorAll('.fade-in');
    fadeElems.forEach(el => observer.observe(el));

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Header scroll background
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(7, 11, 20, 0.95)';
            header.style.padding = '12px 0';
        } else {
            header.style.background = 'transparent';
            header.style.padding = '20px 0';
        }
    });

    // Floating CTA visibility
    const floatingCta = document.querySelector('.floating-cta');
    window.addEventListener('scroll', () => {
        // Show after scrolling past hero
        if (window.scrollY > 800) {
            floatingCta.style.opacity = '1';
            floatingCta.style.pointerEvents = 'auto';
            floatingCta.style.transform = 'translateY(0)';
        } else {
            floatingCta.style.opacity = '0';
            floatingCta.style.pointerEvents = 'none';
            floatingCta.style.transform = 'translateY(20px)';
        }
    });

    // Initialize floating CTA style for animation
    if (floatingCta) {
        floatingCta.style.transition = 'all 0.5s ease-out';
        floatingCta.style.opacity = '0';
        floatingCta.style.transform = 'translateY(20px)';
    }
});
