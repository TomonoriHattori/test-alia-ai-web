/* =========================================================
   スクロールでフェードイン
   対象はここで指定（HTMLの変更は不要）
   ========================================================= */
const FADE_TARGETS = [
  '.sec-head',
  '.grid2',
  '.grid3',
  '.usecase',
  '.steps',
  '.perf-big',
  '.table-scroll',
  '.doclinks',
];

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('IntersectionObserver' in window && !reduceMotion) {
  const items = document.querySelectorAll(FADE_TARGETS.join(','));
  items.forEach((el) => el.classList.add('js-fade'));

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target); // 一度表示したら終了
    });
  }, { rootMargin: '0px 0px -10% 0px' });

  items.forEach((el) => io.observe(el));
}
