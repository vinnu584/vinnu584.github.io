// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Scroll reveal for cards/sections
const revealTargets = document.querySelectorAll(
  '.glass-card, .section-title, .timeline-item, .skills-orbit'
);
revealTargets.forEach((el) => el.classList.add('reveal'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealTargets.forEach((el) => observer.observe(el));

// Back-to-top button
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 500);
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Moving star dots + data/math symbols across the whole page
const pageStars = document.getElementById('pageStars');
const STAR_COUNT = 700;
const STAR_COLORS = ['#ffffff', '#38bdf8', '#a855f7', '#f472b6', '#facc15', '#4ade80'];
const MATH_SYMBOLS = ['+', '-', '×', '÷', '=', '%', 'Σ', '√', 'π', '∞', '∫', '≈', '0', '1'];

const starFrag = document.createDocumentFragment();
for (let i = 0; i < STAR_COUNT; i++) {
  const isSymbol = i < STAR_COUNT / 2;
  const dot = document.createElement('div');

  const color = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];
  const dx = (Math.random() * 90 - 45).toFixed(0); // -45 - 45px
  const dy = (Math.random() * 90 - 45).toFixed(0);
  const duration = (Math.random() * 2 + 1.5).toFixed(1); // 1.5 - 3.5s (fast)
  const delay = (Math.random() * -3.5).toFixed(1); // desync loops

  dot.style.left = `${Math.random() * 100}%`;
  dot.style.top = `${Math.random() * 100}%`;
  dot.style.setProperty('--dx', `${dx}px`);
  dot.style.setProperty('--dy', `${dy}px`);
  dot.style.setProperty('--start-op', (Math.random() * 0.4 + 0.6).toFixed(2));
  dot.style.setProperty('--end-op', (Math.random() * 0.2 + 0.1).toFixed(2));
  dot.style.animationDuration = `${duration}s`;
  dot.style.animationDelay = `${delay}s`;

  if (isSymbol) {
    dot.className = 'star-symbol';
    dot.textContent = MATH_SYMBOLS[Math.floor(Math.random() * MATH_SYMBOLS.length)];
    const fontSize = (Math.random() * 10 + 10).toFixed(1); // 10 - 20px
    dot.style.fontSize = `${fontSize}px`;
    dot.style.color = color;
    dot.style.textShadow = `0 0 6px ${color}`;
  } else {
    dot.className = 'star-dot';
    const size = (Math.random() * 3 + 2).toFixed(1); // 2 - 5px
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.background = color;
    dot.style.boxShadow = `0 0 6px 1px ${color}`;
  }

  starFrag.appendChild(dot);
}
pageStars.appendChild(starFrag);
