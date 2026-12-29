const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navbar = document.getElementById('navbar');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
    });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

const canvas = document.getElementById('ascii-bg');
const ctx = canvas.getContext('2d');
const chars = ['*', '+', '.', '⊹', '⟡', '✧'];
let stars = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function initStars() {
    stars = [];
    const count = Math.floor((canvas.width * canvas.height) / 14000);
    for (let i = 0; i < count; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            speed: 0.3 + Math.random() * 0.9,
            char: chars[Math.floor(Math.random() * chars.length)],
            size: 16 + Math.random() * 14,
            opacity: 0.25 + Math.random() * 0.55
        });
    }
}

function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        ctx.fillStyle = `rgba(93, 0, 255, ${s.opacity})`;
        ctx.font = `${s.size}px "VT323Local", monospace`;
        ctx.fillText(s.char, s.x, s.y);
        s.y += s.speed;
        if (s.y > canvas.height + 20) {
            s.y = -20;
            s.x = Math.random() * canvas.width;
        }
    }
    requestAnimationFrame(animateStars);
}

resizeCanvas();
initStars();
animateStars();

window.addEventListener('resize', () => {
    resizeCanvas();
    initStars();
});