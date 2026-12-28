// Scroll reveal. Content stays visible without JavaScript or with reduced motion.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('m-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.stat,.ddl-person,.fig,.post-item,.featured-post,.research-card,.track-card,.doc-card,.ddl-add > h2,.ddl-add > video').forEach((el, i) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.style.setProperty('--d', (i % 4) * 80 + 'ms');
    el.classList.add('m-wait');
    io.observe(el);
  });
}
