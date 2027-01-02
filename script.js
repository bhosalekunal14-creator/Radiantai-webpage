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
    const words = ['AI-powered applications', 'machine learning models', 'LLMOps pipelines', 'cloud & DevOps platforms', 'enterprise integrations', 'intelligent automation', 'cloud security posture checks', 'AI security guardrails'];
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
    const soundBtn = document.getElementById('chatSound');
    const timerEl = document.getElementById('callTimer');
    if (!body) return;
    const wave = '<span class="wave"><i></i><i></i><i></i><i></i><i></i></span>';
    const demos = {
        docs: { title: 'Enterprise Brain · Document Q&A', steps: [
            ['user', 'What is the payment term in the 2024 supplier contract?'],
            ['ai', 'The contract specifies <b>net 45 days</b> from invoice date, with a 2% early-payment discount within 10 days.<br><span class="src">📎 Supplier_Agreement_2024.pdf · p.12</span>'],
            ['user', 'Does any other document conflict with that?'],
            ['ai', 'Yes. The vendor onboarding policy states <b>net 30 days</b>. I flagged this contradiction for review.<br><span class="src">⚠ Vendor_Policy.docx · p.4</span>']
        ]},
        voice: { title: 'Voice Support Agent · Live Call', voice: true, steps: [
            ['user', 'Hi, I want to reschedule my appointment to Friday.', 'assets/audio/voice-agent-1.m4a', '', 3.85],
            ['ai', 'Sure. I found your booking for Wednesday at 11 AM. Friday has openings at 10 AM and 3 PM. Which works for you?', 'assets/audio/voice-agent-2.m4a', '', 6.6],
            ['user', '3 PM please.', 'assets/audio/voice-agent-3.m4a', '', 1.88],
            ['ai', 'Done. Your appointment is now Friday at 3 PM, and a confirmation is on its way to your phone.', 'assets/audio/voice-agent-4.m4a', '<span class="src">✓ Calendar updated · SMS sent</span>', 5.83]
        ]},
        ops: { title: 'Ops Automation · Agent Workflow', steps: [
            ['user', 'Process the 40 invoices in today\'s inbox and flag anything unusual.'],
            ['ai', 'Working on it. Extracting fields, matching purchase orders and checking totals.<br><span class="src">▸ 40 documents · OCR + validation</span>'],
            ['ai', '<b>37 matched</b> and posted to the ERP. <b>3 flagged</b>: 2 amount mismatches and 1 duplicate invoice. I sent them to finance for approval.<br><span class="src">✓ ERP updated · 3 tasks created</span>']
        ]}
    };
    // One shared audio element; the first clip starts inside a click so browsers allow sound.
    const player = new Audio();
    player.preload = 'auto';
    let run = 0, soundOn = false, timerInt = null;
    function add(role, html) {
        const d = document.createElement('div');
        d.className = 'msg ' + role; d.innerHTML = html;
        body.appendChild(d); body.scrollTop = body.scrollHeight; return d;
    }
    const sleep = (ms) => new Promise(r => setTimeout(r, ms));
    function stopAudio() { try { player.pause(); } catch (e) {} }
    function startTimer() {
        const t0 = Date.now(); timerEl.hidden = false; timerEl.textContent = '📞 00:00';
        clearInterval(timerInt);
        timerInt = setInterval(() => {
            const s = Math.floor((Date.now() - t0) / 1000);
            timerEl.textContent = '📞 ' + String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
        }, 500);
    }
    function stopTimer() { clearInterval(timerInt); }
    // Play one clip. Never waits longer than the clip's known length + 1.5 s.
    function playClip(src, dur, id) {
        return new Promise((resolve) => {
            if (!soundOn) return resolve(false);
            let done = false;
            const finish = (v) => { if (!done) { done = true; resolve(v); } };
            player.onended = () => finish(true);
            player.onerror = () => finish(false);
            player.src = src;
            const p = player.play();
            if (p && p.catch) p.catch((e) => {
                if (e && e.name === 'NotAllowedError') { soundOn = false; updateBtn(); }  // browser blocked sound
                finish(false);
            });
            setTimeout(() => finish(true), (dur + 1.5) * 1000);
        });
    }
    async function typeInto(el, text, ms, id) {
        const step = Math.max(12, ms / Math.max(1, text.length));
        for (let i = 1; i <= text.length; i++) {
            if (id !== run) return;
            el.textContent = text.slice(0, i);
            body.scrollTop = body.scrollHeight;
            await sleep(step);
        }
    }
    function updateBtn(ended) {
        if (!soundBtn) return;
        soundBtn.textContent = ended ? '↻ Replay call' : (soundOn ? '🔇 Mute' : '🔊 Play call with sound');
        soundBtn.classList.toggle('on', soundOn && !ended);
    }
    async function playVoice(id) {
        const label = { user: 'Caller', ai: 'AI Agent' };
        if (soundOn) {
            const r = add('call-status', '📞 Calling RadiantAI Support…');
            await playClip('assets/audio/voice-agent-ring.m4a', 1.1, id);
            if (id !== run) return;
            r.textContent = '📞 Call connected · AI agent answering';
        } else {
            add('call-status', '📞 Call connected · AI agent answering');
        }
        startTimer();
        for (const [role, text, src, extra, dur] of demos.voice.steps) {
            if (id !== run) return;
            if (role === 'ai') {
                const t = add('ai typing', '<i></i><i></i><i></i>');
                await sleep(700);
                if (id !== run) return;
                t.remove();
            } else { await sleep(400); }
            const m = add(role + ' speaking', `<span class="who">${label[role]}</span>${wave}<span class="said"></span>`);
            const said = m.querySelector('.said');
            await Promise.all([playClip(src, dur, id), typeInto(said, text, dur * 1000 * 0.9, id), sleep(dur * 1000)]);
            if (id !== run) return;
            m.classList.remove('speaking');
            if (extra) m.insertAdjacentHTML('beforeend', '<br>' + extra);
            body.scrollTop = body.scrollHeight;
            await sleep(350);
        }
        stopTimer();
        add('call-status', '✓ Call ended · summary saved to CRM');
        if (soundOn) { updateBtn(true); return; }   // don't loop audio
        await sleep(4000);
        if (id === run) play('voice');
    }
    async function play(key) {
        const id = ++run;
        stopAudio(); stopTimer();
        body.innerHTML = '';
        title.textContent = demos[key].title;
        const isVoice = !!demos[key].voice;
        soundBtn.hidden = !isVoice; timerEl.hidden = true;
        updateBtn();
        if (isVoice) return playVoice(id);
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
        if (current === 'voice') soundOn = true;  // the click lets the ring start with sound
        started = true; play(current);
    }));
    if (soundBtn) soundBtn.addEventListener('click', () => {
        if (soundOn && !soundBtn.textContent.includes('Replay')) { soundOn = false; play('voice'); return; }
        soundOn = true; play('voice');
    });
    new IntersectionObserver((es) => {
        if (es[0].isIntersecting && !started) { started = true; play(current); }
        if (!es[0].isIntersecting && soundOn) { stopAudio(); }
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
        useReal = true; setPlaying(false); real.src = 'assets/demo.mp4?v=3';
        const poster = 'assets/demo-poster.jpg?v=3'; real.poster = poster;
        real.hidden = false; big.classList.remove('hide');
        document.querySelector('.vp-controls').style.display = 'none';
        document.getElementById('vpScenes').style.display = 'none';
    }).catch(() => {});
})();

// ===== Security screenshot gallery + reveal =====
(function () {
    const img = document.getElementById('shotImg');
    const tabs = document.querySelectorAll('.shot-tab');
    if (img) {
        tabs.forEach(t => t.addEventListener('click', () => {
            tabs.forEach(x => x.classList.remove('active'));
            t.classList.add('active');
            img.src = 'assets/screens/cloudorbit-' + t.dataset.shot + '.png';
            img.alt = 'CloudOrbit ' + t.textContent.trim() + ' screen';
        }));
    }
    document.querySelectorAll('.cs-point, .co-platform .ais-card, .co-new, .cs-step, .cs-rec, .shot-gallery, .ais-card, .ais-layer, .ais-flow, .spot-card').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
})();

// ===== Help & Chat widget =====
(function () {
    const root = document.getElementById('rw');
    if (!root) return;
    const $ = (s, el = root) => el.querySelector(s);
    const $$ = (s, el = root) => [...el.querySelectorAll(s)];
    const launcher = $('#rwLauncher'), panel = $('#rwPanel'), teaser = $('#rwTeaser'), badge = $('#rwBadge');
    const thread = $('#rwThread'), chips = $('#rwChips'), input = $('#rwInput');
    const EMAIL = 'info@radiantai.in';

    // ---- open / close / tabs ----
    function setOpen(open) {
        root.classList.toggle('open', open);
        launcher.setAttribute('aria-expanded', open);
        panel.setAttribute('aria-hidden', !open);
        if (open) { hideTeaser(); badge.classList.remove('show'); setTimeout(() => ($('.rw-view.active button, .rw-view.active input') || panel).focus(), 250); }
        else launcher.focus();
    }
    function show(view) {
        $$('.rw-view').forEach(v => v.classList.toggle('active', v.dataset.view === view));
        $$('.rw-tabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === view));
        if (view === 'messages') { startChat(); setTimeout(() => input.focus(), 50); }
        if (view === 'help') { renderHelp($('[data-search-help]').value); }
    }
    launcher.addEventListener('click', () => setOpen(!root.classList.contains('open')));
    $$('[data-close]').forEach(b => b.addEventListener('click', () => setOpen(false)));
    $$('[data-go]').forEach(b => b.addEventListener('click', () => show(b.dataset.go)));
    $$('[data-tab]').forEach(b => b.addEventListener('click', () => show(b.dataset.tab)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('open')) setOpen(false); });
    $$('[data-jump]').forEach(a => a.addEventListener('click', () => setOpen(false)));

    // ---- teaser bubble ----
    function hideTeaser() { teaser.classList.remove('show'); }
    setTimeout(() => {
        if (root.classList.contains('open') || sessionStorage.getItem('rwTeaser')) return;
        teaser.classList.add('show'); badge.classList.add('show');
    }, 6000);
    $('#rwTeaserX').addEventListener('click', e => { e.stopPropagation(); hideTeaser(); sessionStorage.setItem('rwTeaser', '1'); });
    teaser.addEventListener('click', () => { setOpen(true); show('messages'); });

    // ---- book a call: prefill the contact form ----
    function book(note) {
        setOpen(false);
        const msg = document.getElementById('message');
        if (msg && !msg.value) msg.value = note || "I'd like to book a 30-minute discovery call with an AI expert.";
        const c = document.getElementById('contact');
        if (c) window.scrollTo({ top: c.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
        setTimeout(() => document.getElementById('name') && document.getElementById('name').focus({ preventScroll: true }), 700);
    }
    $$('[data-book]').forEach(b => b.addEventListener('click', () => book()));

    // ---- help articles from the page FAQ ----
    const articles = [...document.querySelectorAll('#faq .faq-item')].map((d, i) => ({
        id: i, q: d.querySelector('summary').textContent.trim(), a: d.querySelector('p').textContent.trim(), el: d
    }));
    const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const mark = (text, words) => { let h = esc(text); words.forEach(w => { if (w.length > 1) h = h.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); }); return h; };
    function search(q) {
        const words = q.toLowerCase().split(/\s+/).filter(Boolean);
        if (!words.length) return { words, list: articles };
        return { words, list: articles.filter(a => words.every(w => (a.q + ' ' + a.a).toLowerCase().includes(w))) };
    }
    function renderList(ul, q, limit) {
        const { words, list } = search(q);
        ul.innerHTML = '';
        if (!list.length) { ul.innerHTML = `<li class="rw-empty">No articles match. <button class="rw-act" data-ask>Ask the assistant</button></li>`; ul.querySelector('[data-ask]').onclick = () => { show('messages'); send(q); }; return 0; }
        list.slice(0, limit || 99).forEach(a => {
            const li = document.createElement('li');
            li.innerHTML = `<button><span>${mark(a.q, words)}</span></button>`;
            li.firstChild.onclick = () => openArticle(a);
            ul.appendChild(li);
        });
        return list.length;
    }
    function renderHelp(q) {
        const n = renderList($('[data-help-links]'), q);
        $('[data-help-count]').textContent = q ? `${n} result${n === 1 ? '' : 's'} for “${q}”` : `${articles.length} articles`;
    }
    function openArticle(a) {
        setOpen(false);
        a.el.open = true;
        window.scrollTo({ top: a.el.getBoundingClientRect().top + window.scrollY - 110, behavior: 'smooth' });
        a.el.classList.add('rw-flash'); setTimeout(() => a.el.classList.remove('rw-flash'), 2200);
    }
    const homeSearch = $('[data-search-home]'), helpSearch = $('[data-search-help]');
    renderList($('[data-home-links]'), '', 3);
    homeSearch.addEventListener('input', () => renderList($('[data-home-links]'), homeSearch.value, 4));
    homeSearch.addEventListener('keydown', e => { if (e.key === 'Enter') { helpSearch.value = homeSearch.value; show('help'); } });
    helpSearch.addEventListener('input', () => renderHelp(helpSearch.value));

    // ---- scripted assistant (answers from site content; no backend) ----
    const KB = [
        { k: ['hello', 'hi', 'hey', 'namaste'], a: 'Hello! 👋 I can tell you about our AI services, the Enterprise Brain, CloudOrbit, AI Security, or help you book a call.' },
        { k: ['service', 'offer', 'what do you do', 'capabilit'], a: 'We design, build, deploy and maintain AI for businesses:\n• AI-powered applications and ML models\n• LLMOps, cloud infrastructure and DevOps\n• Enterprise software integration and automation\n• Custom software and IT & AI consulting\n• Ongoing technical support', link: ['#services', 'See all 12 services'] },
        { k: ['enterprise brain', 'brain', 'knowledge', 'rag', 'document', 'search'], a: 'The Enterprise Brain ingests your documents in any format. Agents then plan, retrieve, validate and act, and every answer cites its source page. It also flags documents that contradict each other.', link: ['#enterprise-brain', 'Explore Enterprise Brain'] },
        { k: ['cloudorbit', 'tagmaster', 'tagging', 'finops', 'billing', 'compliance', 'posture', 'cis', 'iso', 'soc', 'pci', 'dpdp', 'rbi', 'aws', 'azure', 'gcp', 'misconfig', 'vulnerab'], a: 'CloudOrbit scans AWS, Azure and GCP against CIS, ISO 27001, PCI DSS, SOC 2, DPDP, RBI and ISO 42001 controls. Every finding comes with a prioritized fix and setup steps, and the CISO Agent explains results in plain language. It also includes multi-cloud monitoring with an on-prem agent, cost management, TagMaster tag governance and LLMOps.', link: ['#cloud-security', 'Explore CloudOrbit'] },
        { k: ['ai security', 'prompt injection', 'jailbreak', 'leak', 'guardrail', 'red team', 'red-team', 'owasp', 'attack'], a: 'Our AI Security product protects LLM apps, RAG pipelines and agents from prompt injection, data leakage and agent abuse. It combines red-team testing before launch with runtime guardrails and audit trails.', link: ['#ai-security', 'Explore AI Security'] },
        { k: ['llmops', 'mlops', 'deploy', 'devops', 'kubernetes', 'pipeline', 'monitor'], a: 'We ship AI to production with DevOps and LLMOps pipelines: evaluation, versioning, containerized deployment, monitoring and cost control. After launch we keep improving and supporting it.' },
        { k: ['integrat', 'erp', 'crm', 'sap', 'salesforce', 'legacy', 'api'], a: 'Yes. We connect AI to ERP, CRM, data platforms and legacy systems through APIs and middleware, so it fits into the tools your teams already use.' },
        { k: ['price', 'pricing', 'cost', 'quote', 'budget', 'how much'], a: 'Pricing depends on scope, so we start with a free 30-minute discovery call and then send a fixed proposal.', book: true },
        { k: ['demo', 'video', 'trial', 'see it'], a: 'You can watch our product walkthrough on this page, or book a call for a live demo with your own data.', link: ['#video', 'Watch the demo video'], book: true },
        { k: ['international', 'country', 'abroad', 'global', 'usa', 'uk', 'europe', 'time zone'], a: 'Yes. We work with clients in India and internationally, across time zones.' },
        { k: ['support', 'maintenance', 'sla', 'after launch'], a: 'We provide ongoing support and maintenance: monitoring, model updates, patching and incident response.' },
        { k: ['contact', 'email', 'phone', 'call', 'reach', 'talk', 'human', 'person', 'expert', 'meeting', 'book'], a: `You can email us at <a href="mailto:${EMAIL}">${EMAIL}</a> or book a free discovery call with an AI expert.`, book: true },
        { k: ['where', 'location', 'office', 'pune', 'india', 'address'], a: 'We are based in Pune, Maharashtra, India, and work with teams worldwide.' },
        { k: ['industr', 'healthcare', 'finance', 'bank', 'manufactur', 'retail', 'legal', 'education', 'saas'], a: 'We build for healthcare, finance & banking, engineering, manufacturing, retail, education, legal and SaaS.', link: ['#industries', 'See industries'] },
        { k: ['thank', 'thanks', 'great', 'ok', 'cool'], a: "You're welcome! Anything else I can help with?" }
    ];
    const SUGGEST = ['What services do you offer?', 'Tell me about CloudOrbit', 'How does AI Security work?', 'Book a call'];
    let started = false, transcript = [];
    const scrollDown = () => { thread.scrollTop = thread.scrollHeight; };
    function addMsg(who, html, isText) {
        const d = document.createElement('div');
        d.className = 'rw-m ' + who;
        if (isText) d.textContent = html; else d.innerHTML = html;
        thread.appendChild(d); scrollDown(); return d;
    }
    function setChips(list) {
        chips.innerHTML = '';
        list.forEach(t => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.onclick = () => send(t); chips.appendChild(b); });
    }
    function startChat() {
        if (started) return; started = true;
        const now = new Date();
        thread.insertAdjacentHTML('beforeend', `<span class="rw-time">Today ${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}</span>`);
        botSay("Hi! I'm the Radiant Assistant 🤖. Ask me about our AI services, CloudOrbit or AI Security, or book a call with an expert.");
        setChips(SUGGEST);
    }
    function botSay(html, extra) {
        const t = document.createElement('div'); t.className = 'rw-typing'; t.innerHTML = '<i></i><i></i><i></i>';
        thread.appendChild(t); scrollDown();
        setTimeout(() => {
            t.remove();
            const m = addMsg('bot', html);
            transcript.push('Assistant: ' + m.textContent);
            if (extra) extra(m);
            scrollDown();
        }, 650 + Math.min(900, html.length * 6));
    }
    function actions(m, { link, book: bk, handoff }) {
        const wrap = document.createElement('div');
        if (link) { const a = document.createElement('a'); a.className = 'rw-act'; a.href = link[0]; a.textContent = link[1] + ' →'; a.onclick = () => setOpen(false); wrap.appendChild(a); }
        if (bk) { const b = document.createElement('button'); b.className = 'rw-act'; b.textContent = '📅 Book a call'; b.onclick = () => book(); wrap.appendChild(b); }
        if (handoff) {
            const mail = document.createElement('a'); mail.className = 'rw-act';
            mail.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Website chat enquiry')}&body=${encodeURIComponent(transcript.join('\n'))}`;
            mail.textContent = '✉️ Email this chat to our team'; wrap.appendChild(mail);
            const f = document.createElement('button'); f.className = 'rw-act'; f.textContent = '📝 Use the contact form';
            f.onclick = () => book(transcript.filter(l => l.startsWith('You:')).map(l => l.slice(5)).join('\n')); wrap.appendChild(f);
        }
        if (wrap.children.length) { wrap.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap'; m.appendChild(wrap); }
    }
    function send(text) {
        text = (text || '').trim();
        if (!text) return;
        addMsg('me', text, true); transcript.push('You: ' + text); input.value = '';
        const low = text.toLowerCase();
        const email = (text.match(/[^\s@]+@[^\s@]+\.[a-z]{2,}/i) || [])[0];
        if (email) {
            const f = document.getElementById('email'); if (f && !f.value) f.value = email;
            return botSay(`Thanks! I've added <b>${esc(email)}</b> to the contact form. To reach our team now, send this chat by email or submit the form.`, m => actions(m, { handoff: true }));
        }
        if (low === 'book a call') return botSay('Great. I will take you to the contact form with your request filled in.', m => actions(m, { book: true }));
        let best = null, score = 0;
        KB.forEach(e => { const s = e.k.reduce((n, k) => n + (new RegExp('\\b' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(low) ? k.length : 0), 0); if (s > score) { score = s; best = e; } });
        if (best) { botSay(best.a, m => actions(m, best)); setChips(SUGGEST.filter(s => s.toLowerCase() !== low)); return; }
        const hits = search(text).list.slice(0, 2);
        if (hits.length) return botSay('These help articles may answer that:', m => {
            hits.forEach(a => { const b = document.createElement('button'); b.className = 'rw-act'; b.style.marginRight = '6px'; b.textContent = a.q; b.onclick = () => openArticle(a); m.appendChild(b); });
        });
        botSay("I don't have an answer for that yet. Our team can help: share your email here, send this chat by email, or use the contact form.", m => actions(m, { handoff: true }));
    }
    $('#rwCompose').addEventListener('submit', e => { e.preventDefault(); send(input.value); });
})();
