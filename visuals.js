/* Animated drawing for each project id. A project with no entry here
   uses its `image`, or a large typographic panel. Motion is in style.css. */
const VISUALS = (() => {
  const svg = s => `<svg viewBox="0 0 640 480" aria-hidden="true">${s}</svg>`;

  const nodes = [[80, 345, 'Request'], [200, 140, 'Scout'], [320, 345, 'Extract'], [440, 140, 'Recommend'], [540, 300, 'Report']];
  const football = svg(`
    <g fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3">
      <rect x="12" y="30" width="600" height="420"/><path d="M312 30v420"/><circle cx="312" cy="240" r="70"/>
      <path d="M12 130h88v220H12M612 130h-88v220h88"/><path d="M612 195h22v90h-22" stroke-opacity="1"/></g>
    <polyline points="${nodes.map(n => n[0] + ',' + n[1]).join(' ')} 622,240" fill="none" stroke="#ffd52e" stroke-width="4" stroke-dasharray="3 13" stroke-linecap="round"/>
    ${nodes.map(([x, y, t], i) => `<g class="player" style="--i:${i}"><circle cx="${x}" cy="${y}" r="27" fill="#fff"/><path d="M${x - 11} ${y - 10}l7-4h8l7 4 5 9-7 3v13h-18v-13l-7-3z" fill="#0b6f3d"/></g>
      <text x="${x}" y="${y + (y < 240 ? -40 : 56)}" text-anchor="middle" fill="#fff" stroke="#0b6f3d" stroke-width="8" paint-order="stroke">${t}</text>`).join('')}
    <g class="ball"><circle r="12" fill="#fff" stroke="#111" stroke-width="3"/><path d="M0-6l6 4-2 7h-8l-2-7z" fill="#111"/></g>`);

  const slots = ['Credit card', 'Credit reporting', 'Debt collection', 'Mortgages & loans', 'Retail banking'];
  const envelope = `<rect width="124" height="82" rx="5" fill="#fff"/><path d="M0 82l48-44h28l48 44z" fill="#f3dfe7"/><path d="M0 5q0-5 5-5h114q5 0 5 5L62 50z" fill="#fff" stroke="#1c0f16" stroke-width="3" stroke-linejoin="round"/><rect width="124" height="82" rx="5" fill="none" stroke="#1c0f16" stroke-width="3"/>`;
  const complaints = svg(`
    <path d="M160 240h28M330 240h36" stroke="#1c0f16" stroke-width="4" stroke-linecap="round"/>
    ${slots.map((t, i) => `<g class="slot" style="--i:${i}"><rect x="378" y="${28 + i * 86}" width="256" height="72" rx="8" fill="#1c0f16"/><rect class="hit" x="378" y="${28 + i * 86}" width="256" height="72" rx="8" fill="#c9205a"/><rect x="394" y="${41 + i * 86}" width="224" height="5" rx="2.5" fill="#ffb9d3" opacity=".6"/><text x="396" y="${78 + i * 86}" fill="#fff">${t}</text></g>`).join('')}
    ${[1, 3, 0].map((s, i) => `<g class="mail" style="--i:${i};--y:${23 + s * 86}px;--r:${[-6, 5, -2][i]}deg;--sy:${[70, 200, 325][i]}px"><g>${envelope}</g></g>`).join('')}
    <circle cx="258" cy="240" r="66" fill="#c9205a"/><text x="258" y="248" text-anchor="middle" fill="#fff">RoBERTa</text>`);

  const lines = (x, y, n, hits) => Array.from({ length: n }, (_, i) => {
    const w = [190, 172, 196, 150][i % 4], h = hits.indexOf(i);
    return (h > -1 ? `<rect class="mark" style="--i:${h}" x="${x - 6}" y="${y + i * 27 - 9}" width="${w + 12}" height="24" fill="#ffd52e"/>` : '') +
      `<rect x="${x}" y="${y + i * 27}" width="${w}" height="7" rx="3.5" fill="#1a1500" opacity="${h > -1 ? 1 : .22}"/>`;
  }).join('');
  const rag = svg(`
    <g transform="rotate(-7 160 260)"><rect x="34" y="62" width="250" height="350" rx="6" fill="#d9ae00"/></g>
    <g transform="rotate(4 160 260)"><rect x="34" y="62" width="250" height="350" rx="6" fill="#fff3bd"/></g>
    <rect x="34" y="62" width="250" height="350" rx="6" fill="#fff"/><text x="60" y="108" fill="#1a1500">Lecture PDF</text>
    ${lines(60, 142, 9, [2, 5, 6])}
    <g fill="none" stroke="#1a1500" stroke-width="4" stroke-linecap="round" class="wire"><path pathLength="1" d="M272 200C330 200 320 262 366 262"/><path pathLength="1" d="M272 292C330 292 320 292 366 292"/></g>
    <g><path d="M372 60h240q10 0 10 10v66q0 10-10 10H420l-24 24v-24h-24q-10 0-10-10V70q0-10 10-10z" fill="#fff"/><text x="386" y="113" fill="#1a1500">Your question</text></g>
    <rect x="372" y="206" width="250" height="206" rx="12" fill="#1a1500"/><text x="396" y="252" fill="#ffd52e">Grounded answer</text>
    ${[198, 176, 202, 120].map((w, i) => `<rect class="ans" style="--i:${i}" x="396" y="${284 + i * 28}" width="${w}" height="9" rx="4.5" fill="#fff"/>`).join('')}`);

  const box = (x, y, w, h, t, i) => `<g class="det" style="--i:${i}"><rect pathLength="1" x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#ff7a1a" stroke-width="5"/><g><rect x="${x - 2.5}" y="${y - 34}" width="${t.length * 13 + 24}" height="34" fill="#ff7a1a"/><text x="${x + 10}" y="${y - 9}" fill="#1a0b00">${t}</text></g></g>`;
  const road = svg(`
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f7a35c"/><stop offset="1" stop-color="#ffd9a0"/></linearGradient><linearGradient id="tar" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#6c6f77"/><stop offset="1" stop-color="#474a52"/></linearGradient><clipPath id="rc"><rect width="640" height="480" rx="14"/></clipPath></defs>
    <g clip-path="url(#rc)"><rect width="640" height="180" fill="url(#sky)"/><circle cx="470" cy="118" r="38" fill="#fff3d6"/>
    <path d="M0 150q90-60 190-22t190-14 260 30v60H0z" fill="#c9793f"/><path d="M0 170q140-40 300-8t340-6v60H0z" fill="#8a5330"/>
    <path d="M0 178h640v302H0z" fill="#6b4a34"/><path d="M262 178h116L700 480H-60z" fill="url(#tar)"/>
    <path d="M268 178h5L-8 480h-26zM367 178h5l302 302h-26z" fill="#fff" opacity=".85"/>
    <g fill="#ffd52e"><path d="M318 186h4l1 18h-6z"/><path d="M316 218h8l2 30h-12z"/><path d="M313 270h14l4 48h-22z"/><path d="M307 350h26l7 80h-40z"/></g>
    <path d="M196 268l18 20-14 18 22 22-20 20 14 26-22 20" fill="none" stroke="#1d1e22" stroke-width="7" stroke-linejoin="round"/><path d="M200 306l-20 12M222 328l22 6M216 374l20 10" stroke="#1d1e22" stroke-width="5"/>
    <ellipse cx="452" cy="378" rx="64" ry="27" fill="#2a2b30"/><path d="M392 372q24-22 62-20t58 20q-26-10-60-10t-60 10z" fill="#141519"/><ellipse cx="456" cy="388" rx="42" ry="11" fill="#7f97a8"/></g>
    ${box(158, 256, 100, 150, 'Crack', 0)}${box(376, 338, 152, 78, 'Pothole', 1)}`);

  const cities = [['Amsterdam', 573], ['Paris', 392], ['London', 362], ['Barcelona', 294], ['Berlin', 245], ['Vienna', 242], ['Lisbon', 238], ['Rome', 205], ['Budapest', 176], ['Athens', 152]];
  const airbnb = svg(`<text x="0" y="26" fill="#1d0705">Average listing price</text>
    ${cities.map(([c, p], i) => `<text x="0" y="${73 + i * 43}" fill="#1d0705">${c}</text><rect class="bar" style="--i:${i}" x="136" y="${51 + i * 43}" width="${p * .75}" height="31" fill="${i ? '#1d0705' : '#fff'}"/><text x="${146 + p * .75}" y="${73 + i * 43}" fill="#1d0705" font-weight="700">€${p}</text>`).join('')}`);

  return { football, complaints, rag, road, airbnb };
})();
