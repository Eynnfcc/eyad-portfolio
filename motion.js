/* GSAP layer. The site works without this file: if GSAP does not load, or the
   visitor prefers reduced motion, the simpler CSS animations are used instead. */
if (window.gsap && window.ScrollTrigger && window.SplitText && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  gsap.ticker.lagSmoothing(0);   /* keep real time, so a slow device never waits longer for content */
  gsap.defaults({ ease: 'power4.out', duration: 1 });
  const root = document.documentElement, $ = s => document.querySelector(s), $$ = s => gsap.utils.toArray(s);
  const early = performance.now() < 900;   /* before the CSS opening starts */

  /* ---------- opening ---------- */
  if (early) root.classList.add('gsap-hero');
  if (early && !$('#home').hidden) {
    const split = SplitText.create('.hero h1 b', { type: 'chars' });
    gsap.timeline({ onComplete: () => split.revert() })
      .from(split.chars, { yPercent: 120, rotate: 12, transformOrigin: '0 100%', stagger: .028, duration: 1.1 }, .1)
      .fromTo('.photo', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut', clearProps: 'clipPath' }, 0)
      .from('.fit img', { scale: 1.35, duration: 1.8, ease: 'expo.out', clearProps: 'transform' }, .35)
      .from('.hero p, .hero .row > *', { y: 30, autoAlpha: 0, stagger: .09, duration: .8, clearProps: 'all' }, .75)
      .from('.detect', { xPercent: -90, yPercent: 70, scale: 1.9, autoAlpha: 0, duration: .7, ease: 'power3.inOut' }, 1.05)
      .to('.detect', { keyframes: { scale: [1, 1.1, 1] }, duration: .4, ease: 'power2.out' })
      .from('.detect span', { clipPath: 'inset(0% 100% 0% 0%)', duration: .45, clearProps: 'clipPath' }, '<.1');
  }

  /* ---------- things that enter once; app.js calls this ---------- */
  root.classList.add('gsap');
  const letters = (el, vars) => {
    const s = SplitText.create(el, { type: 'words,chars', mask: 'words' });
    gsap.from(s.chars, { yPercent: 115, stagger: .018, duration: .9, onComplete: () => s.revert(), ...vars });
  };
  window.onReveal = el => {
    const i = +getComputedStyle(el).getPropertyValue('--d') || 0;
    if (el.matches('.panel h3')) return letters(el.querySelector('a') || el);
    if (el.matches('#contact h2')) return letters(el, { rotate: 14, stagger: .035, duration: 1.1 });
    if (el.matches('.head, .intro')) {
      letters(el.querySelector('h2'));
      return gsap.from(el.querySelector('p'), { y: 24, autoAlpha: 0, delay: .3 });
    }
    if (el.matches('.panel .row')) return gsap.from(el.children, { y: 26, scale: .8, autoAlpha: 0, stagger: .08, delay: .25, ease: 'back.out(1.8)', duration: .7, clearProps: 'all' });
    if (el.closest('#certs')) return gsap.from(el, { y: 120, rotate: i % 2 ? 5 : -5, autoAlpha: 0, delay: i * .12, duration: 1.2, clearProps: 'all' });
    gsap.from(el, { y: 44, autoAlpha: 0, delay: i * .08, clearProps: 'all' });
  };

  /* ---------- tied to the scroll position ---------- */
  gsap.to('.fit', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top 64px', end: 'bottom 64px', scrub: true } });
  gsap.fromTo('#progress', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .4 } });
  gsap.from('#skill-list button', { y: 40, autoAlpha: 0, stagger: .03, duration: .7, clearProps: 'transform,opacity,visibility', scrollTrigger: { trigger: '#skill-list', start: 'top 85%', once: true } });

  gsap.matchMedia().add('(min-width:900px) and (min-height:680px)', () => {
    const panels = $$('.panel');
    panels.forEach((p, i) => {
      gsap.fromTo(p.querySelector('.visual > *'), { yPercent: 16, rotate: i % 2 ? 4 : -4, scale: .84 }, { yPercent: 0, rotate: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'top 64px', scrub: .5 } });
      if (panels[i + 1]) gsap.fromTo(p.firstElementChild, { scale: 1, y: 0, rotate: 0, opacity: 1 }, { scale: .84, y: 50, rotate: i % 2 ? 1.5 : -1.5, opacity: .25, ease: 'none', immediateRender: false, scrollTrigger: { trigger: panels[i + 1], start: 'top bottom', end: 'top 64px', scrub: true } });
    });
  });

  /* ---------- project pages are built on the fly, so set up and clean up each time ---------- */
  let page = null;
  const setPage = () => {
    page?.revert(); page = null;
    if (!$('#detail').hidden) page = gsap.context(() => {
      if ($('#detail .flow')) gsap.fromTo('.flow li', { '--line': 0 }, { '--line': 1, ease: 'none', stagger: 1, duration: 1, scrollTrigger: { trigger: '.flow', start: 'top 88%', end: 'top 40%', scrub: .5 } });
      $$('.shot img').forEach(im => gsap.fromTo(im, { scale: .86 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: im, start: 'top bottom', end: 'top 45%', scrub: .5 } }));
      if ($('#detail .next')) gsap.from('.next b', { xPercent: 12, ease: 'none', scrollTrigger: { trigger: '.next', start: 'top bottom', end: 'center 60%', scrub: .5 } });
    }, '#detail');
    ScrollTrigger.refresh();
  };
  document.addEventListener('viewchange', setPage);
  setPage();
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());

  /* ---------- buttons lean towards the pointer ---------- */
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    let held = null;
    const free = () => { if (held) gsap.to(held, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.4)', overwrite: 'auto' }); held = null; };
    addEventListener('pointermove', e => {
      const b = e.target.closest?.('.btn');
      if (b !== held) free();
      if (!b) return;
      held = b;
      const r = b.getBoundingClientRect();
      gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .22, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4, overwrite: 'auto' });
    }, { passive: true });
    document.addEventListener('pointerleave', free);
  }
}
