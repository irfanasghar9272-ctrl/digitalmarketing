// Wait for DOM to Load
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Custom Cursor Logic
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');

    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.1
        });
        gsap.to(follower, {
            x: e.clientX - 15,
            y: e.clientY - 15,
            duration: 0.3
        });
    });

    // Cursor hover effects
    const hoverables = document.querySelectorAll('a, button, .glass-card, .form-group input, .form-group textarea');
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(follower, {
                scale: 2,
                backgroundColor: 'rgba(0, 245, 255, 0.1)',
                borderWidth: 0,
                duration: 0.3
            });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(follower, {
                scale: 1,
                backgroundColor: 'transparent',
                borderWidth: 1,
                duration: 0.3
            });
        });
    });

    // 2. GSAP Animations
    gsap.registerPlugin(ScrollTrigger);

    // Hero Animations
    const tl = gsap.timeline();
    tl.from('.navbar', {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: 'power4.out'
    })
    .from('.badge', {
        opacity: 0,
        y: 20,
        duration: 0.8
    }, "-=0.5")
    .from('.reveal-text', {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power4.out'
    }, "-=0.5")
    .from('.reveal-p', {
        opacity: 0,
        y: 20,
        duration: 0.8
    }, "-=0.6")
    .from('.hero-btns', {
        opacity: 0,
        y: 20,
        duration: 0.8
    }, "-=0.6");

    // Section Scroll Animations
    gsap.from('.service-card', {
        scrollTrigger: {
            trigger: '.services',
            start: 'top 80%',
        },
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
    });

    gsap.from('.step', {
        scrollTrigger: {
            trigger: '.process',
            start: 'top 80%',
        },
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out'
    });

    gsap.from('.contact-box', {
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });

    // 3. Counter Animation
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        
        const updateCount = () => {
            ScrollTrigger.create({
                trigger: counter,
                start: 'top 90%',
                onEnter: () => {
                    gsap.to(counter, {
                        innerText: target,
                        duration: 2,
                        snap: { innerText: 1 },
                        onUpdate: function() {
                            this.targets()[0].innerHTML = Math.ceil(this.targets()[0].innerText);
                        }
                    });
                }
            });
        };
        updateCount();
    });

    // 4. Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            nav.style.padding = '1rem 0';
            nav.style.background = 'rgba(5, 5, 5, 0.95)';
        } else {
            nav.style.padding = '1.5rem 0';
            nav.style.background = 'rgba(5, 5, 5, 0.8)';
        }
    });

    // 5. Smooth Scroll for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
