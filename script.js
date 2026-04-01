/**
 * AETERNA — Luxury Watch Website
 * Features: Custom cursor, 3D tilt, ambient sound,
 *           stat counters, scroll reveals, ripple effects
 */

(function () {
    'use strict';

    /* ─────────────────────────────────────────────
       CUSTOM CURSOR
       ───────────────────────────────────────────── */
    const cursorGlow = document.getElementById('cursorGlow');
    if (cursorGlow) {
        let cx = window.innerWidth / 2, cy = window.innerHeight / 2;
        let tx = cx, ty = cy;

        document.addEventListener('mousemove', e => {
            tx = e.clientX;
            ty = e.clientY;
        });

        // Smooth lag cursor
        function animateCursor() {
            cx += (tx - cx) * 0.12;
            cy += (ty - cy) * 0.12;
            cursorGlow.style.left = cx + 'px';
            cursorGlow.style.top = cy + 'px';
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Expand on interactive elements
        document.querySelectorAll('a, button, .glass-btn, .collection-card, .spec-item, .support-card').forEach(el => {
            el.addEventListener('mouseenter', () => cursorGlow.classList.add('expanded'));
            el.addEventListener('mouseleave', () => cursorGlow.classList.remove('expanded'));
        });

        document.addEventListener('mouseleave', () => { cursorGlow.style.opacity = '0'; });
        document.addEventListener('mouseenter', () => { cursorGlow.style.opacity = '1'; });
    }

    /* ─────────────────────────────────────────────
       NAVBAR
       ───────────────────────────────────────────── */
    const navbar = document.getElementById('navbar');
    const navHamburger = document.getElementById('navHamburger');
    const navLinks = document.getElementById('navLinks');

    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 60);
        }, { passive: true });
    }

    if (navHamburger && navLinks) {
        navHamburger.addEventListener('click', () => {
            navHamburger.classList.toggle('open');
            navLinks.classList.toggle('open');
        });
        // Close on link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navHamburger.classList.remove('open');
                navLinks.classList.remove('open');
            });
        });
    }

    /* ─────────────────────────────────────────────
       AMBIENT SOUND ENGINE
       ───────────────────────────────────────────── */
    const soundToggle = document.getElementById('soundToggle');
    const soundOnIcon = document.getElementById('soundOnIcon');
    const soundOffIcon = document.getElementById('soundOffIcon');

    let audioCtx = null;
    let isSoundOn = false;
    let tickInterval = null;
    let ambientNodes = [];

    function initAudioContext() {
        if (audioCtx) return;
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }

    function createTickSound() {
        if (!audioCtx) return;
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        const filter = audioCtx.createBiquadFilter();

        filter.type = 'highpass';
        filter.frequency.value = 800;

        osc.type = 'square';
        osc.frequency.value = 1200 + Math.random() * 200;

        gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.018, audioCtx.currentTime + 0.003);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.05);

        osc.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc.start(audioCtx.currentTime);
        osc.stop(audioCtx.currentTime + 0.06);
    }

    function createAmbientDrone() {
        if (!audioCtx) return;
        // Deep, warm hum — luxury ambience
        const osc1 = audioCtx.createOscillator();
        const osc2 = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        const filter = audioCtx.createBiquadFilter();
        const convolver = audioCtx.createConvolver();

        osc1.type = 'sine';
        osc1.frequency.value = 60;
        osc2.type = 'sine';
        osc2.frequency.value = 62;

        filter.type = 'lowpass';
        filter.frequency.value = 400;
        filter.Q.value = 2;

        gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.04, audioCtx.currentTime + 2);

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc1.start();
        osc2.start();

        ambientNodes = [osc1, osc2, gainNode, filter];
    }

    function startSound() {
        initAudioContext();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        createAmbientDrone();
        // Ticking: every 1 second (watchlike beat)
        tickInterval = setInterval(() => {
            createTickSound();
            // Double tick (mechanical watch heartbeat)
            setTimeout(createTickSound, 80);
        }, 1000);
        isSoundOn = true;
        if (soundOnIcon) soundOnIcon.style.display = '';
        if (soundOffIcon) soundOffIcon.style.display = 'none';
    }

    function stopSound() {
        clearInterval(tickInterval);
        ambientNodes.forEach(node => {
            try {
                if (node.gain) {
                    node.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.5);
                    setTimeout(() => { try { node.disconnect(); } catch (e) { } }, 600);
                } else {
                    node.stop(audioCtx.currentTime + 0.5);
                }
            } catch (e) { }
        });
        ambientNodes = [];
        isSoundOn = false;
        if (soundOnIcon) soundOnIcon.style.display = 'none';
        if (soundOffIcon) soundOffIcon.style.display = '';
    }

    if (soundToggle) {
        // Start muted by default — show muted state
        if (soundOnIcon) soundOnIcon.style.display = 'none';
        if (soundOffIcon) soundOffIcon.style.display = '';

        soundToggle.addEventListener('click', () => {
            if (isSoundOn) { stopSound(); } else { startSound(); }
        });
    }

    /* ─────────────────────────────────────────────
       3D TILT ON HERO WATCH
       ───────────────────────────────────────────── */
    const watch3DStage = document.getElementById('watch3DStage');
    if (watch3DStage) {
        const heroSection = document.getElementById('hero');

        window.addEventListener('mousemove', e => {
            if (!heroSection) return;
            const rect = heroSection.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > window.innerHeight) return;

            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const dx = (e.clientX - centerX) / (rect.width / 2);
            const dy = (e.clientY - centerY) / (rect.height / 2);

            const rotY = dx * 14;
            const rotX = -dy * 10;
            watch3DStage.style.transform = `perspective(900px) rotateY(${rotY}deg) rotateX(${rotX}deg)`;
        });

        heroSection && heroSection.addEventListener('mouseleave', () => {
            watch3DStage.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
        });
    }

    /* ─────────────────────────────────────────────
       PARTICLE SYSTEM
       ───────────────────────────────────────────── */
    const pCanvas = document.getElementById('particleCanvas');
    if (pCanvas) {
        const pCtx = pCanvas.getContext('2d');
        const PARTICLE_COUNT = 50;
        const particles = [];

        function resizeParticles() {
            pCanvas.width = pCanvas.offsetWidth;
            pCanvas.height = pCanvas.offsetHeight;
        }

        function initParticles() {
            resizeParticles();
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                particles.push({
                    x: Math.random() * pCanvas.width,
                    y: Math.random() * pCanvas.height,
                    r: Math.random() * 1.4 + 0.2,
                    vx: (Math.random() - 0.5) * 0.18,
                    vy: (Math.random() - 0.5) * 0.18,
                    alpha: Math.random() * 0.4 + 0.05,
                    gold: Math.random() > 0.5,
                });
            }
        }

        function animateParticles() {
            pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
            particles.forEach(p => {
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0) p.x = pCanvas.width;
                if (p.x > pCanvas.width) p.x = 0;
                if (p.y < 0) p.y = pCanvas.height;
                if (p.y > pCanvas.height) p.y = 0;
                pCtx.beginPath();
                pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                pCtx.fillStyle = p.gold
                    ? `rgba(201,168,76,${p.alpha})`
                    : `rgba(245,240,232,${p.alpha * 0.45})`;
                pCtx.fill();
            });
            requestAnimationFrame(animateParticles);
        }

        window.addEventListener('resize', resizeParticles);
        initParticles();
        animateParticles();
    }

    /* ─────────────────────────────────────────────
       SCROLL REVEAL — Intersection Observer
       ───────────────────────────────────────────── */
    const revealEls = document.querySelectorAll(
        '.collection-card, .spec-item, .support-card, .story-inner, .order-inner, .section-header, .reveal-on-scroll'
    );

    revealEls.forEach((el, i) => {
        el.classList.add('reveal-on-scroll');
        el.style.transitionDelay = `${(i % 4) * 0.08}s`;
    });

    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealEls.forEach(el => revealObserver.observe(el));

    /* ─────────────────────────────────────────────
       STAT COUNTER ANIMATION
       ───────────────────────────────────────────── */
    const statNums = document.querySelectorAll('.stat-num[data-target]');

    function animateCounter(el) {
        const target = parseInt(el.dataset.target);
        const duration = 2000;
        const start = performance.now();
        const startVal = 0;

        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(startVal + (target - startVal) * eased);
            el.textContent = current.toLocaleString();
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    }

    const counterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNums.forEach(el => counterObserver.observe(el));

    /* ─────────────────────────────────────────────
       3D CARD TILT — Collection Cards
       ───────────────────────────────────────────── */
    document.querySelectorAll('.collection-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 8}deg) translateY(-6px)`;
        });
        card.addEventListener('mouseleave', () => {
            const isFeatured = card.classList.contains('featured');
            card.style.transform = isFeatured ? 'translateY(-20px)' : '';
            card.style.transition = 'transform 0.5s cubic-bezier(0.16,1,0.3,1)';
        });
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'transform 0.1s ease';
        });
    });

    /* ─────────────────────────────────────────────
       BUTTON RIPPLE EFFECT
       ───────────────────────────────────────────── */
    document.querySelectorAll('.glass-btn, .primary-btn, .nav-cta').forEach(btn => {
        btn.addEventListener('click', function (e) {
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height) * 2;
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position:absolute; border-radius:50%; pointer-events:none;
                width:${size}px; height:${size}px;
                left:${e.clientX - rect.left - size / 2}px;
                top:${e.clientY - rect.top - size / 2}px;
                background:rgba(201,168,76,0.2);
                transform:scale(0); animation:rippleAnim 0.65s ease-out forwards;`;
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 700);
        });
    });

    // Add ripple keyframes dynamically
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `@keyframes rippleAnim { to { transform:scale(1); opacity:0; } }`;
    document.head.appendChild(rippleStyle);

    /* ─────────────────────────────────────────────
       RESERVE FORM
       ───────────────────────────────────────────── */
    const reserveBtn = document.getElementById('reserveBtn');
    if (reserveBtn) {
        reserveBtn.addEventListener('click', () => {
            const name = document.getElementById('user-name')?.value.trim();
            const email = document.getElementById('user-email')?.value.trim();
            const model = document.getElementById('user-model')?.value;

            if (!name || !email || !model) {
                reserveBtn.innerHTML = '<span class="shimmer-overlay"></span>⚠ Please fill all fields';
                reserveBtn.style.background = 'linear-gradient(135deg, #5a3a00, #8a5800)';
                setTimeout(() => {
                    reserveBtn.innerHTML = '<span class="shimmer-overlay"></span>Reserve Now';
                    reserveBtn.style.background = '';
                }, 2500);
                return;
            }

            reserveBtn.innerHTML = '<span class="shimmer-overlay"></span>✓ Reservation Received';
            reserveBtn.style.background = 'linear-gradient(135deg, #1a4a1a, #2d7a2d)';
            reserveBtn.disabled = true;

            // Play a confirmation tick if sound is on
            if (isSoundOn && audioCtx) {
                for (let i = 0; i < 3; i++) {
                    setTimeout(createTickSound, i * 100);
                }
            }
        });
    }

    /* ─────────────────────────────────────────────
       SMOOTH ANCHOR SCROLL
       ───────────────────────────────────────────── */
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            const id = link.getAttribute('href');
            if (id === '#') return;
            const target = document.querySelector(id);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    /* ─────────────────────────────────────────────
       SECTION SEPARATOR LINES
       ───────────────────────────────────────────── */
    // Add a parallax subtlety to the background glow
    const heroBgGlow = document.querySelector('.hero-bg-glow');
    if (heroBgGlow) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            heroBgGlow.style.transform = `translate(0, calc(-50% + ${scrollY * 0.15}px))`;
        }, { passive: true });
    }

})();
