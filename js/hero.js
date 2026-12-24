/* ── 下層ページのヒーロー文字の登場（タイトル → 英字の順に、下から浮かび上がる） ── */
document.querySelectorAll('.hero-line').forEach((el, i) => {
  setTimeout(() => el.classList.add('visible'), 300 + i * 150);
});
