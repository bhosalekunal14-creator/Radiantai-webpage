// ===== Preloader =====
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 800);
});

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== Mobile Navigation Toggle =====
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileToggle.classList.toggle('active');
});

// Close mobile nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileToggle.classList.remove('active');
    });
});

// ===== Counter Animation =====
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    });
}

// ===== Scroll Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            // Trigger counter animation when hero stats are visible
            if (entry.target.classList.contains('hero-stats')) {
                animateCounters();
            }
        }
    });
}, observerOptions);

// Add animation classes to elements
document.querySelectorAll(
    '.service-card, .process-step, .brain-feature, .industry-card, .tech-category, .contact-card, .about-card'
).forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// Observe hero stats for counter animation
const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    heroStats.classList.add('fade-in');
    observer.observe(heroStats);
}

// Observe section headers
document.querySelectorAll('.section-header').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// ===== Particle Effect for Hero =====
function createParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;

    const particleCount = 30;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 3 + 1}px;
            height: ${Math.random() * 3 + 1}px;
            background: rgba(255, 255, 255, ${Math.random() * 0.3 + 0.1});
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: particleFloat ${Math.random() * 10 + 10}s linear infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        container.appendChild(particle);
    }

    // Add particle animation keyframes
    if (!document.getElementById('particle-styles')) {
        const style = document.createElement('style');
        style.id = 'particle-styles';
        style.textContent = `
            @keyframes particleFloat {
                0% { transform: translateY(0) translateX(0); opacity: 0; }
                10% { opacity: 1; }
                90% { opacity: 1; }
                100% { transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
}

createParticles();

// ===== Service Card Glow Effect =====
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// ===== Contact Form Handler =====
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData.entries());

        // Show success message
        const btn = contactForm.querySelector('button[type="submit"]');
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<span>✓ Message Sent!</span>';
        btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        btn.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.3)';
        btn.disabled = true;

        setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.style.background = '';
            btn.style.boxShadow = '';
            btn.disabled = false;
            contactForm.reset();
        }, 3000);
    });
}

// ===== Smooth scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const position = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top: position, behavior: 'smooth' });
        }
    });
});

// ===== Typing effect for hero (optional enhancement) =====
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// ===== Scroll progress, back-to-top, cursor glow =====
const progressBar = document.getElementById('scrollProgress');
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
    toTop.classList.toggle('show', window.scrollY > 600);
}, { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
const cursorGlow = document.getElementById('cursorGlow');
window.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
}, { passive: true });

// ===== Rotating typed headline =====
(function () {
    const el = document.getElementById('typedText');
    if (!el) return;
    const words = ['AI-powered applications', 'machine learning models', 'LLMOps pipelines', 'cloud & DevOps platforms', 'enterprise integrations', 'intelligent automation'];
    let w = 0, c = 0, del = false;
    function tick() {
        const word = words[w];
        el.textContent = word.slice(0, c);
        let delay = del ? 35 : 70;
        if (!del && c === word.length) { del = true; delay = 1600; }
        else if (del && c === 0) { del = false; w = (w + 1) % words.length; delay = 400; }
        c += del ? -1 : 1;
        setTimeout(tick, delay);
    }
    tick();
})();

// ===== Neural network canvas in hero =====
(function () {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w, h, nodes = [], mouse = { x: -999, y: -999 };
    function resize() {
        const r = canvas.parentElement.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        w = r.width; h = r.height;
        canvas.width = w * dpr; canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.min(90, Math.floor((w * h) / 16000));
        nodes = Array.from({ length: count }, () => ({
            x: Math.random() * w, y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4
        }));
    }
    canvas.parentElement.addEventListener('mousemove', (e) => {
        const r = canvas.getBoundingClientRect();
        mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    canvas.parentElement.addEventListener('mouseleave', () => { mouse.x = mouse.y = -999; });
    function frame() {
        ctx.clearRect(0, 0, w, h);
        for (const n of nodes) {
            n.x += n.vx; n.y += n.vy;
            if (n.x < 0 || n.x > w) n.vx *= -1;
            if (n.y < 0 || n.y > h) n.vy *= -1;
        }
        for (let i = 0; i < nodes.length; i++) {
            const a = nodes[i];
            for (let j = i + 1; j < nodes.length; j++) {
                const b = nodes[j];
                const d = Math.hypot(a.x - b.x, a.y - b.y);
                if (d < 140) {
                    ctx.strokeStyle = `rgba(99,102,241,${(1 - d / 140) * 0.35})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                }
            }
            const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
            if (md < 180) {
                ctx.strokeStyle = `rgba(6,182,212,${(1 - md / 180) * 0.6})`;
                ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
            }
            ctx.fillStyle = 'rgba(6,182,212,0.8)';
            ctx.beginPath(); ctx.arc(a.x, a.y, 2, 0, Math.PI * 2); ctx.fill();
        }
        if (!reduce) requestAnimationFrame(frame);
    }
    resize(); frame();
    window.addEventListener('resize', resize);
})();

// ===== Live AI chat demo =====
(function () {
    const body = document.getElementById('chatBody');
    const title = document.getElementById('chatTitle');
    const tabs = document.querySelectorAll('.demo-tab');
    if (!body) return;
    const wave = '<span class="wave"><i></i><i></i><i></i><i></i><i></i></span>';
    const demos = {
        docs: { title: 'Enterprise Brain · Document Q&A', steps: [
            ['user', 'What is the payment term in the 2024 supplier contract?'],
            ['ai', 'The contract specifies <b>net 45 days</b> from invoice date, with a 2% early-payment discount within 10 days.<br><span class="src">📎 Supplier_Agreement_2024.pdf · p.12</span>'],
            ['user', 'Does any other document conflict with that?'],
            ['ai', 'Yes. The vendor onboarding policy states <b>net 30 days</b>. I flagged this contradiction for review.<br><span class="src">⚠ Vendor_Policy.docx · p.4</span>']
        ]},
        voice: { title: 'Voice Support Agent · Live Call', steps: [
            ['user', wave + 'Hi, I want to reschedule my appointment to Friday.'],
            ['ai', wave + 'Sure. I found your booking for Wednesday at 11 AM. Friday has openings at 10 AM and 3 PM. Which works for you?'],
            ['user', wave + '3 PM please.'],
            ['ai', wave + 'Done. Your appointment is now Friday at 3 PM, and a confirmation is on its way to your phone.<br><span class="src">✓ Calendar updated · SMS sent</span>']
        ]},
        ops: { title: 'Ops Automation · Agent Workflow', steps: [
            ['user', 'Process the 40 invoices in today\'s inbox and flag anything unusual.'],
            ['ai', 'Working on it. Extracting fields, matching purchase orders and checking totals.<br><span class="src">▸ 40 documents · OCR + validation</span>'],
            ['ai', '<b>37 matched</b> and posted to the ERP. <b>3 flagged</b>: 2 amount mismatches and 1 duplicate invoice. I sent them to finance for approval.<br><span class="src">✓ ERP updated · 3 tasks created</span>']
        ]}
    };
    let run = 0;
    function add(role, html) {
        const d = document.createElement('div');
        d.className = 'msg ' + role; d.innerHTML = html;
        body.appendChild(d); body.scrollTop = body.scrollHeight; return d;
    }
    const sleep = (ms) => new Promise(r => setTimeout(r, ms));
    async function play(key) {
        const id = ++run;
        body.innerHTML = '';
        title.textContent = demos[key].title;
        for (const [role, html] of demos[key].steps) {
            if (id !== run) return;
            if (role === 'ai') {
                const t = add('ai typing', '<i></i><i></i><i></i>');
                await sleep(1100);
                if (id !== run) return;
                t.remove();
            } else { await sleep(500); }
            add(role, html);
            await sleep(900);
        }
        await sleep(4000);
        if (id === run) play(key);
    }
    let current = 'docs', started = false;
    tabs.forEach(t => t.addEventListener('click', () => {
        tabs.forEach(x => x.classList.remove('active'));
        t.classList.add('active'); current = t.dataset.demo;
        if (started) play(current);
    }));
    new IntersectionObserver((es, o) => {
        if (es[0].isIntersecting && !started) { started = true; play(current); }
    }, { threshold: 0.3 }).observe(body);
})();

// ===== Reveal extra elements =====
document.querySelectorAll('.faq-item, .brain-stat, .highlight-item, .chat-window, .demo-tabs').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// ===== Demo video player (scripted motion graphic, or real video if assets/demo.mp4 exists) =====
(function () {
    const stage = document.getElementById('vpStage');
    if (!stage) return;
    const scenes = [...stage.querySelectorAll('.vp-scene')];
    const big = document.getElementById('vpBig');
    const toggle = document.getElementById('vpToggle');
    const bar = document.getElementById('vpBar');
    const fill = document.getElementById('vpFill');
    const timeEl = document.getElementById('vpTime');
    const chips = [...document.querySelectorAll('#vpScenes button')];
    const real = document.getElementById('vpReal');
    const SCENE = 8, TOTAL = SCENE * scenes.length;
    const ICON_PLAY = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
    const ICON_PAUSE = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
    let t = 0, playing = false, last = 0, cur = -1, useReal = false;
    const fmt = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

    function show(i) {
        if (i === cur) return;
        cur = i;
        scenes.forEach((sc, k) => {
            sc.classList.remove('active');
            if (k === i) { void sc.offsetWidth; sc.classList.add('active'); }
        });
        chips.forEach((c, k) => c.classList.toggle('active', k === i));
    }
    function render() {
        fill.style.width = (t / TOTAL * 100) + '%';
        timeEl.textContent = fmt(t) + ' / ' + fmt(TOTAL);
        show(Math.min(scenes.length - 1, Math.floor(t / SCENE)));
    }
    function loop(ts) {
        if (!playing) return;
        t += (ts - last) / 1000; last = ts;
        if (t >= TOTAL) { t = TOTAL; render(); setPlaying(false); return; }
        render(); requestAnimationFrame(loop);
    }
    function setPlaying(p) {
        playing = p;
        stage.classList.toggle('paused', !p);
        toggle.innerHTML = p ? ICON_PAUSE : ICON_PLAY;
        big.classList.toggle('hide', p || t > 0);
        if (p) { if (t >= TOTAL) { t = 0; cur = -1; } last = performance.now(); requestAnimationFrame(loop); }
    }
    function seek(sec) { t = Math.max(0, Math.min(TOTAL - 0.01, sec)); cur = -1; render(); }
    function toggleAll() {
        if (useReal) { real.paused ? real.play() : real.pause(); return; }
        setPlaying(!playing);
    }
    big.addEventListener('click', () => { if (useReal) { real.hidden = false; real.play(); big.classList.add('hide'); } else setPlaying(true); });
    toggle.addEventListener('click', toggleAll);
    bar.addEventListener('click', (e) => {
        if (useReal) return;
        const r = bar.getBoundingClientRect();
        seek(((e.clientX - r.left) / r.width) * TOTAL);
        if (!playing) { big.classList.add('hide'); }
    });
    chips.forEach(c => c.addEventListener('click', () => {
        if (useReal) return;
        seek(parseInt(c.dataset.go, 10) * SCENE);
        if (!playing) setPlaying(true);
    }));
    // show first scene as poster
    stage.classList.add('paused'); render(); cur = -1; show(0);

    // autoplay once when scrolled into view (muted motion graphic only)
    let auto = false;
    new IntersectionObserver((es) => {
        if (es[0].isIntersecting && !auto && !useReal) { auto = true; setPlaying(true); }
        else if (!es[0].isIntersecting && playing) setPlaying(false);
    }, { threshold: 0.5 }).observe(stage);

    // use a real video if one has been added
    fetch('assets/demo.mp4', { method: 'HEAD' }).then(r => {
        if (!r.ok) return;
        useReal = true; setPlaying(false); real.src = 'assets/demo.mp4';
        const poster = 'assets/demo-poster.jpg'; real.poster = poster;
        real.hidden = false; big.classList.remove('hide');
        document.querySelector('.vp-controls').style.display = 'none';
        document.getElementById('vpScenes').style.display = 'none';
    }).catch(() => {});
})();
