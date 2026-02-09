/* =======================================
   TERRAN DENIZEN — 2026 Interactions
   ======================================= */

(() => {
    'use strict';

    // ===== Navbar Scroll =====
    const navbar = document.getElementById('navbar');
    const hero = document.getElementById('hero');
    let lastScroll = 0;

    function updateNavbar() {
        const scrollY = window.scrollY;
        const heroHeight = hero ? hero.offsetHeight : window.innerHeight;

        if (scrollY > heroHeight * 0.6) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = scrollY;
    }

    window.addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar();

    // ===== Text Splitting for [data-split] =====
    document.querySelectorAll('[data-split]').forEach(el => {
        const html = el.innerHTML;
        // Split by <br> first, then by words within each line
        const lines = html.split(/<br\s*\/?>/i);
        el.innerHTML = lines.map((line, lineIdx) => {
            const words = line.trim().split(/\s+/);
            const wordSpans = words.map((word, wordIdx) => {
                const globalIdx = lineIdx * 10 + wordIdx;
                return `<span class="word"><span class="word-inner" style="transition-delay: ${0.06 * globalIdx + 0.15}s">${word}</span></span>`;
            }).join('');
            return wordSpans;
        }).join('<br>');
    });

    // ===== Hero Parallax =====
    const heroBg = document.querySelector('.hero-bg');
    const heroContent = document.querySelector('.hero-content');

    function updateParallax() {
        const scrollY = window.scrollY;
        const heroH = window.innerHeight;

        if (scrollY < heroH * 1.5) {
            const progress = scrollY / heroH;
            // Background moves slower
            if (heroBg) {
                heroBg.style.transform = `translateY(${scrollY * 0.35}px) scale(${1 + progress * 0.05})`;
            }
            // Content fades and moves
            if (heroContent) {
                heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
                heroContent.style.opacity = Math.max(0, 1 - progress * 1.2);
            }
        }
    }

    window.addEventListener('scroll', updateParallax, { passive: true });

    // ===== Entrance Animations =====
    const heroAnimElements = document.querySelectorAll('.hero [data-animate]');

    // Trigger hero on load
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            heroAnimElements.forEach(el => el.classList.add('visible'));
        });
    });

    // Intersection Observer for scroll-triggered reveals
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px'
    });

    document.querySelectorAll('.treks [data-animate], .difference [data-animate], .events [data-animate]').forEach(el => {
        revealObserver.observe(el);
    });

    // ===== Trek Cards Tilt Effect =====
    document.querySelectorAll('.trek-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(800px) rotateY(0) rotateX(0) scale3d(1, 1, 1)';
            card.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
            setTimeout(() => { card.style.transition = ''; }, 600);
        });
    });

    // ===== Scroll-linked progress for navbar border =====
    const style = document.createElement('style');
    document.head.appendChild(style);

    function updateScrollProgress() {
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
        style.textContent = `.navbar.scrolled::after { content: ''; position: absolute; bottom: -1px; left: 0; width: ${progress}%; height: 1px; background: linear-gradient(90deg, transparent, var(--accent), transparent); transition: width 0.1s linear; }`;
    }

    window.addEventListener('scroll', updateScrollProgress, { passive: true });

})();