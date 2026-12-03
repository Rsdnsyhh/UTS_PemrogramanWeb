document.getElementById('year').textContent = new Date().getFullYear();

(function () {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ready = window.gsap && window.ScrollTrigger && window.Lenis && window.Motion;

  // Tanpa library atau pengguna minta gerakan dikurangi: tampilkan semua konten apa adanya.
  if (!ready || reduce) { root.classList.remove('js'); return; }

  const { animate, inView, hover } = Motion;
  const ease = [0.22, 1, 0.36, 1];

  /* ---- Lenis: scroll halus, disinkronkan dengan GSAP ---- */
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ lerp: 0.09 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(a.getAttribute('href') === '#top' ? 0 : target, { offset: -64, duration: 1.3 });
    });
  });

  /* ---- GSAP: intro hero, parallax foto, progres scroll ---- */
  const name = document.querySelector('.name');
  const text = name.textContent.trim();
  name.setAttribute('aria-label', text);
  name.innerHTML = [...text].map((c) => `<span class="ch" aria-hidden="true">${c}</span>`).join('');

  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .set(['.name', '.portrait'], { visibility: 'visible' })
    .from('.ch', { yPercent: 115, duration: 1.1, stagger: 0.045 })
    .from('.portrait', { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.3, ease: 'power3.inOut' }, 0.1)
    .fromTo('.lead', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.9 }, 0.6)
    .fromTo('.actions', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.9 }, 0.75);

  gsap.fromTo('.portrait img',
    { yPercent: -6, scale: 1.14 },
    { yPercent: 6, scale: 1.14, ease: 'none',
      scrollTrigger: { trigger: '.portrait', start: 'top bottom', end: 'bottom top', scrub: true } });

  gsap.to('.progress', { scaleX: 1, ease: 'none',
    scrollTrigger: { start: 0, end: 'max', scrub: 0.2 } });

  /* ---- Motion: animasi masuk saat terlihat ---- */
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    const group = el.matches('.card, .skills div') ? [...el.parentElement.children] : [el];
    const delay = group.indexOf(el) * 0.1;
    inView(el, () => {
      animate(el, { opacity: [0, 1], y: [28, 0] }, { duration: 0.8, delay, ease });
    }, { margin: '0px 0px -12% 0px' });
  });

  /* ---- Motion: hover (hanya perangkat dengan pointer) ---- */
  hover('.card', (el) => {
    animate(el, { y: -6 }, { duration: 0.35, ease });
    return () => animate(el, { y: 0 }, { duration: 0.35, ease });
  });
  hover('.btn', (el) => {
    animate(el, { scale: 1.04 }, { duration: 0.25, ease });
    return () => animate(el, { scale: 1 }, { duration: 0.25, ease });
  });
})();
