/* ── ヒーロー テキスト入場 ── */
const heroLines = document.querySelectorAll('.hero-line');
requestAnimationFrame(() => {
  heroLines.forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 200 + i * 180);
  });
});

/* ── パララックス ── */
const heroBg = document.getElementById('hero-bg');
let ticking = false;
let cachedScrollY = 0;

function updateHeroBg() {
  heroBg.style.transform = `scale(1.1) translateY(${cachedScrollY * 0.3}px)`;
  ticking = false;
}

window.addEventListener('scroll', () => {
  cachedScrollY = window.scrollY;
  if (!ticking) {
    requestAnimationFrame(updateHeroBg);
    ticking = true;
  }
}, { passive: true });

requestAnimationFrame(updateHeroBg);

/* ── スクロールボタン ── */
/* 「SCROLL」は逆さま。タップすると正しい向きに戻ってから移動し、少し経つとまた逆さまになる */
const scrollBtn = document.getElementById('scroll-btn');
scrollBtn.addEventListener('click', () => {
  scrollBtn.classList.add('upright');
  setTimeout(() => document.getElementById('mission').scrollIntoView({ behavior: 'smooth' }), 1100);
  setTimeout(() => scrollBtn.classList.remove('upright'), 3000);
});

/* ── シンボル：最初は逆さま。タップするたびに、ひっくり返る ── */
const symbol = document.getElementById('symbol-mark');
symbol.addEventListener('click', () => {
  const upright = symbol.getAttribute('aria-pressed') !== 'true';
  symbol.setAttribute('aria-pressed', String(upright));
});
