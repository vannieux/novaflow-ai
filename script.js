document.addEventListener('DOMContentLoaded', () => {

    // 1. Cursor Glow Follow Effect (Desktop Only)
    const cursorGlow = document.getElementById('cursor-glow');
    let isDesktop = window.innerWidth >= 768;

    window.addEventListener('resize', () => {
        isDesktop = window.innerWidth >= 768;
        if (!isDesktop) cursorGlow.style.opacity = '0';
    });

    if (isDesktop) {
        document.addEventListener('mousemove', (e) => {
            cursorGlow.style.opacity = '1';
            // Use requestAnimationFrame for smoother performance
            requestAnimationFrame(() => {
                cursorGlow.style.left = `${e.clientX}px`;
                cursorGlow.style.top = `${e.clientY}px`;
            });
        });
        
        document.addEventListener('mouseleave', () => {
            cursorGlow.style.opacity = '0';
        });
    }

    // 2. Dynamic Particles Generator
    const particlesContainer = document.getElementById('particles');
    const particleCount = 25; // Keep it low for performance

    for (let i = 0; i < particleCount; i++) {
        createParticle();
    }

    function createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random properties
        const size = Math.random() * 3 + 1; // 1px to 4px
        const left = Math.random() * 100; // 0% to 100%
        const duration = Math.random() * 15 + 10; // 10s to 25s
        const delay = Math.random() * 10; // 0s to 10s
        
        // Color variation (Primary, Secondary, Accent, White)
        const colors = ['#4F46E5', '#06B6D4', '#8B5CF6', '#FFFFFF'];
        const color = colors[Math.floor(Math.random() * colors.length)];

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${left}%`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.backgroundColor = color;
        particle.style.boxShadow = `0 0 ${size * 2}px ${color}`;

        particlesContainer.appendChild(particle);
    }

    // 3. Navbar Blur/Border on Scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('bg-nova-black/70', 'backdrop-blur-md', 'border-nova-border', 'py-3');
            navbar.classList.remove('border-transparent', 'py-4');
        } else {
            navbar.classList.add('border-transparent', 'py-4');
            navbar.classList.remove('bg-nova-black/70', 'backdrop-blur-md', 'border-nova-border', 'py-3');
        }
    });

    // 4. Mobile Menu Toggle
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    let isMenuOpen = false;

    function toggleMenu() {
        isMenuOpen = !isMenuOpen;
        if (isMenuOpen) {
            mobileMenu.classList.remove('hidden');
            setTimeout(() => mobileMenu.classList.remove('opacity-0'), 10);
            document.body.style.overflow = 'hidden'; // Prevent scrolling
            menuBtn.innerHTML = '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12"></path></svg>';
        } else {
            mobileMenu.classList.add('opacity-0');
            setTimeout(() => mobileMenu.classList.add('hidden'), 300);
            document.body.style.overflow = '';
            menuBtn.innerHTML = '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6h16M4 12h16M4 18h16"></path></svg>';
        }
    }

    menuBtn.addEventListener('click', toggleMenu);
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (isMenuOpen) toggleMenu();
        });
    });

    // 5. Scroll Reveal with Intersection Observer
    const reveals = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

    // 6. Animated Counters
    const counters = document.querySelectorAll('.counter');
    let hasCounted = false;

    const counterObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !hasCounted) {
            hasCounted = true;
            counters.forEach(counter => {
                const target = parseFloat(counter.getAttribute('data-target'));
                const duration = 2000; 
                const frameRate = 1000 / 60;
                const totalFrames = Math.round(duration / frameRate);
                let frame = 0;

                const easeOutExpo = (t) => {
                    return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
                };

                const interval = setInterval(() => {
                    frame++;
                    const progress = easeOutExpo(frame / totalFrames);
                    const currentVal = target * progress;

                    // Handle decimal vs integer targets
                    if (target % 1 !== 0) {
                        counter.innerText = currentVal.toFixed(1);
                    } else {
                        counter.innerText = Math.floor(currentVal);
                    }

                    if (frame === totalFrames) {
                        clearInterval(interval);
                        counter.innerText = target % 1 !== 0 ? target.toFixed(1) : target;
                    }
                }, frameRate);
            });
        }
    }, { threshold: 0.5 });

    if (counters.length > 0) {
        counterObserver.observe(counters[0].parentElement.parentElement);
    }

    // 7. FAQ Accordion Logic
    const faqBtns = document.querySelectorAll('.faq-btn');
    
    faqBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const content = btn.nextElementSibling;
            const icon = btn.querySelector('.faq-icon');
            const isOpen = !content.classList.contains('hidden');

            // Close all others first
            document.querySelectorAll('.faq-content').forEach(c => c.classList.add('hidden'));
            document.querySelectorAll('.faq-icon').forEach(i => i.style.transform = 'rotate(0deg)');

            // Toggle current
            if (!isOpen) {
                content.classList.remove('hidden');
                icon.style.transform = 'rotate(180deg)';
            }
        });
    });
});