document.addEventListener('DOMContentLoaded', () => {
    
    // GSAP Registration
    if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
    }

    // 1. GSAP Scroll Storytelling
    
    // Hero Zoom-out on scroll
    gsap.to(".dimmed-img", {
        scale: 1,
        filter: "brightness(0.2) contrast(1.1)",
        scrollTrigger: {
            trigger: ".hero-brutal",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // Pricing Scale-in
    gsap.from(".pricing-card", {
        scale: 0.9,
        opacity: 0,
        y: 50,
        stagger: 0.2,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
            trigger: ".pricing-grid",
            start: "top 80%"
        }
    });

    // 2. Card Tile Micro-interaction (Mouse Move)
    const cards = document.querySelectorAll('.benefit-card, .pricing-card, .vanguard-row');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            gsap.to(card, {
                rotateX: rotateX,
                rotateY: rotateY,
                duration: 0.5,
                ease: "power2.out",
                transformPerspective: 1000
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                rotateX: 0,
                rotateY: 0,
                duration: 0.5,
                ease: "power2.out"
            });
        });
    });

    // 3. Transformation Slider - Subtle Auto Move on Scroll
    const slider = document.getElementById('transform-slider');
    if (slider) {
        const afterLayer = slider.querySelector('.layer-after');
        const handle = slider.querySelector('.ba-handle');

        // Auto move effect
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: slider,
                start: "top 80%",
            }
        });

        // Object to animate
        let sliderPos = { val: 50 };
        tl.to(sliderPos, { 
            val: 30, 
            duration: 1.2, 
            ease: "power2.inOut", 
            onUpdate: () => {
                handle.style.left = `${sliderPos.val}%`;
                afterLayer.style.clipPath = `inset(0 ${100 - sliderPos.val}% 0 0)`;
            }
        })
        .to(sliderPos, { 
            val: 70, 
            duration: 1.2, 
            ease: "power2.inOut", 
            onUpdate: () => {
                handle.style.left = `${sliderPos.val}%`;
                afterLayer.style.clipPath = `inset(0 ${100 - sliderPos.val}% 0 0)`;
            }
        })
        .to(sliderPos, { 
            val: 50, 
            duration: 1, 
            ease: "power2.out", 
            onUpdate: () => {
                handle.style.left = `${sliderPos.val}%`;
                afterLayer.style.clipPath = `inset(0 ${100 - sliderPos.val}% 0 0)`;
            }
        });

        const updateSlider = (percentStr) => {
            const p = parseFloat(percentStr);
            afterLayer.style.clipPath = `inset(0 ${100 - p}% 0 0)`;
        }

        const moveSlider = (e) => {
            let x;
            if (e.type === 'touchmove') {
                x = e.touches[0].clientX - slider.getBoundingClientRect().left;
            } else {
                x = e.clientX - slider.getBoundingClientRect().left;
            }
            
            let percent = (x / slider.offsetWidth) * 100;
            if (percent < 0) percent = 0;
            if (percent > 100) percent = 100;

            afterLayer.style.clipPath = `inset(0 ${100 - percent}% 0 0)`;
            handle.style.left = `${percent}%`;
        };

        slider.addEventListener('mousemove', moveSlider);
        slider.addEventListener('touchmove', moveSlider);
    }

    // 4. Sticky CTA Visibility
    const stickyCta = document.getElementById('sticky-cta');
    if (stickyCta) {
        ScrollTrigger.create({
            trigger: ".hero-brutal",
            start: "bottom 20%",
            onEnter: () => stickyCta.classList.add('visible'),
            onLeaveBack: () => stickyCta.classList.remove('visible')
        });
    }

    // 5. Offer Countdown Timer
    const timerEl = document.getElementById('offer-timer');
    if (timerEl) {
        let hours = 4, mins = 23, secs = 45;
        setInterval(() => {
            secs--;
            if (secs < 0) { secs = 59; mins--; }
            if (mins < 0) { mins = 59; hours--; }
            if (hours < 0) { hours = 0; mins = 0; secs = 0; }
            timerEl.innerText = `${hours}h ${mins}m ${secs}s`;
        }, 1000);
    }

    // 6. Dynamic Navbar Background
    const navbar = document.getElementById('main-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(3, 3, 3, 0.98)';
        } else {
            navbar.style.background = 'rgba(3, 3, 3, 0.85)';
        }
    });

    // 7. Hamburger Menu
    const hamburgerBtn = document.getElementById('hamburger-btn');
    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', () => {
            const isOpen = document.body.classList.toggle('nav-mobile-open');
            hamburgerBtn.classList.toggle('open', isOpen);
            hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                document.body.classList.remove('nav-mobile-open');
                hamburgerBtn.classList.remove('open');
                hamburgerBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 8. Join Modal Logic
    const modalOverlay = document.getElementById('modal-overlay');
    const btnCloseModal = document.getElementById('btn-close-modal');
    const modalButtons = document.querySelectorAll('.btn-modal');
    const joinForm = document.getElementById('join-form');

    const openModal = (m = modalOverlay) => {
        m.classList.add('active');
        document.body.style.overflow = 'hidden';
    };
    const closeModal = (m = modalOverlay) => {
        m.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    modalButtons.forEach(btn => btn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
    }));

    if (btnCloseModal) btnCloseModal.addEventListener('click', () => closeModal());
    
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal(overlay);
        });
    });

    if (joinForm) {
        joinForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = joinForm.querySelector('button[type="submit"]');
            btn.innerText = 'PROCESSING...';
            setTimeout(() => {
                btn.innerText = 'ACCESS GRANTED.';
                btn.style.backgroundColor = '#CCFF00';
                setTimeout(() => {
                    closeModal();
                    joinForm.reset();
                    btn.innerText = 'Submit Application';
                }, 1500);
            }, 1000);
        });
    }

    // 9. Scroll Reveal Logic
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => {
        ScrollTrigger.create({
            trigger: el,
            start: "top 85%",
            onEnter: () => el.classList.add('active'),
            // onLeaveBack: () => el.classList.remove('active'), // Optional: hide again when scrolling up
        });
    });
    const particleContainer = document.getElementById('hero-particles');
    if (particleContainer) {
        const PARTICLE_COUNT = 30;
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const p = document.createElement('div');
            p.classList.add('particle');
            const size = Math.random() * 4 + 2;
            const left = Math.random() * 100;
            const duration = Math.random() * 10 + 8;
            const delay = Math.random() * 12;
            p.style.cssText = `width: ${size}px; height: ${size}px; left: ${left}%; bottom: -10px; animation-duration: ${duration}s; animation-delay: ${delay}s; opacity: 0;`;
            particleContainer.appendChild(p);
        }
    }

    // 10. Animated Stat Counters (GSAP-ified)
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(el => {
        const target = parseInt(el.getAttribute('data-target'));
        ScrollTrigger.create({
            trigger: el,
            start: "top 90%",
            onEnter: () => {
                gsap.to(el, {
                    innerText: target,
                    duration: 2,
                    snap: { innerText: 1 },
                    onUpdate: function() {
                        el.innerText = Math.floor(this.targets()[0].innerText) + (target > 100 ? '+' : '');
                    }
                });
            }
        });
    });

    // 11. Challenge Form Helper
    const challengeForm = document.getElementById('challenge-form');
    if (challengeForm) {
        challengeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            document.getElementById('challenge-success').classList.remove('hidden');
            challengeForm.style.opacity = '0.4';
            challengeForm.style.pointerEvents = 'none';
        });
    }
});
