const loader = document.querySelector('.loader');
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.querySelector('.theme-toggle');
const tabButtons = document.querySelectorAll('.tab-btn');
const projectCards = document.querySelectorAll('.projeto-card');

window.addEventListener('load', () => {
    setTimeout(() => loader?.classList.add('hidden'), 550);
    initTheme();
    initHeroTypewriter();
    observeRevealItems();
    observeCounters();
    observeSkillBars();
    updateActiveSection();
});

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        const active = hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', String(active));
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
        hamburger?.setAttribute('aria-expanded', 'false');
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (event) {
        const selector = this.getAttribute('href');
        if (!selector || selector === '#') return;
        const target = document.querySelector(selector);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 20);
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        heroBg.style.transform = `translateY(${window.scrollY * 0.12}px)`;
    }
    updateActiveSection();
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 860) {
        navMenu?.classList.remove('active');
        hamburger?.classList.remove('active');
        hamburger?.setAttribute('aria-expanded', 'false');
    }
});

function updateActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';

    sections.forEach(section => {
        const top = section.offsetTop - 180;
        const height = section.offsetHeight;
        if (window.scrollY >= top && window.scrollY < top + height) {
            current = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
}

function initHeroTypewriter() {
    const subtitle = document.querySelector('.hero-subtitle');
    if (!subtitle) return;

    const text = subtitle.dataset.text || subtitle.textContent.trim();
    subtitle.textContent = '';
    let index = 0;

    function type() {
        if (index < text.length) {
            subtitle.textContent += text.charAt(index);
            index += 1;
            setTimeout(type, 11);
        }
    }

    type();
}

function observeRevealItems() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
        items.forEach(item => item.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    items.forEach(item => observer.observe(item));
}

function observeCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const heroStats = document.querySelector('.hero-stats');
    if (!heroStats || counters.length === 0) return;

    const startCounters = () => {
        counters.forEach(counter => {
            const target = Number(counter.dataset.target || 0);
            const duration = 1100;
            const startTime = performance.now();

            const animate = (time) => {
                const progress = Math.min((time - startTime) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                counter.textContent = Math.floor(target * eased).toLocaleString('pt-BR');
                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    counter.textContent = target.toLocaleString('pt-BR');
                }
            };

            requestAnimationFrame(animate);
        });
    };

    if (!('IntersectionObserver' in window)) {
        startCounters();
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounters();
                observer.disconnect();
            }
        });
    }, { threshold: 0.35 });

    observer.observe(heroStats);
}

function observeSkillBars() {
    const fills = document.querySelectorAll('.progress-fill');
    const panel = document.querySelector('.skills-panel');
    if (!panel || fills.length === 0) return;

    const animateBars = () => {
        fills.forEach(fill => {
            fill.style.width = fill.dataset.width || '0%';
        });
    };

    if (!('IntersectionObserver' in window)) {
        animateBars();
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateBars();
                observer.disconnect();
            }
        });
    }, { threshold: 0.25 });

    observer.observe(panel);
}

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        tabButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const selected = button.dataset.tab;

        projectCards.forEach(card => {
            const categories = (card.dataset.categories || '').split(',');
            const show = selected === 'all' || categories.includes(selected);
            card.style.display = show ? 'flex' : 'none';
            if (show) {
                requestAnimationFrame(() => card.classList.add('visible'));
            } else {
                card.classList.remove('visible');
            }
        });
    });
});

function initTheme() {
    const savedTheme = localStorage.getItem('portfolio-theme');
    const isDark = savedTheme === 'dark';
    document.body.classList.toggle('dark-mode', isDark);
    updateThemeText(isDark);

    themeToggle?.addEventListener('click', () => {
        const dark = document.body.classList.toggle('dark-mode');
        localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light');
        updateThemeText(dark);
    });
}

function updateThemeText(isDark) {
    if (!themeToggle) return;
    themeToggle.innerHTML = isDark
        ? '<i class="fas fa-sun"></i><span>Modo claro</span>'
        : '<i class="fas fa-moon"></i><span>Modo escuro</span>';
}
