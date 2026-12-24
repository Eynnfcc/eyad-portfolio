{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const colours = p => `--bg:${esc(p.bg)};--fg:${esc(p.ink)}`;
const ext = 'target="_blank" rel="noopener"';
const LABELS = { live: 'Live demo', github: 'GitHub', linkedin: 'LinkedIn post' };
const links = p => Object.keys(LABELS).filter(k => p.links?.[k]).map(k => `<a class="btn" href="${esc(p.links[k])}" ${ext}>${LABELS[k]}</a>`).join('');
const drawing = p => VISUALS[p.id] || (p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy">` : `<span class="big">${esc(p.title.split(' ')[0])}</span>`);

/* ---------- build the home page from projects.js ---------- */
$('#panels').innerHTML = PROJECTS.map(p => `
  <article class="panel" id="p-${p.id}" style="${colours(p)}"><div class="panel-in">
    <a class="visual" href="#/${p.id}" aria-label="${esc(p.visualAlt || p.title)}">${drawing(p)}</a>
    <div class="copy"><p class="field">${esc(p.field)}</p><h3><a href="#/${p.id}">${esc(p.title)}</a></h3><p>${esc(p.summary)}</p>
      <div class="row"><a class="btn solid" href="#/${p.id}">See how it works</a>${links(p)}</div></div>
  </div></article>`).join('');

const count = {};
PROJECTS.forEach(p => p.stack.forEach(s => count[s] = (count[s] || 0) + 1));
const skills = Object.keys(count).sort((a, b) => count[b] - count[a]);
$('#skill-list').innerHTML = skills.map(s => `<button type="button" aria-pressed="false">${esc(s)}</button>`).join('') +
  `<p class="more">Also in my toolkit: ${MORE_SKILLS.map(esc).join(', ')}.</p>`;
function pick(b) {
  $$('#skill-list button').forEach(x => x.setAttribute('aria-pressed', x === b));
  const s = b.textContent, used = PROJECTS.filter(p => p.stack.includes(s));
  $('#skill-proof').innerHTML = `<p>${esc(s)} is in ${used.length} ${used.length === 1 ? 'project' : 'projects'}</p>` +
    used.map((p, i) => `<a href="#/${p.id}" style="${colours(p)};--i:${i}">${esc(p.title)}</a>`).join('');
}
$('#skill-list').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; pick(b);
  if (innerWidth < 900) $('#skill-proof').scrollIntoView({ behavior: calm.matches ? 'instant' : 'smooth', block: 'center' }); });
pick($('#skill-list button'));

$('#certs').innerHTML = CERTIFICATES.map((c, i) => `<div class="rise" style="--d:${i}"><button type="button" data-i="${i}" aria-label="Enlarge ${esc(c.title)}"><img src="${esc(c.image)}" alt="${esc(c.title)} certificate" loading="lazy"></button>
  <h3>${esc(c.title)}</h3><p>${esc(c.issuer)}</p><div class="row">${c.links.map(l => `<a href="${esc(l[1])}" ${ext}>${esc(l[0])}</a>`).join('')}</div></div>`).join('');
const box = $('#box');
$('#certs').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const c = CERTIFICATES[b.dataset.i], img = $('img', box);
  img.src = c.image; img.alt = `${c.title}, ${c.issuer}`;
  $('.row', box).innerHTML = c.links.map(l => `<a class="btn" href="${esc(l[1])}" ${ext}>${esc(l[0])}</a>`).join('');
  box.showModal();
});
$('#box-close').onclick = () => box.close();
box.addEventListener('click', e => { if (e.target === box) box.close(); });

/* ---------- project pages (#/id) with a morph between views ---------- */
const home = $('#home'), detail = $('#detail');
let current = null, homeY = 0;
const find = () => location.hash.startsWith('#/') ? PROJECTS.find(p => p.id === location.hash.slice(2)) : null;

function detailHTML(p) {
  const n = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
  return `<div class="lead" style="${colours(p)}"><a class="back" href="#work" data-back>All projects</a><h1>${esc(p.title)}</h1>
    <div class="panel-in"><div class="copy"><p class="field">${esc(p.field)}</p><p>${esc(p.summary)}</p><div class="row">${links(p)}</div></div><div class="visual" role="img" aria-label="${esc(p.visualAlt || p.title)}">${drawing(p)}</div></div></div>
    <div class="story band"><div class="rise"><h2>The problem</h2><p>${esc(p.problem)}</p></div><div class="rise" style="--d:1"><h2>What I built</h2><p>${esc(p.built)}</p></div></div>
    ${p.steps?.length ? `<div class="how band"><h2>How it works</h2><ol class="flow">${p.steps.map((s, i) => `<li class="rise" style="--d:${i}"><strong>${esc(s[0])}</strong>${esc(s[1])}</li>`).join('')}</ol></div>` : ''}
    ${(p.gallery || []).map(g => `<figure class="shot rise"><img src="${esc(g[0])}" alt="${esc(g[1])}" loading="lazy"><figcaption>${esc(g[1])}</figcaption></figure>`).join('')}
    <div class="used band"><h2>Built with</h2><ul>${p.stack.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>
    ${n === p ? '' : `<a class="next" href="#/${n.id}" style="${colours(n)}"><span>Next project</span><b>${esc(n.title)}</b></a>`}`;
}
const parts = p => p && (detail.hidden ? [$(`#p-${p.id} .visual`), $(`#p-${p.id} h3`)] : [$('.visual', detail), $('h1', detail)]);
const tag = els => els?.forEach((e, i) => e && (e.style.viewTransitionName = i ? 'title' : 'visual'));
const untag = () => $$('.visual,.panel h3,#detail h1').forEach(e => e.style.viewTransitionName = '');
const jump = y => scrollTo({ top: y, behavior: 'instant' });

function show(p, target) {
  const from = current, leaving = !from && p;
  if (leaving) homeY = scrollY;
  const swap = () => {
    untag(); current = p;
    home.hidden = !!p; detail.hidden = !p; detail.innerHTML = p ? detailHTML(p) : '';
    document.title = p ? `${p.title} | Eyad Hassan` : 'Eyad Hassan | AI Engineer Portfolio';
    if (p) jump(0); else if (target && target.id !== 'work') target.scrollIntoView({ behavior: 'instant' });
    else { const el = $(`#p-${from?.id}`); jump(el ? panelY(el) : homeY); }
    watch(); onScroll(); document.dispatchEvent(new Event('viewchange'));
  };
  if (!document.startViewTransition || calm.matches) { swap(); $('#main').focus({ preventScroll: true }); return; }
  tag(parts(from && p ? null : from || p));
  const t = document.startViewTransition(() => { swap(); if (!(from && p)) tag(parts(from || p)); });
  t.ready.catch(() => {}); t.finished.finally(() => { untag(); $('#main').focus({ preventScroll: true }); });
}
/* sticky panels report their stuck position, so add up real heights */
function panelY(el) { let y = $('#panels').getBoundingClientRect().top + scrollY - $('#bar').offsetHeight; for (const p of $$('.panel')) { if (p === el) break; y += p.offsetHeight; } return y; }

addEventListener('hashchange', () => {
  closeMenu();
  const p = find();
  if (p) { if (p !== current) show(p); return; }
  if (current && location.hash !== '#contact' && location.hash !== '#main') show(null, document.getElementById(location.hash.slice(1)));
});
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

/* ---------- scroll: progress, nav state, stacked panels ---------- */
const panels = $$('.panel'), stacked = matchMedia('(min-width:900px) and (min-height:680px)');
const spots = $$('#nav a[href^="#"]').map(a => [a, $(a.getAttribute('href'))]);
let queued = false;
function onScroll() {
  queued = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  const gsapOn = document.documentElement.classList.contains('gsap');  /* motion.js takes over */
  if (!gsapOn) $('#progress').style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  let on = null;
  spots.forEach(([a, s]) => { if (s.getClientRects().length && s.getBoundingClientRect().top < innerHeight * .4) on = a; });
  spots.forEach(([a]) => a.classList.toggle('on', a === on));
  if (home.hidden || gsapOn) return;
  panels.forEach((p, i) => {
    const n = panels[i + 1], inner = p.firstElementChild;
    const c = n && stacked.matches && !calm.matches ? Math.max(0, Math.min(1, 1 - (n.getBoundingClientRect().top - 64) / p.offsetHeight)) : 0;
    inner.style.transform = c ? `translateY(${c * 40}px) scale(${1 - c * .12})` : '';
    inner.style.opacity = c ? 1 - c * .7 : '';
  });
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll);

/* ---------- entrances, and drawings that move only on screen ---------- */
$$('.head,.intro,#contact h2').forEach(e => e.classList.add('rise'));
$$('.panel .copy').forEach(e => [...e.children].forEach((c, i) => { c.classList.add('rise'); c.style.setProperty('--d', i); }));
const riseIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); riseIO.unobserve(e.target); window.onReveal?.(e.target); } }), { threshold: .12 });
const liveIO = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('live', e.isIntersecting)), { threshold: .25 });
function watch() { $$('.rise:not(.in)').forEach(e => riseIO.observe(e)); liveIO.disconnect(); $$('.visual').forEach(e => liveIO.observe(e)); }

/* ---------- menu, copy ---------- */
const nav = $('#nav'), menu = $('#menu');
function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.textContent = 'Menu'; }
menu.onclick = () => { const o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; };
nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
$('#copy').onclick = async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText($('.email').textContent); b.textContent = 'Copied'; } catch { b.textContent = 'Select the address to copy'; }
  setTimeout(() => b.textContent = 'Copy email', 2000);
};

/* ---------- start ---------- */
const first = find();
if (first) { current = first; home.hidden = true; detail.hidden = false; detail.innerHTML = detailHTML(first); document.title = `${first.title} | Eyad Hassan`; }
else if (location.hash.length > 1 && !location.hash.startsWith('#/')) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
watch(); onScroll();
}
