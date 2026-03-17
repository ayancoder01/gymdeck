document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Intersection Observer for Scroll Reveals
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15, // Trigger when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px" // Trigger slightly before it hits the true bottom
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // 2. Dynamic Navbar Background
    const navbar = document.getElementById('main-nav');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(5, 5, 5, 0.98)';
        } else {
            navbar.style.background = 'rgba(5, 5, 5, 0.85)';
        }
    });

    // 2a. Hamburger Menu
    const hamburgerBtn = document.getElementById('hamburger-btn');
    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', () => {
            const isOpen = document.body.classList.toggle('nav-mobile-open');
            hamburgerBtn.classList.toggle('open', isOpen);
            hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
        });

        // Close on any nav link click
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                document.body.classList.remove('nav-mobile-open');
                hamburgerBtn.classList.remove('open');
                hamburgerBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 2b. Newsletter form
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            document.getElementById('newsletter-success').classList.remove('hidden');
            newsletterForm.style.opacity = '0.4';
            newsletterForm.style.pointerEvents = 'none';
        });
    }


    // 3. Join Modal Logic
    const modalOverlay = document.getElementById('modal-overlay');
    const btnCloseModal = document.getElementById('btn-close-modal');
    const modalButtons = document.querySelectorAll('.btn-modal');
    const joinForm = document.getElementById('join-form');

    // Open Modal
    modalButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent standard anchor jumping if attached to <a>
            modalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
    });

    // Close Modal Function
    const closeModal = () => {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scrolling
    };

    // Close via Close Button
    btnCloseModal.addEventListener('click', closeModal);

    // Close via clicking outside the modal box
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // Handle form submission (prevent default refresh for demo)
    joinForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = joinForm.querySelector('button[type="submit"]');
        const originalText = btn.innerText;
        
        // Mock loading state
        btn.innerText = 'PROCESSING...';
        btn.style.backgroundColor = 'white';
        btn.style.color = 'black';

        setTimeout(() => {
            btn.innerText = 'APPLICATION RECEIVED.';
            btn.style.backgroundColor = '#CCFF00'; // Volt
            btn.style.color = '#050505'; // Pitch black
            
            setTimeout(() => {
                closeModal();
                joinForm.reset();
                // Reset button state
                btn.innerText = originalText;
                btn.style.backgroundColor = '';
                btn.style.color = '';
            }, 1500);
        }, 1000);
    });

    // 4. Hero Particle Generator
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
            p.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                left: ${left}%;
                bottom: -10px;
                animation-duration: ${duration}s;
                animation-delay: ${delay}s;
                opacity: 0;
            `;
            particleContainer.appendChild(p);
        }
    }

    // 5. Animated Stat Counters
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                statNumbers.forEach(el => {
                    const target = parseInt(el.getAttribute('data-target'));
                    const duration = 1500;
                    const step = target / (duration / 16);
                    let current = 0;
                    const timer = setInterval(() => {
                        current += step;
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }
                        el.textContent = Math.floor(current) + (target > 100 ? '+' : '');
                    }, 16);
                });
            }
        });
    }, { threshold: 0.3 });

    const statsSection = document.getElementById('stats');
    if (statsSection) statsObserver.observe(statsSection);

    // 5. Generic Modal Helper
    function openModal(modalEl) {
        modalEl.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeModalEl(modalEl) {
        modalEl.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    // Close on overlay click for all modals
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                closeModalEl(overlay);
            }
        });
    });

    // 6. Video Modal Logic
    const videoModal = document.getElementById('video-modal');
    const btnCloseVideo = document.getElementById('btn-close-video');
    const videoTitle = document.getElementById('video-title');
    
    document.querySelectorAll('.video-card').forEach(card => {
        card.addEventListener('click', () => {
            const videoName = card.getAttribute('data-video');
            videoTitle.innerText = videoName;
            openModal(videoModal);
        });
    });
    
    if (btnCloseVideo) btnCloseVideo.addEventListener('click', () => closeModalEl(videoModal));

    // 7. Book Class Logic
    const bookModal = document.getElementById('book-modal');
    const btnCloseBook = document.getElementById('btn-close-book');
    const bookClassName = document.getElementById('book-class-name');
    const bookForm = document.getElementById('book-form');
    
    document.querySelectorAll('.btn-book').forEach(btn => {
        btn.addEventListener('click', () => {
            const className = btn.getAttribute('data-class');
            bookClassName.innerText = 'Booking: ' + className;
            openModal(bookModal);
        });
    });
    
    if (btnCloseBook) btnCloseBook.addEventListener('click', () => closeModalEl(bookModal));
    
    if (bookForm) {
        bookForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = bookForm.querySelector('button[type="submit"]');
            submitBtn.innerText = 'BOOKED SECURELY.';
            submitBtn.style.backgroundColor = '#CCFF00';
            submitBtn.style.color = '#000';
            setTimeout(() => {
                closeModalEl(bookModal);
                bookForm.reset();
                submitBtn.innerText = 'Confirm Booking';
                submitBtn.style.backgroundColor = '';
                submitBtn.style.color = '';
            }, 1500);
        });
    }

    // 8. Login Modal Logic
    const loginModal = document.getElementById('login-modal');
    const btnOpenLogin = document.getElementById('btn-open-login');
    const btnCloseLogin = document.getElementById('btn-close-login');
    const loginForm = document.getElementById('login-form');
    
    if (btnOpenLogin) btnOpenLogin.addEventListener('click', () => openModal(loginModal));
    if (btnCloseLogin) btnCloseLogin.addEventListener('click', () => closeModalEl(loginModal));
    
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = loginForm.querySelector('button[type="submit"]');
            submitBtn.innerText = 'AUTHENTICATING...';
            setTimeout(() => {
                submitBtn.innerText = 'ACCESS GRANTED';
                submitBtn.style.backgroundColor = '#CCFF00';
                submitBtn.style.color = '#000';
                setTimeout(() => {
                    closeModalEl(loginModal);
                    loginForm.reset();
                    submitBtn.innerText = 'Log In';
                    submitBtn.style.backgroundColor = '';
                    submitBtn.style.color = '';
                }, 1000);
            }, 800);
        });
    }

    // 9. Macro Calculator Logic
    const macroForm = document.getElementById('macro-calculator');
    const macroResultBox = document.getElementById('macro-result');
    if (macroForm) {
        macroForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const weight = parseFloat(document.getElementById('macro-weight').value);
            const goal = document.getElementById('macro-goal').value;
            
            if (weight > 0) {
                // Base maintenance ~15 kcals per lb for active gym goer
                let baseCals = weight * 15;
                let finalCals = baseCals;
                
                if (goal === 'cut') finalCals -= 500;
                else if (goal === 'bulk') finalCals += 500;
                
                // Macros
                let protein = weight; // 1g per lb
                let fats = weight * 0.4; // 0.4g per lb
                
                let proteinCals = protein * 4;
                let fatCals = fats * 9;
                
                let remainingCals = finalCals - (proteinCals + fatCals);
                let carbs = remainingCals / 4;
                if (carbs < 0) carbs = 0; // boundary check
                
                document.getElementById('val-cals').innerText = Math.round(finalCals);
                document.getElementById('val-protein').innerText = Math.round(protein) + 'g';
                document.getElementById('val-carbs').innerText = Math.round(carbs) + 'g';
                document.getElementById('val-fats').innerText = Math.round(fats) + 'g';
                
                macroResultBox.classList.remove('hidden');
                
                // Animation effect
                document.querySelectorAll('.macro-val').forEach(el => {
                    el.style.transform = 'scale(1.1)';
                    el.style.color = '#FFFFFF';
                    setTimeout(() => {
                        el.style.transform = 'scale(1)';
                        el.style.color = 'var(--color-volt)';
                    }, 300);
                });
            }
        });
    }
    // 10. Challenge of the Week Form
    const challengeForm = document.getElementById('challenge-form');
    const challengeSuccess = document.getElementById('challenge-success');
    if (challengeForm) {
        challengeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const timeInput = document.getElementById('challenge-time').value.trim();
            if (timeInput) {
                challengeSuccess.classList.remove('hidden');
                challengeForm.style.opacity = '0.4';
                challengeForm.style.pointerEvents = 'none';
            }
        });
    }

});
