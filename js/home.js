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
document.getElementById('scroll-btn').addEventListener('click', () => {
  document.getElementById('mission').scrollIntoView({ behavior: 'smooth' });
});

/* ── シンボル：逆さまから、ふわっと起き上がる（一度だけ） ──
   JS が動かない場合や、動きを減らす設定の場合は、最初から正しい向きで表示する */
const symbol = document.getElementById('symbol-mark');
if (symbol && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  symbol.classList.add('symbol-flip');
  new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    symbol.classList.add('upright');
    observer.disconnect();
  }, { threshold: 0.9, rootMargin: '0px 0px -15% 0px' }).observe(symbol);
}
