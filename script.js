const question = document.getElementById('question');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const heartsBg = document.getElementById('heartsBg');
const burstLayer = document.getElementById('burstLayer');

/* ---------- Floating hearts background ---------- */

for (let i = 0; i < 14; i++) {
    const heart = document.createElement('span');
    heart.className = 'bg-heart';
    heart.textContent = '❤';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = 14 + Math.random() * 34 + 'px';
    heart.style.opacity = (0.15 + Math.random() * 0.35).toFixed(2);
    heart.style.animationDuration = 8 + Math.random() * 10 + 's';
    // Negative delay so the sky is already populated on load
    heart.style.animationDelay = -Math.random() * 18 + 's';
    heartsBg.appendChild(heart);
}

/* ---------- No button: escape on hover ---------- */

const noMessages = ['No', 'Please no', "Don't!", 'Noooo…'];
let msgIndex = 0;
const EDGE_MARGIN = 12;

function escapeNo() {
    msgIndex = (msgIndex + 1) % noMessages.length;
    noBtn.textContent = noMessages[msgIndex];

    const maxX = window.innerWidth - noBtn.offsetWidth - EDGE_MARGIN * 2;
    const maxY = window.innerHeight - noBtn.offsetHeight - EDGE_MARGIN * 2;
    const x = EDGE_MARGIN + Math.random() * Math.max(0, maxX);
    const y = EDGE_MARGIN + Math.random() * Math.max(0, maxY);

    noBtn.classList.add('escaped');
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';

    // Restart the bounce animation on every move
    noBtn.classList.remove('bounce');
    void noBtn.offsetWidth;
    noBtn.classList.add('bounce');
}

noBtn.addEventListener('mouseover', escapeNo);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    escapeNo();
}, { passive: false });

// Keep the escaped button inside the viewport if the window shrinks
window.addEventListener('resize', () => {
    if (!noBtn.classList.contains('escaped')) return;
    const rect = noBtn.getBoundingClientRect();
    const maxX = window.innerWidth - noBtn.offsetWidth - EDGE_MARGIN;
    const maxY = window.innerHeight - noBtn.offsetHeight - EDGE_MARGIN;
    noBtn.style.left = Math.min(Math.max(EDGE_MARGIN, rect.left), Math.max(EDGE_MARGIN, maxX)) + 'px';
    noBtn.style.top = Math.min(Math.max(EDGE_MARGIN, rect.top), Math.max(EDGE_MARGIN, maxY)) + 'px';
});

/* ---------- Yes button: celebration ---------- */

function burstHearts() {
    const symbols = ['❤️', '💖', '💕', '💗', '✨'];
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const reach = Math.max(window.innerWidth, window.innerHeight) * 0.45;

    for (let i = 0; i < 70; i++) {
        const p = document.createElement('span');
        p.className = 'burst-heart';
        p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        const angle = Math.random() * Math.PI * 2;
        const dist = 120 + Math.random() * reach;
        p.style.left = cx + 'px';
        p.style.top = cy + 'px';
        p.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
        p.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
        p.style.fontSize = 16 + Math.random() * 28 + 'px';
        p.style.animationDelay = Math.random() * 0.25 + 's';
        burstLayer.appendChild(p);
        setTimeout(() => p.remove(), 3000);
    }
}

yesBtn.addEventListener('click', () => {
    document.body.classList.add('celebrated');
    question.textContent = 'I knew it 🥰';
    burstHearts();
});
