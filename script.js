document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollAnimations();
    initMatrix();
    addGlitchEffect();
    initTypingCursor();
});

function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            if (pageYOffset >= section.offsetTop - 200) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

function initScrollAnimations() {
    const elements = document.querySelectorAll(
        '.skill-category, .project-card, .stat, .experience-item, .credential-item, .language-item'
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.5s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -80px 0px' });

    elements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

function initMatrix() {
    window.addEventListener('scroll', () => {
        const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        document.getElementById('matrixBg').style.opacity = 0.6 + (pct / 500);
    });
}

function addGlitchEffect() {
    const el = document.querySelector('.glitch');
    if (!el) return;

    setInterval(() => {
        const rand = () => (Math.random() * 8 - 4).toFixed(1);
        el.style.textShadow = `
            ${rand()}px ${rand()}px 12px rgba(255,62,108,${(Math.random()*0.4+0.4).toFixed(2)}),
            ${rand()}px ${rand()}px 12px rgba(0,212,255,${(Math.random()*0.4+0.4).toFixed(2)})
        `;
    }, 200);
}

// Blinking cursor on hero prompt
function initTypingCursor() {
    const prompt = document.querySelector('.hero-prompt');
    if (!prompt) return;
    const cursor = document.createElement('span');
    cursor.textContent = '█';
    cursor.style.cssText = 'color:#00d4ff;animation:blink 1s step-end infinite;font-size:0.8em;margin-left:2px;';
    const style = document.createElement('style');
    style.textContent = '@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}';
    document.head.appendChild(style);
    prompt.appendChild(cursor);
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});