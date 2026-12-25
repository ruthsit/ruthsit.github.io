{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FPS = 25;
const tc = s => { s = Math.max(0, s); const f = Math.floor((s % 1) * FPS), t = Math.floor(s); return [Math.floor(t / 3600), Math.floor(t / 60) % 60, t % 60, f].map(n => String(n).padStart(2, '0')).join(':'); };
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const ICON = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
  on: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H3v6h3l5 4zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg>',
  off: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H3v6h3l5 4zM22 9l-6 6M16 9l6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="10" stroke-width="1.5"/><path d="M7.5 12.5l3 3 6-6.5"/></svg>',
  film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>',
  replay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/></svg>'
};
const CASES = window.CASES, DATA = window.CLIPDATA || {}, FILMS = window.FILMS;
/* ---------- toast ---------- */
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 1800); };
const copy = async txt => { try { await navigator.clipboard.writeText(txt); toast('Copied'); } catch { toast('Couldn’t copy'); } };

const APPS = {"pr": ["Premiere Pro", "<img src=\"posters/tools/pr.jpg\" alt=\"\">"], "ps": ["Photoshop", "<img src=\"posters/tools/ps.jpg\" alt=\"\">"], "ae": ["After Effects", "<img src=\"posters/tools/ae.jpg\" alt=\"\">"], "canva": ["Canva", "<img src=\"posters/tools/canva.jpg\" alt=\"\">"], "capcut": ["CapCut", "<img src=\"posters/tools/capcut.jpg\" alt=\"\">"], "figma": ["Figma", "<img src=\"posters/tools/figma.jpg\" alt=\"\">"], "grok": ["Grok", "<img src=\"posters/tools/grok.jpg\" alt=\"\">"], "resolve": ["DaVinci Resolve", "<img src=\"posters/tools/resolve.png\" alt=\"\">"], "higgs": ["Higgsfield", "<i class=\"ico\" style=\"background:#0b0b0d;box-shadow:inset 0 0 0 1px #2a2f3b\"><svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\"><path d=\"M22 16v32M42 16v32M22 32h20\"/></svg></i>"], "claude": ["Claude Code", "<i class=\"ico\" style=\"background:#d97757\"><svg viewBox=\"0 0 64 64\" fill=\"#fff\"><rect x=\"31\" y=\"8\" width=\"2.6\" height=\"22\" rx=\"1.3\" transform=\"rotate(0 32 32)\"/><rect x=\"31\" y=\"8\" width=\"2.6\" height=\"22\" rx=\"1.3\" transform=\"rotate(30 32 32)\"/><rect x=\"31\" y=\"8\" width=\"2.6\" height=\"22\" rx=\"1.3\" transform=\"rotate(60 32 32)\"/><rect x=\"31\" y=\"8\" width=\"2.6\" height=\"22\" rx=\"1.3\" transform=\"rotate(90 32 32)\"/><rect x=\"31\" y=\"8\" width=\"2.6\" height=\"22\" rx=\"1.3\" transform=\"rotate(120 32 32)\"/><rect x=\"31\" y=\"8\" width=\"2.6\" height=\"22\" rx=\"1.3\" transform=\"rotate(150 32 32)\"/><rect x=\"31\" y=\"8\" width=\"2.6\" height=\"22\" rx=\"1.3\" transform=\"rotate(180 32 32)\"/><rect x=\"31\" y=\"8\" width=\"2.6\" height=\"22\" rx=\"1.3\" transform=\"rotate(210 32 32)\"/><rect x=\"31\" y=\"8\" width=\"2.6\" height=\"22\" rx=\"1.3\" transform=\"rotate(240 32 32)\"/><rect x=\"31\" y=\"8\" width=\"2.6\" height=\"22\" rx=\"1.3\" transform=\"rotate(270 32 32)\"/><rect x=\"31\" y=\"8\" width=\"2.6\" height=\"22\" rx=\"1.3\" transform=\"rotate(300 32 32)\"/><rect x=\"31\" y=\"8\" width=\"2.6\" height=\"22\" rx=\"1.3\" transform=\"rotate(330 32 32)\"/></svg></i>"]};
const SKILLS = [
  { k: 'Editing', h: 'Editing for retention', tools: ['pr', 'resolve', 'ae', 'capcut'], chips: ['9:16 and 16:9 reframing', 'Multicam', 'Colour grading', 'Word-by-word captions', 'Dialogue mixing'],
    rows: [['Pacing', 'I trim breaths and filler without changing the meaning of what was said.'], ['Reframing', 'From 16:9 to 9:16, following whoever speaks and whoever reacts.'], ['Visual identity', 'Titles, kickers and captions in each outlet’s typeface and colour.'], ['Colour', 'I grade professionally shot B-⁠roll in DaVinci Resolve, so every shot belongs to the same story.'], ['Split-screen', 'Reaction and answer in the same frame when the reaction adds something.']] },
  { k: 'Design', h: 'Design that earns the next swipe', tools: ['ps', 'figma', 'canva'], chips: ['Carousels', 'Title design', 'Motion graphics', 'Brand systems'],
    rows: [['Direction', 'Who it is for decides the type, the colour and the grid.'], ['Carousels', 'One idea per slide, and a reason to swipe to the next.'], ['Graphics', 'Maps, charts and diagrams drawn for the story they explain.'], ['Motion', 'Every move has something to say. If it doesn’t, it stays still.']] },
  { k: 'Writing', h: 'Writing that stops the scroll', chips: ['On-screen titles', 'Hook variants', 'Captions', 'Documentary scripts'],
    rows: [['Hooks', '3 to 5 words, with a subject, a verb and tension.'], ['Titles', 'Proper name + conflict verb + open loop.'], ['Captions', 'A question people want to answer.'], ['Scripts', 'The story arc before the wording.']] },
  { k: 'AI', h: 'AI, with direction', tools: ['higgs', 'grok', 'claude'], chips: ['Image-to-video', 'Style bible', 'Character consistency'],
    rows: [['Consistency', 'A style bible and a character sheet, so every shot belongs to the same film.'], ['Camera', 'One move per shot, chosen for the story.'], ['Selection', 'Many versions, very few make it. Choosing is editing too.'], ['Pace', 'Research and first tests go faster, so the edit gets more time.']] },
  { k: 'Research', h: 'The real thing, from the real moment', chips: ['Real footage', 'Period archive', 'Date checks'],
    rows: [['Finding it', 'I look for real footage, photos and documents from the moment the story is about.'], ['Checking it', 'Before it goes in, I make sure it truly belongs to that moment.'], ['Placing it', 'Each piece appears when the story gets there, so people feel they’re in it.']] },
  { k: 'Strategy', h: 'A plan for each audience', chips: ['Clip selection', 'Packaging', 'Platform formats', 'Carousels'],
    rows: [['Selection', 'Seven criteria before editing a single second.'], ['Niches', 'News, books, entertainment and psychology: each with its own tone.'], ['Formats', 'Shorts, Reels, TikTok, YouTube long-form and carousels.'], ['Learning', 'A living playbook per niche, rewritten every quarter.']] }
];
$('#skst').innerHTML = SKILLS.map((s, i) => `<button class="fold" aria-expanded="false" aria-controls="fpan"><span class="fdr" aria-hidden="true"><canvas></canvas></span><span class="ft">${esc(s.k)}</span><span class="fc">${s.rows.length + (s.tools ? s.tools.length : 0)} items</span></button>`).join('') + '<div id="fpan" role="region" aria-label="Inside the folder" inert><div class="fin"></div></div>';
const BEFORE = { sport: 'You don’t need to skate to feel this one.', news: 'Watch the first three seconds. That’s where people leave.', books: 'Now slow down. This one needs silence.', ent: 'You already have an opinion about this one. Good.' };
const ACC = { sport: '#5fd0c5', news: '#ff5a4d', books: '#e6dcc4', ent: '#ff8fbd' };
$('#cases').innerHTML = CASES.map(c => `
<section class="case" id="${c.id}" data-s="point" style="--acc:${ACC[c.id]}">
  <p class="spk">${BEFORE[c.id]}</p>
  <div class="name"><p class="show">${esc(c.show)}</p><h2>${esc(c.guest)}</h2><p class="role">Selection, edit and ${c.id === 'sport' ? 'captions' : 'titles'}.</p><p class="lede">${esc(c.lede)}</p></div>
  <div class="pair">${c.clips.map(k => `<figure class="clip"><div class="vs r916" data-f data-auto data-src="media/${k.src}.mp4" data-poster="posters/first/${k.src}.jpg?2" data-label="${esc(k.title)}"></div><figcaption>${esc(k.why)}</figcaption></figure>`).join('')}</div>
  ${c.cut === undefined ? '' : '<div class="cut"><div class="cut-hd"><h3>The edit in Premiere Pro</h3></div><div data-pp></div></div>'}
</section>`).join('');
$('#loop').innerHTML = window.LOOP.map(l => `<div><b>${esc(l.k)}</b><p>${esc(l.t)}</p></div>`).join('');

/* ---------- video slots ---------- */
const vids = new Set();
const pauseOthers = v => vids.forEach(o => { if (o !== v && !o.paused && !(v.muted && o.muted)) o.pause(); });
const start = v => { if (v.held) v.due = 1; else v.play().catch(() => {}); };
const shown = (v, f) => v.addEventListener('playing', () => v.requestVideoFrameCallback ? v.requestVideoFrameCallback(() => requestAnimationFrame(f)) : v.addEventListener('timeupdate', f, { once: true }), { once: true });
const slot = el => {
  const src = el.dataset.src, poster = el.dataset.poster || '';
  el.classList.remove('empty', 'playing');
  el.innerHTML = `<video playsinline preload="metadata" src="${esc(src)}"${poster ? ` poster="${esc(poster)}"` : ''}></video>${poster ? `<img class="cov" alt="" decoding="sync" src="${esc(poster)}">` : ''}<div class="ctl"><button class="big" aria-label="Play">${ICON.play}</button><div class="row"><button class="pp-b" aria-label="Play">${ICON.play}</button><button class="rp" aria-label="Replay">${ICON.replay}</button><div class="prog"><i></i></div><button class="snd" aria-label="Sound">${ICON.on}</button></div></div>`;
  const v = $('video', el), big = $('.big', el), bar = $('.prog i', el), snd = $('.snd', el), ppb = $('.pp-b', el);
  vids.add(v); const cov = $('.cov', el); if (cov) { shown(v, () => cov.remove()); v.addEventListener('seeked', () => { if (v.currentTime > .2) cov.remove(); }); }
  v.addEventListener('error', () => {
    el.classList.add('empty');
    el.innerHTML = `<div class="ph-in">${ICON.film}<b>Reserved slot</b><span class="mute" style="font-size:14px;display:block;margin-bottom:8px">${esc(el.dataset.label || 'Video')}</span><code>${esc(src)}</code></div>`;
  });
  const toggle = () => { if (el.classList.contains('auto')) { hear(); return; } if (v.paused) { pauseOthers(v); v.play().catch(() => {}); } else v.pause(); };
  /* muted preview that starts by itself; the first tap gives it sound */
  const hear = () => { el.classList.remove('auto'); $('.tap', el)?.remove(); v.muted = false; if (v.paused) { pauseOthers(v); v.play().catch(() => {}); } };
  el.autoStart = () => { if (el.dataset.seen || reduce) return; el.dataset.seen = 1; el.classList.add('auto'); v.muted = true; el.insertAdjacentHTML('beforeend', '<button class="tap">Tap for sound</button>'); $('.tap', el).addEventListener('click', e => { e.stopPropagation(); hear(); }); start(v); };
  v.addEventListener('volumechange', () => { snd.innerHTML = v.muted ? ICON.off : ICON.on; });
  big.addEventListener('click', e => { e.stopPropagation(); toggle(); });
  v.addEventListener('click', toggle);
  ppb.addEventListener('click', e => { e.stopPropagation(); if (v.paused) toggle(); else { el.classList.remove('auto'); $('.tap', el)?.remove(); v.pause(); } });
  v.addEventListener('play', () => { el.classList.add('playing'); big.innerHTML = ppb.innerHTML = ICON.pause; ppb.setAttribute('aria-label', 'Pause'); pauseOthers(v); });
  v.addEventListener('pause', () => { el.classList.remove('playing'); big.innerHTML = ppb.innerHTML = ICON.play; ppb.setAttribute('aria-label', 'Play'); });
  v.addEventListener('timeupdate', () => { bar.style.width = (v.currentTime / v.duration * 100 || 0) + '%'; });
  $('.rp', el).addEventListener('click', e => { e.stopPropagation(); v.currentTime = 0; pauseOthers(v); v.play().catch(() => {}); });
  snd.addEventListener('click', e => { e.stopPropagation(); if (el.classList.contains('auto')) hear(); else v.muted = !v.muted; });
  $('.prog', el).addEventListener('click', e => { e.stopPropagation(); const r = e.currentTarget.getBoundingClientRect(); if (v.duration) v.currentTime = (e.clientX - r.left) / r.width * v.duration; });
  return v;
};
$$('.vs[data-src]').forEach(slot);

/* ---------- psychology: the beats follow the clip ---------- */
{
  const box = $('#psyBeats'), v = $('#psicologia .vs video'), B = window.PSY_BEATS;
  box.innerHTML = B.map(b => `<button><code class="tc">${mmss(b.a)}</code><b>${esc(b.l)}</b><span>${esc(b.n)}</span></button>`).join('');
  const bs = $$('button', box);
  bs.forEach((b, i) => b.addEventListener('click', () => { v.currentTime = B[i].a + .02; pauseOthers(v); v.play().catch(() => {}); }));
  v.addEventListener('timeupdate', () => { const t = v.currentTime; bs.forEach((b, i) => { b.style.setProperty('--k', Math.max(0, Math.min((t - B[i].a) / (B[i].b - B[i].a), 1))); b.classList.toggle('on', t > 0 && t >= B[i].a && t < B[i].b); }); });
}

/* ---------- long-form theatre: one player, three films ---------- */
const theatre = $('#theatre');
$('#thpick').innerHTML = FILMS.map(f => `<button id="${f.id}" style="--fa:${f.acc}"><img src="${f.th}" alt=""><b>${esc(f.t)}</b><code>${f.len}</code></button>`).join('');
let filmCur = '';
const showFilm = id => {
  const f = FILMS.find(x => x.id === id); if (!f || id === filmCur) return; filmCur = id;
  const old = $('#thv video'); if (old) { old.pause(); vids.delete(old); old.removeAttribute('src'); old.load(); }
  $$('#thpick button').forEach(b => { b.classList.toggle('on', b.id === id); b.setAttribute('aria-pressed', b.id === id); });
  $('#thv').innerHTML = `<div class="vs r169" data-src="${f.src}" data-poster="${f.img}" data-label="${esc(f.t)}"></div>`;
  const v = slot($('#thv .vs')), end = f.len.split(':').reduce((a, b) => a * 60 + +b, 0), now = $('#thnow');
  $('#thinfo').innerHTML = `<div class="th-info"><b class="th-big">${esc(f.big)}</b><span class="th-cap">${esc(f.cap)}</span><p>${esc(f.line)}</p>${f.yt ? `<a href="${f.yt}" target="_blank" rel="noopener">Watch it on YouTube</a>` : ''}</div>`;
  const next = i => i + 1 < f.ch.length ? f.ch[i + 1][0] : end;
  $('#thbar').innerHTML = f.ch.map((c, i) => `<button style="--w:${next(i) - c[0]}" aria-label="${mmss(c[0])} ${esc(c[1])}"></button>`).join('');
  const bs = $$('#thbar button'), say = i => { now.innerHTML = `<code>${mmss(f.ch[i][0])}</code><span lang="es">${esc(f.ch[i][1])}</span>`; };
  let at = 0; say(0);
  bs.forEach((b, i) => {
    b.addEventListener('pointerenter', () => say(i)); b.addEventListener('focus', () => say(i)); b.addEventListener('pointerleave', () => say(at));
    b.addEventListener('click', () => { v.currentTime = f.ch[i][0]; pauseOthers(v); v.play().catch(() => {}); });
  });
  v.addEventListener('timeupdate', () => { const t = v.currentTime; let k = 0; f.ch.forEach((c, i) => { if (t >= c[0]) k = i; bs[i].style.setProperty('--k', Math.max(0, Math.min((t - c[0]) / (next(i) - c[0]), 1))); }); if (k !== at) { at = k; say(k); } });
};
$$('#thpick button').forEach(b => b.addEventListener('click', () => showFilm(b.id)));
showFilm(FILMS.some(f => '#' + f.id === location.hash) ? location.hash.slice(1) : 'polar');
/* ---------- premiere + after effects (editor.js) ---------- */
const { buildPP } = window.makeEditor({ $, $$, esc, tc, mmss, FPS, slot, pauseOthers, DATA });

const showClip = (sec, c, i) => {
  const k = c.clips[i], host = $('[data-pp]', sec);
  $$('.sw button', sec).forEach((b, j) => { b.classList.toggle('on', i === j); b.setAttribute('aria-pressed', i === j); });
  const old = $('video', host); if (old) { old.pause(); vids.delete(old); }
  buildPP(host, k, c.acc);
  if (host.dataset.vis) $('.vs', host).autoStart();
};

/* the timeline starts cutting by itself, muted, when it is on screen */
const ppIO = new IntersectionObserver(es => es.forEach(e => {
  const box = $('.vs', e.target), v = $('video', e.target); if (!box || !v) return;
  if (e.isIntersecting) { e.target.dataset.vis = 1; if (![...vids].some(o => !o.paused && !o.muted)) { if (box.classList.contains('auto')) v.play().catch(() => {}); else box.autoStart(); } }
  else { delete e.target.dataset.vis; if (box.classList.contains('auto')) v.pause(); }
}), { threshold: .55 });

/* ---------- carousel reels ---------- */
const fitFrame = f => { try { const d = f.contentDocument; if (!d) return; const h = () => { const v = d.documentElement.scrollHeight; if (v > 50) { f.style.height = v + 'px'; f.style.aspectRatio = 'auto'; } }; h(); new ResizeObserver(h).observe(d.documentElement); } catch {} };
const loadFrames = () => $$('.rframe iframe').forEach(f => { const want = getComputedStyle(f).display !== 'none'; if (want && !f.src) { f.addEventListener('load', () => fitFrame(f)); f.src = f.dataset.src; } });
loadFrames(); addEventListener('resize', loadFrames);
$$('[data-reel]').forEach(b => b.addEventListener('click', () => { const f = [...b.closest('.reel').querySelectorAll('iframe')].find(x => getComputedStyle(x).display !== 'none'); if (f) f.src = f.dataset.src + '&r=' + Date.now(); }));
addEventListener('message', e => { if (e.data && e.data.type === 'morrow-reel-height') $$('.rframe iframe').forEach(f => { if (f.contentWindow === e.source && e.data.h > 50) { f.style.height = e.data.h + 'px'; f.style.aspectRatio = 'auto'; } }); });

CASES.filter(c => c.cut !== undefined).forEach(c => { const sec = $('#' + c.id); showClip(sec, c, c.cut); ppIO.observe($('[data-pp]', sec)); });
$$('[data-auto]').forEach(b => { const wrap = b; new IntersectionObserver(es => { const v = $('video', wrap); if (!v) return; wrap.seen$ = es[es.length - 1].isIntersecting; if (wrap.seen$) { if (![...vids].some(o => !o.paused && !o.muted)) { if (wrap.classList.contains('auto')) start(v); else wrap.autoStart(); } } else { v.due = 0; if (wrap.classList.contains('auto')) v.pause(); } }, { threshold: .6 }).observe(wrap); });
/* a clip starts to load before it is reached, so it is ready when its turn comes */
{ const io = new IntersectionObserver(es => es.forEach(e => { const v = e.isIntersecting && $('video', e.target); if (v && v.preload !== 'auto') { v.preload = 'auto'; } }), { rootMargin: '300% 0px' }); if (!matchMedia('(hover:none)').matches) $$('.pair .vs,.psy .vs').forEach(x => io.observe(x)); }
/* and a silent clip in full view never stays stopped, unless it was stopped on purpose */
setInterval(() => { if (document.hidden || [...vids].some(o => !o.paused && !o.muted)) return; $$('.vs[data-auto]').forEach(b => { const v = $('video', b); if (!b.seen$ || !v) return; if (!b.dataset.seen) return b.autoStart && b.autoStart(); if (!b.classList.contains('auto')) return; if (v.paused) { b.last$ = -1; if (!v.held) start(v); return; } /* running but not moving, with its picture already here: a small push */ if (v.currentTime === b.last$ && v.readyState > 2) { if (++b.still$ > 2) { b.still$ = 0; v.pause(); v.currentTime += .01; start(v); } } else b.still$ = 0; b.last$ = v.currentTime; }); }, 700);
const offIO = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) { const v = $('video', e.target); if (v && !v.paused) v.pause(); } })); [...$$('.pair .vs,.psy .vs'), $('#thv')].forEach(x => offIO.observe(x));

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ez = x => (x = clamp(x), x * x * (3 - 2 * x)), VH = () => innerHeight;
const wait = ms => new Promise(r => setTimeout(r, ms)), PI = Math.PI, coarse = matchMedia('(hover:none)').matches, LITE = coarse || innerWidth < 760;
const NAV = [['inicio', 'Start', ''], ['quien-soy', 'About me', ''], ['habilidades', 'Technical skills', 'Editing, design, writing, AI, strategy'], ['clips', 'Podcast clips', 'Call Her Daddy, The Economist, Huberman Lab, Service95, LADbible Stories', 'chd-2,econ-1,hawk-1,s95-1,psico-1'], ['ent', 'Call Her Daddy', ''], ['news', 'The Economist', ''], ['sport', 'Huberman Lab', ''], ['books', 'Service95', ''], ['psicologia', 'LADbible Stories', ''], ['cronicas', 'Long-form', 'La Polar, Banco Santander, Facebook', 'polar,santander,ia-video-final'], ['motion', 'Motion graphics', 'Deploy Data, Roam, Apollo 11 and more'], ['carruseles', 'Carousels', 'Brands and their audiences'], ['contact', 'Contact', '']];
const SECS = $$('main>section,#cases>section'), CASEID = ['ent', 'news', 'sport', 'books', 'psicologia'];
$('#rail').innerHTML = NAV.map(n => `<a href="#${n[0]}" aria-label="${n[1]}"><span>${n[1]}</span></a>`).join('');
$('#nav').innerHTML = NAV.filter(n => !CASEID.includes(n[0])).map(n => `<a href="#${n[0]}" data-peek="${n[3] || ''}"><b>${n[1]}</b><span>${n[2]}</span></a>`).join('');

/* ================= needles: every element enters as standing needles that shrink into dots and fuse into solid white ================= */
const cv = $('#field'), gl = reduce ? null : cv.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true });
let W = 0, H = 0, S = 18, cur = 'inicio', burst = 0, T = 0, sy = 0;
const eye = { x: 0, y: 0, tx: 0, ty: 0, last: -9e9 }, SM = () => innerWidth < 900;
/* a touch: a ring that travels through every needle on screen. Held down, it gathers them; let go, they spring away */
const TAP = `uniform vec4 P[3];uniform vec4 Q;
void tap(inout vec2 w,inout float A,inout vec3 c){for(int i=0;i<3;i++){vec4 u=P[i];if(u.w>.004){vec2 D=w-u.xy;float d=length(D)+.01,q=(d-u.z)/(46.+u.z*.1),g=exp(-q*q)*u.w;w+=D/d*g*Q.w;A+=g*1.5;c*=1.+g*.55;}}
if(Q.z>.004){vec2 D=w-Q.xy;float d=length(D)+.01,k=max(0.,1.-d/(Q.w*9.));k*=k*Q.z;float t=atan(D.y,D.x)-A;t=mod(t+1.5708,3.14159265)-1.5708;A+=t*min(1.,k*2.5);w-=D*k*.62;c*=1.+k*.5;}}`;
const PW = new Float32Array(12), QW = new Float32Array(4), PWm = new Float32Array(12), QWm = new Float32Array(4);
let prg, uR, uP, uQ, vb, quad; const MAX = 60000, buf = new Float32Array(MAX * 8); let nb = 0;
if (gl) {
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  prg = gl.createProgram();
  gl.attachShader(prg, sh(gl.VERTEX_SHADER, `#version 300 es
in vec2 q;in vec4 a;in vec3 c;in float e;uniform vec3 R;out vec2 p;out vec3 k;out float L;out float Z;
${TAP}
void main(){vec2 b=a.xy;float A=a.z;vec3 C=c;tap(b,A,C);Z=e>0.?e:R.z;L=max(a.w,Z);p=vec2(q.x*(L*.5+Z+1.),q.y*(Z+1.));float s=sin(A),o=cos(A);vec2 w=b+vec2(p.x*o-p.y*s,p.x*s+p.y*o);k=C;gl_Position=vec4(w.x/R.x*2.-1.,1.-w.y/R.y*2.,0.,1.);}`));
  gl.attachShader(prg, sh(gl.FRAGMENT_SHADER, `#version 300 es
precision highp float;in vec2 p;in vec3 k;in float L;in float Z;out vec4 o;
void main(){float r=Z*.62;float h=max(L*.5-r,0.);float d=length(vec2(max(abs(p.x)-h,0.),p.y))-r;float a=1.-smoothstep(-.6,.5,d);float t=clamp(p.x/max(L,1.)+.5,0.,1.);float m=mix(1.,mix(.5,1.1,t*t),clamp(L/Z-1.6,0.,1.));o=vec4(k*m*a,a*clamp(max(k.r,max(k.g,k.b))*1.6,0.,1.));}`));
  gl.linkProgram(prg); gl.useProgram(prg); uR = gl.getUniformLocation(prg, 'R'); uP = gl.getUniformLocation(prg, 'P'); uQ = gl.getUniformLocation(prg, 'Q');
  const qb = quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, qb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  let l = gl.getAttribLocation(prg, 'q'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
  vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, buf.byteLength, gl.DYNAMIC_DRAW);
  l = gl.getAttribLocation(prg, 'a'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 4, gl.FLOAT, false, 32, 0); gl.vertexAttribDivisor(l, 1);
  l = gl.getAttribLocation(prg, 'c'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 32, 16); gl.vertexAttribDivisor(l, 1);
  l = gl.getAttribLocation(prg, 'e'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 1, gl.FLOAT, false, 32, 28); gl.vertexAttribDivisor(l, 1);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
}
const put = (x, y, a, l, r, g, b, e = 0) => { if (nb >= MAX) return; const o = nb++ * 8; buf[o + 7] = e; buf[o] = x; buf[o + 1] = y + MG; buf[o + 2] = a; buf[o + 3] = l; buf[o + 4] = r; buf[o + 5] = g; buf[o + 6] = b; };
/* the field is wiped only when something is about to be painted, and left alone otherwise, so a film that is playing has the phone to itself */
let wiped = 0, wet = 0; const wipe = () => { if (wiped) return; wiped = 1; gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); };
const flush = rad => { if (!nb) return; wipe(); gl.uniform3f(uR, W, H + MG * 2, rad); gl.uniform4fv(uP, PWm); gl.uniform4fv(uQ, QWm); gl.bufferSubData(gl.ARRAY_BUFFER, 0, buf, 0, nb * 8); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, nb); nb = 0; };
/* the big crowds are worked out by the graphics chip: every needle is sent there once, and each frame only says where the page is */
const FS = `#version 300 es
precision highp float;in vec2 p;in vec3 k;in float L;in float Z;out vec4 o;
void main(){float r=Z*.62;float h=max(L*.5-r,0.);float d=length(vec2(max(abs(p.x)-h,0.),p.y))-r;float a=1.-smoothstep(-.6,.5,d);float t=clamp(p.x/max(L,1.)+.5,0.,1.);float m=mix(1.,mix(.5,1.1,t*t),clamp(L/Z-1.6,0.,1.));o=vec4(k*m*a,a*clamp(max(k.r,max(k.g,k.b))*1.6,0.,1.));}`;
const brush = (sizes, unis, body, even) => {
  if (!gl) return null; const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; }, P = gl.createProgram();
  gl.attachShader(P, sh(gl.VERTEX_SHADER, `#version 300 es
in vec2 q;${sizes.map((n, i) => `in ${n > 1 ? 'vec' + n : 'float'} a${i};`).join('')}uniform vec4 R;uniform vec4 E;${unis.map(u => `uniform vec4 ${u};`).join('')}out vec2 p;out vec3 k;out float L;out float Z;
${TAP}
const float PI=3.14159265;float ez(float x){x=clamp(x,0.,1.);return x*x*(3.-2.*x);}float cl(float x){return clamp(x,0.,1.);}
void main(){vec2 w=vec2(0.);float A=0.,N=0.,e=1.;vec3 c=vec3(0.);${body}
tap(w,A,c);
if(max(c.r,max(c.g,c.b))<.012||w.y<-90.-R.z||w.y>R.y+R.z+90.){gl_Position=vec4(2.,2.,2.,1.);p=vec2(0.);k=c;L=1.;Z=1.;return;}
Z=e;L=max(N,Z);p=vec2(q.x*(L*.5+Z+1.),q.y*(Z+1.));float s=sin(A),o=cos(A);w+=vec2(p.x*o-p.y*s,p.x*s+p.y*o);k=c;gl_Position=vec4(w.x/R.x*2.-1.,1.-(w.y+R.z)/(R.y+R.z*2.)*2.,0.,1.);}`));
  gl.attachShader(P, sh(gl.FRAGMENT_SHADER, even ? FS.replace('k*m*a', 'min(k,1.)*a') : FS)); gl.bindAttribLocation(P, 0, 'q'); sizes.forEach((_, i) => gl.bindAttribLocation(P, i + 1, 'a' + i)); gl.linkProgram(P); /* a brush that could not be prepared stays quiet */ const ok = gl.getProgramParameter(P, gl.LINK_STATUS), U = {}; ['R', 'E', 'P', 'Q', ...unis].forEach(u => { U[u] = gl.getUniformLocation(P, u); }); const w = sizes.reduce((a, b) => a + b);
  return {
    load(data) { const v = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); let o = 0; sizes.forEach((n, i) => { gl.enableVertexAttribArray(i + 1); gl.vertexAttribPointer(i + 1, n, gl.FLOAT, false, w * 4, o * 4); gl.vertexAttribDivisor(i + 1, 1); o += n; }); gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, vb); return { v, b, n: data.length / w }; },
    set(c, data) { gl.bindBuffer(gl.ARRAY_BUFFER, c.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data); gl.bindBuffer(gl.ARRAY_BUFFER, vb); },
    free(c) { if (c) { gl.deleteVertexArray(c.v); gl.deleteBuffer(c.b); } },
    draw(c, vals) { if (!ok || !c || !c.n) return; wipe(); gl.useProgram(P); gl.uniform4f(U.R, W, H, MG, S); gl.uniform4f(U.E, eye.x, eye.y, T, sy); gl.uniform4fv(U.P, PW); gl.uniform4fv(U.Q, QW); for (const u in vals) gl.uniform4f(U[u], ...vals[u]); gl.bindVertexArray(c.v); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, c.n); gl.bindVertexArray(null); gl.useProgram(prg); }
  };
};
const hash0 = i => { const v = Math.sin(i * 12.9898) * 43758.5453; return v - Math.floor(v); }, HT = Float64Array.from({ length: 8192 }, (_, i) => hash0(i)), hash = i => i >= 0 && i < 8192 && (i | 0) === i ? HT[i] : hash0(i);
/* where things are. On a phone every place is measured once, all together, and then only follows the scroll; asking the page again in every frame is what makes a finger drag feel heavy */
let ep = 0, epWas = -1, spot = new WeakMap(), MG = 0;
const live = b => b.bottom > -60 && b.top < H + 60;
const box = e => {
  if (!LITE) return e.getBoundingClientRect(); let o = spot.get(e);
  if (!o || o.ep !== ep) { const b = e.getBoundingClientRect(); o = { ep, t: b.top + scrollY, h: b.height, w: b.width, l: b.left, pin: e !== pin$ && pin$.contains(e) }; if (o.pin && LITE) o.off = b.top - hst$.getBoundingClientRect().top; spot.set(e, o); }
  if (o.pin && LITE) { const top = stTop() + o.off; return { top, bottom: top + o.h, left: o.l, right: o.l + o.w, width: o.w, height: o.h }; }
  if (o.pin && live(box(pin$))) return e.getBoundingClientRect(); const top = o.t - sy; return { top, bottom: top + o.h, left: o.l, right: o.l + o.w, width: o.w, height: o.h };
};
const measure = () => { if (!LITE || ep === epWas) return; epWas = ep; units.forEach(u => { box(u.e); if (scene(u.e) && u.e.__r) box(u.e.__r); }); wv.forEach(o => box(o.el)); SECS.forEach(box); [pin$, face$, mgs].forEach(box); };
/* the needles ride on the page itself, so between two frames they move with the finger. Only what the page holds still (the show, the hour) stays fixed to the screen */
let ride = null; const field = on => { const M = LITE && on ? 150 : 0; if (M !== MG || !cv.width) { MG = M; const d = Math.min(devicePixelRatio || 1, 2); cv.style.height = M ? H + M * 2 + 'px' : ''; cv.width = W * d; cv.height = (H + M * 2) * d; gl && gl.viewport(0, 0, cv.width, cv.height); } };
const carry = () => { if (!LITE || show.on) { if (ride !== null) { ride = null; cv.style.position = cv.style.transform = ''; field(0); } return; } field(1); const p = box(pin$), stuck = p.top <= 0 && p.bottom >= hstH(), k = stuck ? -MG : sy - MG; if (ride === null || ride.stuck !== stuck) cv.style.position = stuck ? 'fixed' : 'absolute'; if (!ride || ride.k !== k) cv.style.transform = `translate3d(0,${k}px,0)`; ride = { stuck, k }; };

/* how far an element has come. It all happens at the entrance: 0 as its top edge crosses the bottom of the screen, 1 a short scroll later. From there on it is solid. */
/* and it takes its time: a fast flick of the thumb can throw a screen past in a moment, so every entrance runs by its own clock, never faster than this, and once it has begun it gets to the end */
let fdt = .016, fno = 0; const runs = new Map(), chase = (v, to, rate) => { v += (to - v) * (1 - Math.exp(-fdt * rate)); return Math.abs(to - v) < .0006 ? to : v; };
const glide = (id, to, top) => {
  if (reduce || !gl) return 1; let o = runs.get(id); if (!o) runs.set(id, o = { k: 0, f: -1 }); if (o.f === fno) return o.k; o.f = fno; if (top > H * 1.02) return o.k = 0; if (o.k >= 1) return 1;
  return o.k = Math.min(1, Math.max(o.k + (o.k > .3 ? fdt / 1.8 : 0), Math.min(to, o.k + fdt / .95)));
};
let room = 0; const born = performance.now();
const come = (top, h) => { if (reduce || !gl) return 1; if (top + sy < H * .96) return clamp((performance.now() - born - 250) / 1700); return clamp((H - top) / Math.max(40, Math.min(H * .14 + Math.min(h, H * .26), H - top + room - 6))); };
/* what is seen together arrives together: everything in one scene shares one clock */
const SCENE = '.me,.cut,.psy,.name,.kit,.fold,.mg-h,.mg,.reel,#theatre,.th-info,#numero,.loop,.bye,.car', seen = new Map();
const scene = e => { if (e.__s === undefined) { const c = e.closest('.clip'); e.__s = c ? (e.tagName === 'FIGCAPTION' ? 'cap' : 'pair') : e.closest(SCENE) ? 'in' : ''; e.__r = c ? c.parentElement : e.closest('.fold') ? $('#skst') : e.closest(SCENE); } return e.__s; };
const arrive = (e, b) => {
  const s = scene(e); if (!s || (SM() && s === 'pair')) return glide(e, come(b.top, b.height), b.top); if (SM() && s === 'cap') return glide(e, come(b.top, b.height), b.top);
  const id = s === 'cap' ? e.__r.lastElementChild : e.__r; const was = seen.get(id); if (was !== undefined) return was; let k;
  if (s === 'cap') { const t = Math.min(...$$('figcaption', e.__r).map(x => box(x).top)); k = glide(id, come(t, H * .12), t); }
  else { const R = e.__r, q = box(R); if (R.__w !== W) { R.__w = W; R.__p = R.matches('.car,.loop,.bye,#numero') ? parseFloat(getComputedStyle(R).paddingTop) : 0; } const t = q.top + R.__p; k = glide(id, come(t, R.matches('.car') ? H * .3 : q.height - R.__p), t); }
  seen.set(id, k); return k;
};
/* the life of a needle: it stands for most of the way in, then quickly shrinks into a fine dot, and the dots melt together. They never get thicker. */
/* needles stand, shrink to dots, and the dots run into each other: fine threads reach the neighbours, a mesh closes, and the gaps left in it fill up. The dots never get bigger */
const life = k => ({ up: clamp(k / .16), dot: ez((k - .4) / .15), fuse: clamp((k - .54) / .4) });

/* ---------- letters ---------- */
const TXT = '#main :is(h1,h2,h3,h4,p,dt,dd,li,figcaption,.th-cap,.th-big,.th-info a,.cta a,.cta button,.reel-hd button,.th-pick b,.th-pick code,.beats b,.beats span,.beats code,.loop3 b,#clock,.sw button,.digits,.ft,.fc)';
const PLAIN = '.mg-c'; const BOX = '.cut [data-pp],.kit .pic,.th-low,.fdr';
const units = new Map();
const collect = () => {
  $$(TXT).forEach(e => { if (units.has(e) || e.closest('.vs,.pp,.sr,#fpan,#askP') || e.classList.contains('sr')) return; units.set(e, { e, k: -1, p: null, q: +e.dataset.q || 0 }); });
  $$(BOX).forEach(e => { if (!units.has(e)) units.set(e, { e, k: -1, p: null, box: 1 }); });
  $$(PLAIN).forEach(e => { if (!units.has(e)) units.set(e, { e, k: -1, p: null, plain: 1 }); });
  units.forEach((u, e) => { if (!e.isConnected) { if (u.gpu) LB.free(u.gpu); if (u.net) TB.free(u.net); units.delete(e); } });
};
const lum = s => (s.match(/[\d.]+/g) || [238, 241, 242]).slice(0, 3).map(v => v / 255);
/* draw the element's own glyphs, then set points along every stroke: x, y, half the stroke's width, and whether a needle stands there (one in three; it breaks into three dots) */
/* where the browser really puts a baseline, and where a letter really begins: asked to the page and to the ink, not to the font's own numbers, which every browser rounds its own way */
const BASE$ = new Map(), basis = f => { const k = f.fontWeight + f.fontSize + f.fontFamily; if (!BASE$.has(k)) { const s = document.createElement('span'), i = document.createElement('i'); s.style.cssText = `position:absolute;left:0;top:0;visibility:hidden;white-space:nowrap;line-height:normal;font:${f.fontWeight} ${f.fontSize}/normal ${f.fontFamily}`; i.style.cssText = 'display:inline-block;width:0;height:0'; s.append('H', i); document.body.append(s); const R = document.createRange(); R.setStart(s.firstChild, 0); R.setEnd(s.firstChild, 1); BASE$.set(k, i.getBoundingClientRect().bottom - R.getBoundingClientRect().top); s.remove(); } return BASE$.get(k); };
const glyphs = (w, h, draw, step, cap) => {
  const c = document.createElement('canvas'), q = step > 3 ? clamp(Math.sqrt(6e5 / (w * h)), 1.5, 3) : Math.max(1, Math.min(2, 5 / step)); c.width = Math.ceil(w * q) + 4; c.height = Math.ceil(h * q) + 4; const g = c.getContext('2d', { willReadFrequently: true }); g.setTransform(q, 0, 0, q, 2, 2); g.fillStyle = '#fff'; g.textBaseline = 'alphabetic'; draw(g);
  const cw = c.width, ch = c.height, d = g.getImageData(0, 0, cw, ch).data, A = (x, y) => x < 0 || y < 0 || x >= cw || y >= ch ? 0 : d[(y * cw + x) * 4 + 3], out = [], st = step * q;
  let row = 0; for (let y = st / 2; y < ch; y += st, row++) { let col = 0; for (let x = st / 2; x < cw; x += st, col++) {
    const X = Math.round(x), Y = Math.round(y); let m = 0, mx = 0, my = 0; const hs = Math.max(1, Math.round(st / 2));
    for (let j = -hs; j <= hs; j++) for (let i = -hs; i <= hs; i++) { const v = A(X + i, Y + j); if (v > 90) { m += v; mx += i * v; my += j * v; } } if (m < 255 * hs) continue;
    const px = X + mx / m, py = Y + my / m; let t = 1; for (; t < st * .85; t += .5) { let ok = 1; for (let n = 0; n < 8 && ok; n++) if (A(Math.round(px + Math.cos(n * PI / 4) * t), Math.round(py + Math.sin(n * PI / 4) * t)) < 90) ok = 0; if (!ok) break; }
    out.push((px + .5 - 2) / q, (py + .5 - 2) / q, t / q, (row + col * 2) % 3 === 1 ? 1 : 0);
  } }
  if (out.length / 4 > cap) { const k = out.length / 4 / cap, o = []; for (let i = 0; i < cap; i++) { const j = Math.floor(i * k) * 4; o.push(out[j], out[j + 1], out[j + 2] * Math.sqrt(k), out[j + 3]); } return o; } return out;
};
const rg = document.createRange();
const textPts = e => {
  const b = e.getBoundingClientRect(), cs = getComputedStyle(e), fs = parseFloat(cs.fontSize), step = clamp(fs * .048, LITE ? 2.3 : 1.9, 8), L = [], tw = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let n;
  while ((n = tw.nextNode())) { const s = n.data, f = getComputedStyle(n.parentElement); for (let i = 0; i < s.length; i++) { if (/\s/.test(s[i])) continue; rg.setStart(n, i); rg.setEnd(n, i + 1); const r = rg.getBoundingClientRect(); if (r.width) L.push([s[i], r.left - b.left, r.top - b.top, `${f.fontWeight} ${f.fontSize} ${f.fontFamily}`, /tabular|tnum/.test(f.fontVariantNumeric + f.fontFeatureSettings) ? r.width : 0, f.letterSpacing, basis(f)]); } }
  let font = '', asc = 0; const pad = fs * .3;
  const p = glyphs(b.width + pad * 2, b.height + pad * 2, g => L.forEach(([c, x, y, f, cell, ls, base]) => { if (f !== font) { font = f; g.font = f; if ('letterSpacing' in g) g.letterSpacing = ls === 'normal' ? '0px' : ls; else if (cell) cell -= parseFloat(ls) || 0; asc = base; } g.fillText(c, x + pad + (cell ? (cell - g.measureText(c).width) / 2 : 0) /* figures of equal width sit in the middle of theirs */, y + pad + asc); }), step, LITE ? 3000 : 5200);
  for (let i = 0; i < p.length; i += 4) { p[i] -= pad; p[i + 1] -= pad; } return { p: p, step, fs, w: b.width, h: b.height, col: lum(cs.color), from: null };
};
const boxPts = e => { const b = e.getBoundingClientRect(), s = b.width < 90 ? 7 : 13, p = [], nx = Math.round(b.width / s), ny = Math.max(1, Math.round(b.height / s)), tab = e.classList.contains('fdr'); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = (i + .5) / nx, y = (j + .5) / ny; if (tab && (y < .06 || (y < .16 && x > .42))) continue; p.push(x * b.width, y * b.height, s * .5, 1); } return { p, step: s, nx, ny, box: 1, w: b.width, h: b.height, col: [.42, .47, .5] }; };
const shape = u => {
  const e = u.e, o = u.box ? boxPts(e) : textPts(e); o.txt = u.box ? '' : e.textContent;
  if (e.dataset.from) { /* one number turns into the next */ const f = getComputedStyle(e), fs = parseFloat(f.fontSize); o.from = glyphs(o.w, o.h, g => { g.font = `${f.fontWeight} ${fs}px ${f.fontFamily}`; g.textAlign = 'center'; const m = g.measureText('H'); g.fillText(e.dataset.from, o.w / 2, (o.h + m.actualBoundingBoxAscent) / 2); }, o.step, 5200); }
  if (LB && !o.from) { const n = o.p.length / 4, d = new Float32Array(o.p.length); for (let i = 0; i < n; i++) { const j = i * 4; d[j] = o.p[j]; d[j + 1] = o.p[j + 1]; d[j + 2] = o.p[j + 3]; d[j + 3] = hash(i + 1); } if (u.gpu) LB.free(u.gpu); u.gpu = n ? LB.load(d) : null; if (u.net) TB.free(u.net); u.net = null; if (!o.box && n && o.step < o.fs * .062) { const t = thread(o.p, o.step); if (t.length) u.net = TB.load(t); } o.p = null; }
  return o;
};
const TB = brush([4, 1], ['O', 'K', 'C'], `float g=ez(K.x*2.-a1*.7);if(g>0.){vec2 A0=a0.xy+O.xy,v=a0.zw-a0.xy;float l=length(v);w=A0+v*g*.5;A=atan(v.y,v.x);N=l*g+O.z*1.2;e=O.z*.78/.62;c=C.rgb*K.z;}`, true);
const thread = (p, step) => { /* every dot and its neighbours to the right and below */
  const n = p.length / 4, G = new Map(), out = [], q = step, key = (x, y) => Math.floor(x / q) + 512 + (Math.floor(y / q) + 512) * 8192; for (let i = 0; i < n; i++) { const k = key(p[i * 4], p[i * 4 + 1]), c = G.get(k); c ? c.push(i) : G.set(k, [i]); }
  for (let i = 0; i < n; i++) { const x = p[i * 4], y = p[i * 4 + 1]; for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) { const c = G.get(key(x + u * q, y + v * q)); if (c) for (const j of c) { if (j <= i) continue; const d = Math.hypot(p[j * 4] - x, p[j * 4 + 1] - y); if (d > .3 && d < step * 1.32) out.push(x, y, p[j * 4], p[j * 4 + 1], hash(i * 3 + j)); } } }
  return new Float32Array(out);
};
const LB = brush([4], ['O', 'K', 'C'], `float z=a0.w,g=ez(K.x*1.5-z*.5),a=a0.z>.5?g:K.y;if(a>=.02){w=a0.xy+O.xy;float d=distance(w,E.xy),n=d<170.?(1.-d/170.)*.8*sign(w.x-E.x):0.;A=-PI/2.+(sin(E.z*.8+w.x*.008)*.09+n)*(1.-K.y);N=a0.z>.5?O.w*g*(1.-K.y):0.;e=O.z/.62;c=C.rgb*(a*(.7+.3*K.y)*K.z);}`);
let budget = 0;
const letters = () => {
  const calm = performance.now() - moved$ > 140; const clk = performance.now(); budget = LITE ? 3 : 9; const hq = held();
  units.forEach(u => { if (!LITE && budget > 0 && performance.now() - clk > 6) budget = 0;
    if (!u.e.isConnected) return; const b = box(u.e); if (!b.width || b.bottom < -80) return; if (b.top > H * 1.5) { /* what comes next gets ready while the page rests */ if (calm && (LITE || !show.on) && !u.p && !u.plain && budget > 0 && b.top < H * (LITE ? 14 : 40) && performance.now() - clk < 3) { budget--; u.p = shape(u); } return; }
    const k = u.q ? Math.min(arrive(u.e, b), clamp((hq - u.q) / .09 + (u.q < .1 ? 1 : 0))) : arrive(u.e, b), F = u.p && u.p.from, melt = life(k).fuse, solid = F ? ez((k - .86) / .14) : u.box ? ez((melt - .04) / .7) : u.net ? ez((melt - .5) / .45) : ez((melt - .08) / .8);
    if (Math.abs(k - u.k) > .0004 || (k === 1 && u.k !== 1)) { u.k = k; const op = k >= 1 ? '' : String(Math.round(solid * 50) / 50); if (op !== u.op) { u.op = op; u.e.style.opacity = op; if (LITE) u.e.style.willChange = op === '' || op === '0' ? '' : 'opacity'; } }
    if (u.plain) return; if (k >= 1 || k <= 0) { if (k < 1 && !u.p && budget > 0) { budget--; u.p = shape(u); } return; }
    if (u.p && !u.box && u.p.txt !== u.e.textContent) { u.p = null; if (u.gpu) LB.free(u.gpu); if (u.net) TB.free(u.net); u.gpu = u.net = null; } /* the needles always spell what the text says now */
    if (!u.p || Math.abs(u.p.w - b.width) > 2 || Math.abs(u.p.h - b.height) > 2) { if (budget <= 0 && !u.p) return; budget--; u.p = shape(u); }
    if (!u.p.from) { const o = u.p, { up, dot } = life(k), O = [b.left, b.top, clamp(o.step * .3, .55, 1.9), o.box ? o.step * .78 : o.step * 2.7], C = [...o.col, 1], out = o.box ? 1 - ez(melt / .5) : 1 - ez((k - .9) / .1); if (u.gpu && out > 0) LB.draw(u.gpu, { O, K: [up, dot, out, 0], C }); if (u.net && melt > 0) TB.draw(u.net, { O, K: [melt, 0, out, 0], C }); return; }
    const o = u.p, p = o.p, G = o.from, n = p.length / 4, { up, dot, fuse } = life(k), move = G ? ez((k - .36) / .4) : 1, fade = 1 - ez((k - .86) / .14), [cr, cg, cb] = o.col, thin = clamp(o.step * .3, .55, 1.9), tall = o.box ? o.step * .78 : o.step * 2.7;
    for (let i = 0; i < n; i++) {
      const j = i * 4, z = hash(i + 1); let x = p[j], y = p[j + 1], main = p[j + 3];
      if (G) { const f = Math.floor(i * (G.length / 4) / n) * 4; main = G[f + 3]; x = G[f] + (x - G[f]) * move; y = G[f + 1] + (y - G[f + 1]) * move - Math.sin(move * PI) * (z - .5) * 70; }
      const g = ez(up * 1.5 - z * .5), a = main ? g : dot; if (a < .02) continue; x += b.left; y += b.top; if (y < -20 - MG || y > H + 20 + MG) continue;
      const d = Math.hypot(x - eye.x, y - eye.y), lean = d < 170 ? (1 - d / 170) * .8 * Math.sign(x - eye.x) : 0, A = -PI / 2 + (Math.sin(T * .8 + x * .008) * .09 + lean) * (1 - dot);
      const rad = thin, v = a * (.7 + .3 * dot) * fade;
      put(x, y, A, main ? tall * g * (1 - dot) : 0, cr * v, cg * v, cb * v, rad / .62);
    }
  });
  flush(2);
};

/* ---------- the opening: her name, and the same needles becoming her face ---------- */
let hx = [], GW = 0, NAME = []; const face$ = $('#face'), wave$ = $('#wave');
const build = () => {
  W = document.documentElement.clientWidth; MG = 0; ride = null; ep++; cv.style.height = cv.style.position = cv.style.transform = ''; H = Math.max(innerHeight, cv.offsetHeight || 0); S = W < 760 ? 8 : W < 1500 ? 15 : 18; const dpr = Math.min(devicePixelRatio || 1, 2); cv.style.width = W + 'px'; cv.width = W * dpr; cv.height = H * dpr; units.forEach(u => { u.p = null; }); if (!gl) return; gl.viewport(0, 0, cv.width, cv.height);
  const L = parseFloat(getComputedStyle($('#inicio')).paddingLeft), w = W - 2 * L, c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }); c.width = W; c.height = H; let f = 300; g.font = `900 ${f}px Geologica,sans-serif`; let m = g.measureText('RUTH'); f *= w / (m.actualBoundingBoxRight + m.actualBoundingBoxLeft); g.font = `900 ${f}px Geologica,sans-serif`; m = g.measureText('RUTH'); const mid = H * .5, bh = Math.min(H * .56, m.actualBoundingBoxAscent * (W < 760 ? 1.9 : 1.25)), base = mid + bh / 2; g.setTransform(1, 0, 0, bh / m.actualBoundingBoxAscent, 0, 0); g.fillText('RUTH', L + m.actualBoundingBoxLeft, base * m.actualBoundingBoxAscent / bh); const d = g.getImageData(0, 0, W, H).data;
  const nx = Math.round(w / S), sx = w / nx; hx = []; NAME = []; for (let y = S / 2; y < H; y += S) for (let i = -Math.ceil(L / sx); i <= nx + Math.ceil(L / sx); i++) { const x = L + (i + .5) * sx, on = d[(Math.round(y) * W + clamp(Math.round(x), 0, W - 1)) * 4 + 3] > 110 ? 1 : 0; hx.push(x, y, on); if (on) NAME.push(x, y); }
  stock();
};
const OB = brush([4], ['G'], `float x=a0.x,y0=a0.y,z=a0.w;w=vec2(x,y0-E.w);float d=distance(w,E.xy),m=cl(1.-d/190.),t=atan(E.y-w.y,E.x-x);e=G.z;float B;
if(a0.z>.5){float l=cl((G.x-z*.35)/.4);A=-PI/2.+(m<.02?sin(E.z*.7+x*.006)*.14+G.y*.95:m*(mod(t+PI*3.5,PI*2.)-PI));N=(1.-l)*R.w*1.02;B=.98*(1.-l);}
else{float g=ez((R.y*.99-y0)/(R.y*.22))*(1.-ez((G.x*1.35-(1.-y0/R.y)*.5)/.5)),u=cl(1.-d/320.);A=t;N=(.3+u*.5)*g*R.w*1.02;B=(.17+u*.4)*g;}c=B*vec3(.93,.95,.96);`);
/* her face: every needle knows its place in the name and its place in the portrait */
const FB = brush([4, 4], ['B', 'G'], `float Q=a1.x,t=cl((G.x-Q*.34)/.6);if(t>0.){float g=t*t*(3.-2.*t),u=1.-g;vec2 X=B.xy+a0.xy*B.zw,n=vec2(a1.z+(Q-.5)*R.w*.6,a1.w-E.w);w=n+(X-n)*g;w.x+=sin(g*PI)*(Q-.5)*R.x*.16;
A=-PI/2.+(a0.w+PI/2.+(a1.y>.5?PI:0.))*g+sin(E.z*.9+a0.x*5.+a0.y*4.)*.07;N=R.w*.5*u+(.4+.78*a0.z)*G.y*1.12*g;float b=(.15+2.05*pow(a0.z,1.25))*cl(a0.z*25.-.25)*g+u*.34*cl(t*6.);e=G.z;
vec2 D=w-E.xy;float d=length(D),r=max(90.,B.w*.16);if(d<r){float m=(1.-d/r)*G.w,v=m*m*(3.-2.*m),a=mod(atan(-D.y,-D.x)-A+PI/2.,PI)-PI/2.;A+=a*v;w+=D*(v*G.y*2.4/(d+1.));b+=v*.16;}c=b*vec3(.95,.97,1.);}`);
/* on a phone she stands in the middle, measured from shoulder to shoulder */
const midx = () => { const X = []; for (let i = 0; i < fc.length; i += 6) if (fc[i + 2] > .06) X.push(fc[i]); X.sort((a, b) => a - b); return X.length ? (X[Math.floor(X.length * .004)] + X[Math.floor(X.length * .996)]) / 2 : 0; }; let MIDX = 0;
let OG = null, FG = null, EG = null, ED = null, og = 0, fg = 0;
const RB = brush([3], [], `w=vec2(a0.x,a0.y-mod(E.w,R.w));float g=0.;vec2 F=vec2(0.,1.);for(int i=0;i<3;i++){vec4 u=P[i];if(u.w>.004){vec2 D=w-u.xy;float d=length(D)+.01,q=(d-u.z)/(46.+u.z*.1),h=exp(-q*q)*min(1.,u.w);if(h>g){g=h;F=D/d;}}}
if(Q.z>.004){vec2 D=w-Q.xy;float d=length(D)+.01,h=cl(1.-d/(Q.w*8.))*Q.z;if(h>g){g=h;F=D/d;}}g*=.55+a0.z*.45;A=atan(F.y,F.x);N=R.w*(.25+.8*g);e=R.w*.1+.45;c=vec3(.93,.95,.96)*.34*g;`); let RG = null;
const stock = () => { if (!gl) return; { RB.free(RG); const o = []; for (let y = S / 2; y < H + S * 2; y += S) for (let x = S / 2; x < W; x += S) o.push(x, y, hash(o.length / 3)); RG = RB.load(new Float32Array(o)); } OB.free(OG); FB.free(FG); FB.free(EG); FG = EG = null; const n = hx.length / 3, d = new Float32Array(n * 4); for (let j = 0; j < n; j++) { d[j * 4] = hx[j * 3]; d[j * 4 + 1] = hx[j * 3 + 1]; d[j * 4 + 2] = hx[j * 3 + 2]; d[j * 4 + 3] = hash(j); } OG = OB.load(d);
  const nN = NAME.length / 2; if (!nN || !fc.length) return; MIDX = midx(); const f = new Float32Array(fc.length / 6 * 8); for (let i = 0, o = 0; i < fc.length; i += 6, o += 8) { const s = Math.floor(fc[i + 5] * nN) * 2; f.set([fc[i], fc[i + 1], fc[i + 2], fc[i + 3], fc[i + 4], fc[i + 5], NAME[s], NAME[s + 1]], o); } FG = FB.load(f);
  ED = new Float32Array(EYE.n.length * 8); EYE.n.forEach((e, i) => { const s = Math.floor(e.b * nN) * 2; ED.set([(e.x) / FACE.c - .5, (e.y) / FACE.r - .5, 0, 0, e.b, e.a, NAME[s], NAME[s + 1]], i * 8); }); EYE.was = ''; peer(0, 0, 0); EG = FB.load(ED); };
const opening = () => {
  /* whoever scrolls past the opening has skipped it: it ends there, and the menu and the guide come in */ if (show.on && sy > H * .9) showOff();
  if (sy > H * 1.1) return; if (show.on) return universe(); const go = clamp(sy / (H * .5));
  OB.draw(OG, { G: [og = chase(og, go, 14), tilt$.lean, S * .115 + .5, 0] });
};
/* needle j once everything has settled: part of her name, or of the quiet field around it that looks at you */
let rA = 0, rL = 0, rB = 0;
const rest = (j, go) => {
  const i = j * 3, x = hx[i], y0 = hx[i + 1], y = y0 - sy, z = hash(j), d = Math.hypot(x - eye.x, y - eye.y), k = clamp(1 - d / 190), ta = Math.atan2(eye.y - y, eye.x - x);
  if (hx[i + 2]) { const l = clamp((go - z * .35) / .4); rA = -PI / 2 + (k < .02 ? Math.sin(T * .7 + x * .006) * .14 + tilt$.lean * .95 : k * (((ta + PI / 2 + PI * 3) % (PI * 2)) - PI)); rL = (1 - l) * S * 1.02; rB = .98 * (1 - l); }
  else { const edge = ez((H * .99 - y0) / (H * .22)) * (1 - ez((go * 1.35 - (1 - y0 / H) * .5) / .5)), q = clamp(1 - d / 320); rA = ta; rL = (.3 + q * .5) * edge * S * 1.02; rB = (.17 + q * .4) * edge; }
};

/* ---------- the show before the name: what an editor does, told in one single shot.
   Every star is a recorded moment. The camera flies in and the stars turn out to be real frames of her films, and the tools that cut them;
   from right there every picture comes apart into needles, and those same needles fly into her name. ---------- */
const CLOSE = () => W >= 760 ? .235 : .3, DIVE = 1.7, JOIN = 4.9, NAMED = 5.7, END = 7.9;
const show = { on: 0, t: 0, cut: 0, n: 0, held: 0 };
let sN = null, sX, sY, sW, sH, fr = [], qp = null, qU = {}, qv, qi, qbuf, tex = {};
const FRM = []; for (let i = 0; i < 32; i++) FRM.push([(i % 16) * 256, Math.floor(i / 16) * 456, 256, 456]); for (let i = 0; i < 36; i++) FRM.push([(i % 8) * 456, 912 + Math.floor(i / 8) * 256, 456, 256]);
const APPN = FRM.length; /* the fourth tile of the sheet is not in use */ for (let i = 0; i < 10; i++) if (i !== 3) FRM.push(i < 8 ? [1824 + i * 256, 1936, 256, 256] : [3744, 912 + (i - 8) * 256, 256, 256]);
const glass = () => { /* a second brush, for whole pictures */
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }; qp = gl.createProgram();
  gl.attachShader(qp, sh(gl.VERTEX_SHADER, `#version 300 es
in vec2 q;in vec4 a;in vec4 u;in vec4 k;uniform vec2 R;out vec2 t;out vec2 p;out vec2 s;flat out vec2 z;flat out vec4 m;
void main(){vec2 w=a.xy+q*a.zw*.5;p=q*a.zw*.5;z=a.zw*.5;s=w;t=u.xy+(q*.5+.5)*u.zw;m=k;gl_Position=vec4(w.x/R.x*2.-1.,1.-w.y/R.y*2.,0.,1.);}`));
  gl.attachShader(qp, sh(gl.FRAGMENT_SHADER, `#version 300 es
precision highp float;in vec2 t;in vec2 p;in vec2 s;flat in vec2 z;flat in vec4 m;uniform sampler2D I;uniform vec2 R;uniform vec2 F;out vec4 o;
void main(){float ap=step(2.,m.w);float lm=m.w-ap*2.;float r=mix(min(z.x,z.y),mix(min(5.,min(z.x,z.y)*.2),min(z.x,z.y)*.44,ap)*(1.-m.z),m.y);vec2 e=abs(p)-z+r;float d=length(max(e,0.))+min(max(e.x,e.y),0.)-r;float a=1.-smoothstep(-.7,.4,d);
float c=texture(I,t).r;c=mix(1.,c*lm,m.y);a*=mix(1.-F.x*smoothstep(.7,.93,s.y/R.y)*.45,1.,m.z);a*=m.x;o=vec4(vec3(c)*a,a);}`));
  gl.linkProgram(qp); ['R', 'I', 'F'].forEach(k => { qU[k] = gl.getUniformLocation(qp, k); }); qv = gl.createVertexArray(); gl.bindVertexArray(qv);
  const c = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, c); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); let l = gl.getAttribLocation(qp, 'q'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
  qbuf = new Float32Array(700 * 12); qi = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, qi); gl.bufferData(gl.ARRAY_BUFFER, qbuf.byteLength, gl.DYNAMIC_DRAW);
  ['a', 'u', 'k'].forEach((n, i) => { l = gl.getAttribLocation(qp, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 4, gl.FLOAT, false, 48, i * 16); gl.vertexAttribDivisor(l, 1); }); gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, vb);
};
const paint = (t, src, mip) => { gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); if (mip) gl.generateMipmap(gl.TEXTURE_2D); };
const plateTex = (mip = 0) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([20, 20, 20, 255])); [['WRAP_S', 'CLAMP_TO_EDGE'], ['WRAP_T', 'CLAMP_TO_EDGE'], ['MAG_FILTER', 'LINEAR'], ['MIN_FILTER', mip ? 'LINEAR_MIPMAP_LINEAR' : 'LINEAR']].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${a}`], gl[b])); if (mip) gl.generateMipmap(gl.TEXTURE_2D); return t; };
const raise = () => {
  if (!qp) {
    glass(); tex = { a: plateTex(1) }; const im = new Image(); im.onload = () => { if (!tex.a) return; gl.bindTexture(gl.TEXTURE_2D, tex.a); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 4096, 2192, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); const c = document.createElement('canvas'); c.width = 1024; c.height = 548; const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, 1024, 548); show.px = g.getImageData(0, 0, 1024, 548).data; show.ready = 1; }; im.src = 'show/frames.jpg?v=4';
  }
  const n = show.n = hx.length / 3, wide = W >= 760; sX = new Float32Array(n); sY = new Float32Array(n);
  /* the stars: a galaxy with two arms, and a far sky around it */
  sW = new Float32Array(n * 4); for (let i = 0; i < n; i++) { const o = i * 4, a = hash(i + .11), b = hash(i + 7.3), c = hash(i + 31.7), d = hash(i + 63.1); if (a < .2) { const v = b * 2 - 1, th = c * PI * 2, q = Math.sqrt(1 - v * v), R = 3 + d * 3; sW[o] = Math.cos(th) * q * R; sW[o + 1] = v * R; sW[o + 2] = Math.sin(th) * q * R; } else { const rr = a < .42 ? .02 + Math.pow(b, 1.7) * .3 : .07 + Math.pow(b, .75) * 1.1, th = a < .42 ? c * PI * 2 : (c < .5 ? 0 : PI) + rr * 4.4 + (d - .5) * (1.5 - rr * .6) * (.35 + hash(i + 5)), g = hash(i + 90) + hash(i + 91) - 1; sW[o] = Math.cos(th) * rr; sW[o + 2] = Math.sin(th) * rr; sW[o + 1] = g * (a < .42 ? .5 * Math.sqrt(Math.max(0, rr * (.36 - rr))) : .05); } sW[o + 3] = hash(i + 47); }
  sN = null;
  /* the moments, and one tool for every seven of them */
  { const t0 = performance.now(); fr = hang(); show.ms = performance.now() - t0; }
};
const showOff = () => { show.on = 0; setTimeout(() => { if (sy < H * .3) pulse(W / 2, H / 2, .8); }, 260); document.body.classList.remove('show'); sN = null; show.px = null; if (qp) { Object.values(tex).forEach(t => gl.deleteTexture(t)); tex = {}; gl.deleteProgram(qp); qp = null; gl.useProgram(prg); } setTimeout(() => { if (cur === 'inicio' && sy < H * .5) say('hi', 'Hi, I’m Cue, your guide. Ruth designed me to show you around.', null, 1); }, 700); setTimeout(tiltTip, 7200); };
/* leaving early goes straight to the ending: whatever is on screen settles into her name */
const wrapShow = () => { if (show.on && !show.cut && show.t < JOIN) { show.cut = 1; show.fade = 0; show.at = show.t; show.t = NAMED; } };
const cam = (c, ex, ey) => {
  const far = W >= 760 ? 1.9 : 2.5, close = CLOSE(), go = clamp((c - DIVE) / (JOIN + .3 - DIVE)), e = go * go * (3 - 2 * go), back = ez((c - JOIN) / 2.1); let ld = Math.log(far * (1 - .07 * ez(c / 5))); ld += (Math.log(close) - ld) * e; const hold = Math.exp(ld), D = Math.exp(Math.log(hold) + (Math.log(far * .9) - Math.log(hold)) * back);
  const yaw = .5 + c * .13 * (1 - e * .4) + ex * .05, pit = .82 * (1 - e) + .03 + back * .75 + ey * .03, rol = -.3 * (1 - e) - .3 * back; return { D, hold, Cy: Math.cos(yaw), Sy: Math.sin(yaw), Cp: Math.cos(pit), Sp: Math.sin(pit), Cr: Math.cos(rol), Sr: Math.sin(rol) };
};
/* which recording each picture comes from: two of the same never hang side by side */
const FROM = f => f < 10 ? 0 : f < 20 ? 1 : f < 24 ? 2 : f < 32 ? 3 : f < 40 ? 4 : f < 48 ? 5 : f < 53 ? 6 : f < 55 ? 7 : f < 58 ? 8 : f < 61 ? 9 : f < 64 ? 10 : f < 66 ? 11 : f < 68 ? 12 : 13 + f - APPN;
/* the pictures are hung from the camera's own path: at each stop, wherever the screen is empty, one goes up, until it is full from edge to edge */
const hang = () => {
  const stops = [[JOIN, .13, .24, .9], [4.4, .11, .21, .84], [3.9, .1, .19, .8], [3.4, .085, .16, .74], [2.85, .07, .13, .66], [2.2, .055, .1, .56]].map(([c, a, b, q]) => ({ C: cam(c, 0, 0), a, b, q })), max = W >= 760 ? 430 : 300, F = H, cx = W / 2, cy = H / 2, out = [], P = [], R0 = Math.hypot(W, H) / 2, used = new Uint8Array(FRM.length), tall = W < 760 ? .8 : 1; let sd = 0; const rnd = () => hash(++sd * 1.37 + 5.1);
  const look = (o, C) => { const X = o.x * C.Cy - o.z * C.Sy, Z = o.x * C.Sy + o.z * C.Cy, Y = -o.y * C.Cp - Z * C.Sp, z = Z * C.Cp - o.y * C.Sp + C.D; if (z < .03) return null; const p = F / z, x = cx + (X * C.Cr - Y * C.Sr) * p, y = cy + (X * C.Sr + Y * C.Cr) * p; let h = o.s * p; if (h > H * .47) return null; const g = FRM[o.f], ar = g[2] / g[3]; if (ar > 1) h *= .72; const w = h * ar; return x + w / 2 < 0 || x - w / 2 > W || y + h / 2 < 0 || y - h / 2 > H ? null : { x, y, w, h }; };
  for (const { C, a, b, q } of stops) {
    const g = Math.max(14, H * .03), nx = Math.ceil(W / g), ny = Math.ceil(H / g), full = new Uint8Array(nx * ny); let left = nx * ny; const fill = r => { if (!r || r.h < 14) return; for (let j = Math.max(0, Math.ceil((r.y - r.h / 2) / H * ny - .5)); j < ny && (j + .5) / ny * H <= r.y + r.h / 2; j++) for (let i = Math.max(0, Math.ceil((r.x - r.w / 2) / W * nx - .5)); i < nx && (i + .5) / nx * W <= r.x + r.w / 2; i++) if (!full[j * nx + i]) { full[j * nx + i] = 1; left--; } };
    out.forEach(o => fill(look(o, C)));
    for (let guard = 0; left > nx * ny * (1 - q) && out.length < max && guard < 400; guard++) {
      let at = -1, best = -1; for (let t = 0; t < 40; t++) { const i = Math.floor(rnd() * nx * ny); if (full[i]) continue; const X = (i % nx + .5) / nx * W, Y = (Math.floor(i / nx) + .5) / ny * H; let d = 1e9; for (const v of P) { const s = v[v.now]; if (s) d = Math.min(d, Math.max(Math.abs(X - s.x) - s.w / 2, Math.abs(Y - s.y) - s.h / 2)); } if (d > best) { best = d; at = i; } } if (at < 0) break;
      const ap = out.length % 7 === 3, x = ((at % nx) + .2 + rnd() * .6) / nx * W - cx, y = (Math.floor(at / nx) + .2 + rnd() * .6) / ny * H - cy, z = C.D * (.6 + rnd() * 1.1), vx = x * z / F, vy = y * z / F, X = vx * C.Cr + vy * C.Sr, Y = vy * C.Cr - vx * C.Sr, Q = z - C.D, yy = -(C.Cp * Y + C.Sp * Q), Z = C.Cp * Q - C.Sp * Y;
      const o = { x: X * C.Cy + Z * C.Sy, z: Z * C.Cy - X * C.Sy, y: yy, ap, f: ap ? APPN : 0, s: z * (a + rnd() * (b - a)) * (ap ? .5 : tall) };
      /* the recording that is farthest from its own kind, at every stop */
      const me = stops.map(s => look(o, s.C)), near = new Float32Array(24).fill(9), twin = new Uint8Array(FRM.length); P.forEach((v, n) => { const k = FROM(out[n].f); for (let i = 0; i < stops.length; i++) { const u = v[i], w = me[i]; if (!u || !w || u.h < 18 || w.h < 18) continue; const d = Math.hypot(u.x - w.x, u.y - w.y) / R0; if (d < near[k]) near[k] = d; twin[out[n].f] = 1; } });
      let top = -99; for (let f = ap ? APPN : 0; f < (ap ? FRM.length : APPN); f++) { const v = Math.min(near[FROM(f)], .8) * 3 - used[f] * .1 - twin[f] * .5 + rnd() * .2; if (v > top) { top = v; o.f = f; } }
      used[o.f]++; out.push(o); const v = stops.map(s => look(o, s.C)); v.now = stops.findIndex(s => s.C === C); P.push(v); fill(v[v.now]);
    }
    P.forEach(v => { v.now = Math.min(stops.length - 1, stops.findIndex(s => s.C === C) + 1); });
  }
  /* then they trade places until every recording is as far from its own kind as it can be, at every moment of the flight */
  const n = out.length, C2 = []; for (let c = 1; c <= JOIN + .01; c += .3) C2.push(cam(Math.min(c, JOIN), 0, 0)); const V = out.map(o => C2.map(C => { const v = look(o, C); return v && v.h > 20 ? v : null; })), E = new Float32Array(n * n);
  /* how much a pair would show as a pair: near each other, and large enough to notice */
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { let e = 0; for (let k = 0; k < C2.length; k++) { const a = V[i][k], b = V[j][k]; if (!a || !b) continue; const d = Math.max(Math.abs(a.x - b.x) / (a.w + b.w), Math.abs(a.y - b.y) / (a.h + b.h)); if (d < 2.6) e = Math.max(e, (2.6 - d) * (2.6 - d) * Math.min(1.5, Math.min(a.h, b.h) / (H * .1))); } E[i * n + j] = E[j * n + i] = e; }
  const count = new Uint16Array(FRM.length); out.forEach(o => count[o.f]++);
  for (let pass = 0; pass < 12; pass++) for (let i = 0; i < n; i++) {
    const g = new Float32Array(24), t = new Float32Array(FRM.length), o = out[i]; for (let j = 0; j < n; j++) if (j !== i) { const e = E[i * n + j]; if (e) { g[FROM(out[j].f)] += e; t[out[j].f] += e; } }
    let low = 1e9, at = o.f; count[o.f]--; for (let f = o.ap ? APPN : 0; f < (o.ap ? FRM.length : APPN); f++) { const v = g[FROM(f)] * (f < 32 ? 3.2 : 1) + t[f] * 4 + count[f] * .06 - (f === o.f ? .02 : 0); if (v < low) { low = v; at = f; } } o.f = at; count[at]++;
  }
  if (window.HOLD) { show.near = [n]; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (FROM(out[i].f) === FROM(out[j].f)) for (let k = 0; k < C2.length; k++) { const a = look(out[i], C2[k]), b = look(out[j], C2[k]); if (a && b && Math.min(a.h, b.h) > H * .06 && Math.max(Math.abs(a.x - b.x) / (a.w + b.w), Math.abs(a.y - b.y) / (a.h + b.h)) < .75) { show.near.push([out[i].f, out[j].f, k, FROM(out[i].f) < 4 ? 'P' : '']); break; } } }
  return out;
};
const universe = () => {
  const dt = Math.min(.05, Math.max(.004, T - (show.last || T - .016))); show.last = T; if (sy > 8) wrapShow(); let t = show.t + dt; if (t > DIVE && !show.ready && !show.cut && (show.held += dt) < 5) t = DIVE; show.t = t; if (show.cut) show.fade = clamp(show.fade + dt / .5); if (t >= END) return showOff(), opening();
  const c = show.cut ? show.at + show.fade * .3 : t, cx = W / 2, cy = H / 2, wide = W >= 760, F = H, far = wide ? 1.9 : 2.5, close = CLOSE();
  /* one camera, one move: a slow approach, the dive, a held breath in front of the one, and back out */
  const { D, hold, Cy, Sy, Cp, Sp, Cr, Sr } = cam(c, eye.x / W - .5, eye.y / H - .5); let vx = 0, vy = 0, vz = 0;
  const see = (x, y, z, d) => { const X = x * Cy - z * Sy, Z = x * Sy + z * Cy, Y = -y * Cp + Z * -Sp, Q = Z * Cp - y * Sp; vx = X * Cr - Y * Sr; vy = X * Sr + Y * Cr; vz = Q + d; };
  const light = ez(c / 1.3) * (1 - (show.cut ? show.fade : 0)), name = t - NAMED, ds = 60 * Math.max(dt, .008), go2 = clamp(sy / (H * .5));
  /* the stars, which end up being the needles */
  const n = show.n, R0 = Math.hypot(W, H) / 2;
  for (let i = 0; i < n; i++) {
    const o = i * 4, h = sW[o + 3]; see(sW[o], sW[o + 1], sW[o + 2], D); let x, y, B = 0, L = 0, A = 0;
    if (vz > .012) { const p = F / vz; x = cx + vx * p; y = cy + vy * p; B = (.2 + .75 * h * h) * light * clamp(vz / .05); const ax = (x - sX[i]) / ds, ay = (y - sY[i]) / ds, v = Math.hypot(ax, ay); if (v > .6 && v < W * .12) { A = Math.atan2(ay, ax); L = Math.min(v * 1.5, 90); B *= 1 / (1 + v * .03); } } else { const m = Math.hypot(vx, vy) || 1; x = cx + vx / m * R0 * 1.1; y = cy + vy / m * R0 * 1.1; }
    if (name <= 0) { sX[i] = x; sY[i] = y; if (B < .015 || x < -60 || x > W + 60 || y < -60 || y > H + 60) continue; put(x, y, A, L, B, B, B, 1.1 + h * h * 1.5); continue; }
    /* every star has a place in the last picture */
    rest(i, go2); const tx = hx[i * 3], ty = hx[i * 3 + 1] - sy, on = hx[i * 3 + 2], w = clamp((name - (on ? Math.hypot(tx - cx, ty - cy) / R0 * .5 + h * .18 : h * .35)) / .95), q = 1 - Math.pow(1 - w, 3); if (on && show.cut) { x = tx; y = ty; A = rA; L = rL * q; B = rB * ez(w * 1.6); } else if (on) B *= 1 - q; else { x += (tx - x) * q; y += (ty - y) * q; A = rA; L = rL * q; B += (rB - B) * q; } sX[i] = x; sY[i] = y; if (B < .015) continue; put(x, y, A, L, B * .95, B * .97, B * .98, (1.1 + h * h * 1.5) * (1 - q) + (S * .115 + .5) * q);
  }
  /* the pictures */
  /* at first every picture is one more star of the galaxy; as the camera goes in, each one opens */
  const born = f => ez((c - 1.5 - hash(f.s * 977 + f.x * 31) * .55) / .75), spot = f => { see(f.x, f.y, f.z, c > JOIN ? hold : D); if (vz < .012) return null; const p = F / vz, g = FRM[f.f], ar = g[2] / g[3], lat = Math.hypot(vx, vy); let h = f.s * p, a = (1 - ez((h / H - .4) / .1)) * (vz < .12 ? 1 - (1 - ez((lat - .012) / .012)) * clamp((.12 - vz) / .04) : 1); if (ar > 1) h *= .72; const bn = born(f), s = ez((h - 9) / 24) * bn; let w = h * ar; if (s < 1) { const z = 2.2 + (1 + h * .16) * bn; w = z + (w - z) * s; h = z + (h - z) * s; } return { x: cx + vx * p, y: cy + vy * p, w, h, a, s, z: vz, m: clamp(1.25 - vz / D * .3, .5, 1) }; };
  /* when a picture comes apart: the middle of the screen first */
  const wait$ = (x, y) => Math.hypot(x - cx, y - cy) / R0 * .5;
  if (c > JOIN && !sN && show.px) {
    /* lay needles over everything in sight, each as bright as the bit of picture it stands on; hidden pictures get none */
    const V = fr.map((f, i) => { const s = spot(f); if (s) s.i = i; return s; }).filter(s => s && s.a > .3 && s.x + s.w / 2 > 0 && s.x - s.w / 2 < W && s.y + s.h / 2 > 0 && s.y - s.h / 2 < H).sort((a, b) => a.z - b.z), P = [], g = wide ? Math.sqrt(W * H / 13000) : 6.4;
    V.forEach((s, k) => { const nx = Math.max(1, Math.round(s.w / g)), ny = Math.max(1, Math.round(s.h / g)), R = FRM[fr[s.i].f]; for (let v = 0; v < ny; v++) for (let u = 0; u < nx; u++) { const U = (u + .5) / nx, Q = (v + .5) / ny, x = s.x + (U - .5) * s.w, y = s.y + (Q - .5) * s.h; if (x < 0 || x > W || y < 0 || y > H) continue; let hid = 0; for (let q = 0; q < k && !hid; q++) { const o = V[q]; hid = o.a > .6 && Math.abs(x - o.x) < o.w / 2 && Math.abs(y - o.y) < o.h / 2; } if (hid) continue; const o = (Math.min(547, Math.floor((R[1] + Q * R[3]) / 4)) * 1024 + Math.floor((R[0] + U * R[2]) / 4)) * 4, l = s.s < .5 ? 1 : (.1 + Math.pow(show.px[o] / 255, .9) * 1.05) * s.m; P.push({ f: s.i, u: U - .5, v: Q - .5, l: l * s.a * (1 - .45 * ez((y / H - .7) / .23)), x, y, j: 0, lead: 0, px: x, py: y }); } });
    /* every needle goes to the nearest place in the name: left to right, then top to bottom */
    const col = new Map(); let all = 0; for (let j = 0; j < hx.length / 3; j++) if (hx[j * 3 + 2]) { const q = Math.round(hx[j * 3]); col.has(q) || col.set(q, []); col.get(q).push(j); all++; } while (P.length < all * 1.5) P.push({ ...P[Math.floor(hash(P.length) * P.length)] });
    P.sort((a, b) => a.x - b.x); let done = 0; [...col.keys()].sort((a, b) => a - b).forEach(q => { const L = col.get(q), from = Math.round(done / all * P.length); done += L.length; const G = P.slice(from, Math.round(done / all * P.length)).sort((a, b) => a.y - b.y); let was = -1; G.forEach((o, n) => { o.j = L[Math.floor(n * L.length / G.length)]; o.lead = o.j !== was; was = o.j; }); }); sN = P; show.g = g;
  }
  const pix = [], at = []; for (let i = 0; i < fr.length; i++) {
    const f = fr[i], s = spot(f); at[i] = s; if (!s) continue; const g = FRM[f.f], ar = g[2] / g[3], { x, y, w, h } = s, dep = s.z, lm = s.m, msk = 0; let a = s.a * light; if (sN && c > JOIN) a *= 1 - ez((c - JOIN - wait$(x, y) - .12) / .42);
    if (a < .01 || x + w / 2 < 0 || x - w / 2 > W || y + h / 2 < 0 || y - h / 2 > H) continue;
    /* same picture, cropped to its frame, never stretched */
    let ux = 0, uy = 0, uw = 1, uh = 1; const r = w / h; if (r > ar) { uh = ar / r; uy = (1 - uh) * (ar < 1 ? .22 : .5); } else { uw = r / ar; ux = (1 - uw) * .5; } { ux = (g[0] + 1 + ux * (g[2] - 2)) / 4096; uy = (g[1] + 1 + uy * (g[3] - 2)) / 2192; uw *= (g[2] - 2) / 4096; uh *= (g[3] - 2) / 2192; }
    pix.push([-dep, 0, x, y, w, h, ux, uy, uw, uh, a, s.s, msk, lm + (f.ap ? 2 : 0)]);
  }
  flush(2);
  if (pix.length && qp) { wipe();
    pix.sort((a, b) => a[0] - b[0]);
    pix.forEach((p, i) => { for (let k = 0; k < 12; k++) qbuf[i * 12 + k] = p[k + 2]; }); gl.useProgram(qp); gl.bindVertexArray(qv); gl.bindBuffer(gl.ARRAY_BUFFER, qi); gl.bufferSubData(gl.ARRAY_BUFFER, 0, qbuf, 0, pix.length * 12); gl.uniform2f(qU.R, W, H); gl.uniform2f(qU.F, clamp((c - DIVE) / 1), sy); gl.uniform1i(qU.I, 0); gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex.a); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, pix.length);
    gl.bindVertexArray(null); gl.useProgram(prg); gl.bindBuffer(gl.ARRAY_BUFFER, vb);
  }
  if (sN && c > JOIN) { /* the needles of the pictures, on their way to the name */
    const g = show.g; for (let i = 0; i < sN.length; i++) {
      const o = sN[i], s = at[o.f], z = hash(o.j + .7), k = c - JOIN - wait$(o.x, o.y), up = ez(k / .4); if (up <= 0) continue; const X = s ? s.x + o.u * s.w : o.x, Y = s ? s.y + o.v * s.h : o.y; rest(o.j, go2); const tx = hx[o.j * 3], ty = hx[o.j * 3 + 1] - sy, w = clamp((k - .42 - z * .22 - hash(i + .3) * .12) / 1), q = w * w * w * (w * (w * 6 - 15) + 10), bow = Math.sin(q * PI) * (z - .5) * H * .1;
      const x = X + (tx - X) * q + bow * .6, y = Y + (ty - Y) * q + bow; let A = -PI / 2 + (rA + PI / 2) * q, L = g * .92 * up + (rL - g * .92 * up) * q, B = o.l * up + (rB - o.l * up) * ez((q - .1) / .7); if (!o.lead) B *= 1 - ez((q - .86) / .13); const dx = (x - o.px) / ds, dy = (y - o.py) / ds, v = Math.hypot(dx, dy); o.px = x; o.py = y;
      if (v > .8 && w > 0 && w < 1) { const f = clamp((v - .8) / 5); let da = (Math.atan2(dy, dx) - A) % PI; if (da > PI / 2) da -= PI; else if (da < -PI / 2) da += PI; A += da * f; L += (Math.min(g * .6 + v * 1.3, 70) - L) * f; }
      if (B < .015) continue; const e = g * .34 * (1 - q) + (S * .115 + .5) * q; put(x, y, A, L, B * (1 - .07 * q), B * (1 - .05 * q), B * (1 - .04 * q), e);
    }
    flush(2);
  }
};
/* her eyes are the same needles as the rest of her, but these can move: the lids and the opening are drawn in the grid of the portrait, column by column */
const EYE = { n: [], was: '', b: null, a: null, x: 0, y: 0, tx: 0, ty: 0, lid: 0, shut: -1, twice: 0, next: 0, wink: 0, step: 0 };
const EYES = [
  { x0: 56, x1: 81, y0: 64, y1: 83, cx: 67.3, ix: 67.4, iy: 75, R: 3.05, w: [71, 75], l: 59.5, r: 77.5, U: [[58, 77], [60, 75.8], [62, 74.2], [65, 73], [69, 73], [72, 73.8], [75, 74.8], [78, 75.6]], D: [[58, 77.2], [60, 77], [64, 77.7], [66, 77.5], [69, 76.9], [72, 76.1], [75, 76], [78, 76]] },
  { x0: 89, x1: 115, y0: 61, y1: 80, cx: 99.9, ix: 99.8, iy: 72.3, R: 3.15, w: [104, 72], l: 92.5, r: 110.5, U: [[92, 73.6], [94, 72.3], [97, 71], [100, 70], [104, 70], [106, 71.1], [108, 72], [111, 72.8]], D: [[92, 74.2], [95, 74.3], [98, 74.7], [103, 75], [105, 74.7], [108, 74], [111, 73.2]] }];
const along = (P, x) => { if (x <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const [a, c] = P[i - 1], [b, d] = P[i]; return c + (d - c) * (x - a) / (b - a); } return P[P.length - 1][1]; };
const fc = window.FACE && gl ? (() => { const un = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), b = EYE.b = un(FACE.b), a = EYE.a = un(FACE.a), P = []; for (let i = 0; i < b.length; i++) { const v = b[i] / 255, c = i % FACE.c, r = Math.floor(i / FACE.c), q = hash(i), e = EYES.find(e => c >= e.x0 && c < e.x1 && r >= e.y0 && r < e.y1); if (e) { const x = c + .5, y = r + .5, out = Math.max(e.l - x, x - e.r, 0); EYE.n.push({ e, x, y, b: hash(i + .37), a: q, U: along(e.U, x), D: along(e.D, x), wet: 0, side: 1 - ez(out / 3) }); continue; } if (v < .05) continue; P.push((c + .5) / FACE.c - .5, (r + .5) / FACE.r - .5, v, a[i] / 255 * PI, q, hash(i + .37)); } return P; })() : [];
/* gx, gy: where she looks, in needles. lid: 0 open, 1 closed. Every needle asks which part of the open eye it has to show now */
const peer = (gx, gy, lid) => {
  const key = gx.toFixed(2) + gy.toFixed(2) + lid.toFixed(2); if (key === EYE.was) return false; EYE.was = key; const w = FACE.c, B = (x, y) => EYE.b[y * w + x];
  EYE.n.forEach((n, i) => { const { e, U, D } = n; let x = n.x, y = n.y;
    const dx = Math.abs(x - e.cx), edge = x < e.cx ? e.cx - e.l : e.r - e.cx, my = gy * (1 - ez((dx - 4) / (edge - 2)));
    let ball = 0, ix0 = 0, iy0 = 0;
    /* the lower lid is a fixed line: nothing below it ever moves. The upper one follows the eye a little, and comes down to blink */
    if (y < D || lid > 0) { const L = lid * n.side, top = U - 4.5, Y = U + my * .55 + (D + .4 - U - my * .55) * L;
      if (y <= Y) { if (y > top) { const t = Y - y; y = t < 1.4 ? U - t : top + (y - top) * (U - 1.4 - top) / (Y - 1.4 - top); } }
      /* and the iris slides behind them, whole and round, over the white of the eye */
      else if (y < D) { ball = 1; ix0 = gx * .95; iy0 = gy * .95; } }
    if (ball) { const sp = Math.hypot(ix0, iy0), mix = ez(sp / .7), px = x - ix0, py = y - iy0, u = along(e.U, px), d = along(e.D, px), R = e.R, far = Math.hypot(px - e.ix, (py - e.iy) * .96);
      const at = (X, Y) => { const a = Math.floor(X - .5), b = Math.floor(Y - .5), p = X - .5 - a, q = Y - .5 - b; return ((B(a, b) * (1 - p) + B(a + 1, b) * p) * (1 - q) + (B(a, b + 1) * (1 - p) + B(a + 1, b + 1) * p) * q) / 255; };
      const dark = far < R * .45 ? .02 : .1, disc = py > u + .4 && py < d - .7 ? at(px, py) : dark, shade = clamp((y - U) / 1.4, .35, 1), side = clamp(1.15 - Math.abs(x - e.cx) / (edge + .8), 0, 1), white = (.3 + .62 * ez(side * 2.2)) * shade, k = 1 - ez((far - R + .45) / .9);
      ED[i * 8 + 2] = at(n.x, n.y) * (1 - mix) + (disc * k + white * (1 - k)) * mix; const s = mix > .5 && k < .5 ? e.w : null; ED[i * 8 + 3] = (s ? EYE.a[s[1] * w + s[0]] : EYE.a[Math.floor(mix > .5 ? py : y) * w + Math.floor(mix > .5 ? px : x)]) / 255 * PI; return; }
    const fx = x - .5, fy = y - .5, ix = Math.floor(fx), iy = Math.floor(fy), u = fx - ix, q = fy - iy; ED[i * 8 + 2] = ((B(ix, iy) * (1 - u) + B(ix + 1, iy) * u) * (1 - q) + (B(ix, iy + 1) * (1 - u) + B(ix + 1, iy + 1) * u) * q) / 255; ED[i * 8 + 3] = EYE.a[Math.floor(y) * w + Math.floor(x)] / 255 * PI; });
  return true; };
/* she mostly looks at you. Now and then something on the page catches her eye: the menu, the text below, a corner */
const alive = on => { const E = EYE, r = Math.random;
  if (!on) E.wink = T + .9;
  if (E.shut < 0 && T > E.wink) { E.shut = 0; E.twice = r() < .16 ? 1 : 0; }
  let k = 0; if (E.shut >= 0) { E.shut += fdt; const t = E.shut; k = t < .09 ? ez(t / .09) : t < .13 ? 1 : 1 - ez((t - .13) / .19); if (t >= .32) { E.shut = -1; E.wink = E.twice ? T + .12 : T + 2.4 + r() * 3.4; E.twice = 0; } }
  /* she looks straight ahead: only the lids move */
  if (peer(0, 0, k) && EG) FB.set(EG, ED); };
const portrait = () => {
  const r = box(face$), h = r.height, top0 = r.top + sy, end = Math.max(H * .3, top0 - H * .34); fg = chase(fg, clamp(sy / end), 11); if (r.bottom < -MG - 40 || r.top > H * 1.7 || !FG || fg < .002) return;
  const w = h * FACE.c / FACE.r, cell = h / FACE.r; alive(fg > .97); const at = { B: [W < 760 ? W / 2 - MIDX * w : r.left + r.width / 2, r.top + h / 2, w, h], G: [fg, cell, Math.max(cell * .285, .85), performance.now() - eye.last < 2600 ? 1 : .55] }; FB.draw(FG, at); FB.draw(EG, at);
};

/* ---------- touch ---------- */
const rings = [], grip = { on: 0, k: 0, x: 0, y: 0, t: 0 };
const pulse = (x, y, f) => { if (!gl) return; rings.push({ x, y: y + sy, f, t: performance.now() }); if (rings.length > 3) rings.shift(); };
const touch = now => {
  while (rings.length && now - rings[0].t > 1500) rings.shift(); grip.k += ((grip.on && now - grip.t > (coarse ? 170 : 90) ? 1 : 0) - grip.k) * (1 - Math.exp(-fdt * (grip.on ? 3.2 : 16))); if (grip.k < .004) grip.k = 0;
  const far = Math.hypot(W, H) * .8; PW.fill(0); rings.forEach((o, i) => { const t = (now - o.t) / 1500; PW.set([o.x, o.y - sy, far * (1 - Math.pow(1 - t, 2.2)), o.f * Math.pow(1 - t, 1.6)], i * 4); }); QW.set([grip.x, grip.y, grip.k, LITE ? 20 : 32]);
  PWm.set(PW); QWm.set(QW); for (let i = 1; i < 12; i += 4) PWm[i] += MG; QWm[1] += MG;
  if (!show.on && sy > H * .6 && (rings.length || grip.k)) RB.draw(RG, {});
};
if (gl) { /* only where nothing else answers to a click */
  const free = e => e.isPrimary && !e.button && !show.on && !e.target.closest('a,button,input,textarea,label,summary,.vs,.mg,.rframe,.pp,.fold,.apps li>:first-child,#menu,#voice,#rail,#top,#mgline'), typing = () => /INPUT|TEXTAREA/.test(document.activeElement?.tagName || '');
  addEventListener('pointerdown', e => { if (!free(e)) return; grip.on = 1; grip.x = e.clientX; grip.y = e.clientY; grip.t = performance.now(); }, { passive: true });
  addEventListener('pointermove', e => { if (grip.on) { grip.x = e.clientX; grip.y = e.clientY; } }, { passive: true });
  addEventListener('pointerup', () => { if (!grip.on) return; grip.on = 0; if (String(getSelection())) return; pulse(grip.x, grip.y, .75 + grip.k * .9); }, { passive: true });
  ['pointercancel', 'blur'].forEach(t => addEventListener(t, () => { grip.on = 0; }));
  /* holding the needles must not start selecting the text next to them */
  addEventListener('mousedown', e => { if (e.target.matches('section,#face,#mgstage,.mgs,main') && !typing()) e.preventDefault(); });
}

/* ---------- the hour, as sound: the page holds still while it plays, gets cut to one minute, and that minute opens up to fill the line ---------- */
const pin$ = $('#hourpin'), hst$ = $('.hourst'), hstH = () => { if (hstH.ep !== ep) { hstH.ep = ep; hstH.v = hst$.offsetHeight; } return hstH.v; };
/* on a phone, where the held screen sits is worked out, never read: while it is held it is exactly 0, so nothing on it can shake */
const stTop = () => { const p = box(pin$); return p.top > 0 ? p.top : Math.min(0, p.bottom - hstH()); };
const heldNow = () => { const b = box(pin$); return clamp(-b.top / Math.max(1, b.height - (LITE ? hstH() : H))); }; let HQ = 0; const held = () => HQ;
const waveAt = () => { const r = box(wave$); return [r, glide('wave', clamp((H - r.top) / (H * .3)), r.top), held()]; };
/* on a phone the sound is drawn on a sheet of its own, inside the held screen: it cannot move apart from it */
const ownC = LITE ? document.createElement('canvas') : null, ownG = ownC && ownC.getContext('2d'); if (ownC) { ownC.style.cssText = 'display:block;width:100%;height:100%'; wave$.append(ownC); }
const waveOwn = () => {
  const [r, f, p] = waveAt(); if (!r.height || r.top > H + 60 || r.bottom < -60) return; const d = Math.min(devicePixelRatio || 1, 2), cw = Math.round(r.width * d), ch = Math.round(r.height * d); if (ownC.width !== cw || ownC.height !== ch) { ownC.width = cw; ownC.height = ch; ownC.key = ''; }
  const run = ez(p / .4), out = ez((p - .3) / .34), zoom = ez((p - .72) / .2), key = f + '|' + p + '|' + (zoom ? T : 0); if (ownC.key === key) return; ownC.key = key;
  const s = 7, n = Math.round(r.width / s), sx = r.width / n, mid = r.height / 2, amp = q => (.22 + .78 * Math.abs(Math.sin(q * .11) * Math.cos(q * .043))) * (.25 + .75 * Math.abs(Math.sin(q * 1.7 + 2))), B = [];
  /* the recording slides past sideways; every bar keeps its own height while it does */
  const go = run * 48, i0 = Math.floor(go), fr = go - i0;
  const bar = (x, c, am, a) => { const u = c / (1 + 5 * zoom) / n, keep = u < 1 / 6 ? 1 : 1 - clamp(out * 1.7 - (1 - u) * .7); if (keep <= 0) return; const half = Math.max(s, am), m = Math.ceil(half / s);
    for (let j = -m; j <= m; j++) { const z = hash((Math.floor(c) + 1) * 31 + j), t = clamp((f - z * .4) / .6); if (!t) continue; const g = t * t * (3 - 2 * t), L = s * .96 * g * keep, v = Math.round((.5 + .5 * f) * t * (.12 + .88 * keep) * a * 16); if (v < 1) continue; const y = j * s * .96, h = Math.max(1.5, L) / 2, a0 = Math.max(-half, y - h), a1 = Math.min(half, y + h); if (a1 - a0 > .5) (B[v] ||= []).push(x - .75, mid + a0, a1 - a0); } };
  if (zoom) for (let c = 0; c < n; c++) { const q = c / (1 + 5 * zoom) + 48, k = Math.floor(q), e = q - k; bar((c + .5) * sx, c, (amp(k) * (1 - e) + amp(k + 1) * e) * (1 + .12 * Math.sin(T * 3 + c * .5) * zoom) * mid * .88, 1); }
  else for (let c = 0; c <= n; c++) { const at = c - fr; if (at > n - 1 + .999) continue; bar((at + .5) * sx, Math.max(0, at), amp(i0 + c) * mid * .88, clamp(Math.min(at + 1, n - at))); }
  ownG.setTransform(d, 0, 0, d, 0, 0); ownG.clearRect(0, 0, r.width, r.height); B.forEach((a, v) => { ownG.fillStyle = `rgba(238,243,245,${v / 16})`; ownG.beginPath(); for (let i = 0; i < a.length; i += 3) ownG.rect(a[i], a[i + 1], 1.5, a[i + 2]); ownG.fill(); });
};
const wave = () => { if (ownC) return waveOwn();
  const [r, f, p] = waveAt(); if (!r.height || r.top > H || r.bottom < 0 || !f) return; const s = W < 760 ? 7 : 12, n = Math.round(r.width / s), sx = r.width / n, mid = r.top + r.height / 2, run = ez(p / .4), out = ez((p - .3) / .34), zoom = ez((p - .72) / .2);
  for (let c = 0; c < n; c++) { const x = r.left + (c + .5) * sx, u = c / (1 + 5 * zoom), sh = u + run * 90, i0 = Math.floor(sh), fr = sh - i0, amp = q => (.22 + .78 * Math.abs(Math.sin(q * .11) * Math.cos(q * .043))) * (.25 + .75 * Math.abs(Math.sin(q * 1.7 + 2))), am = (amp(i0) * (1 - fr) + amp(i0 + 1) * fr) * (1 + .12 * Math.sin(T * 3 + c * .5) * zoom) * r.height / 2, keep = u / n < 1 / 6 ? 1 : 1 - clamp(out * 1.7 - (1 - u / n) * .7), m = Math.max(1, Math.round(am / s)); for (let j = -m; j <= m; j++) { const z = hash(c * 31 + j), t = clamp((f - z * .4) / .6), o = 1 - t * t * (3 - 2 * t); if (!t || !keep) continue; const v = (.5 + .5 * f) * t * (.12 + .88 * keep); put(x, mid + j * s * .96, -PI / 2, s * .96 * (1 - o) * keep, v * .93, v * .95, v * .96); } }
  flush(W < 760 ? 1.1 : 1.7);
};

/* ================= motion graphics: one mass of needles acts out every film, along a timeline you can scrub ================= */
const mgs = $('#mgstage'), mgt = $('#mgline'), KF = $$('[data-k]', mgt), MN = KF.length, mg = { p: 0, to: null, S: null, w: 0, h: 0, last: 0, on: -1, v: 0, drag: 0 };
const mgDraw = [
  (g, w, h) => { g.font = '900 200px Geologica,sans-serif'; let m = g.measureText('MOTION'); const tw = m.actualBoundingBoxLeft + m.actualBoundingBoxRight, k = w / tw, sy = Math.min(h * .72 / m.actualBoundingBoxAscent, k * 1.5); g.setTransform(k, 0, 0, sy, 0, 0); g.fillStyle = '#eef1f2'; g.fillText('MOTION', m.actualBoundingBoxLeft, (h / 2) / sy + m.actualBoundingBoxAscent / 2); },
  (g, x, h) => { const r = h * .46; [[1, '#ff6a2b'], [.84, '#ffe9d2'], [.68, '#ff6a2b']].forEach(([q, c]) => { g.strokeStyle = c; g.lineWidth = r * .085; g.beginPath(); g.arc(x, h / 2, r * q, 0, 7); g.stroke(); }); g.fillStyle = '#b52a63'; g.beginPath(); g.arc(x, h / 2, r * .5, 0, 7); g.fill(); g.fillStyle = '#ffd9c0'; [[-.2, -.18, .2, .15, .5], [-.06, .16, .1, .2, -.3], [.24, -.1, .14, .22, .3]].forEach(a => { g.beginPath(); g.ellipse(x + a[0] * r, h / 2 + a[1] * r, a[2] * r, a[3] * r, a[4], 0, 7); g.fill(); }); },
  (g, x, h) => { const C = ['#f3ecd9', '#f5c21b', '#e23a2e'], bw = h * .17, bh = h * .072; [3, 5, 6, 8, 11].forEach((n, i) => { for (let j = 0; j < n; j++) { g.fillStyle = i === 4 ? C[j % 2 ? 2 : 1] : i % 2 ? C[j % 2] : j % 3 ? '#3d55ff' : C[0]; g.beginPath(); g.roundRect(x + (i - 2.5) * bw * 1.14, h * .96 - (j + 1) * bh * 1.14, bw, bh, bh / 2); g.fill(); } }); },
  (g, x, h) => { const u = h * .115, H0 = [2, 3, 1.4, 2.4, 3.4, 1.6, 2.8, 1.2, 1.8, 2.6, 0, 1.5, 1, 1.9, 1.3, .8]; for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) { const v = H0[a * 4 + b], me = !v, z = (me ? 1.1 : v) * u * .82, X = x + (b - a) * u, Y = h * .55 + (a + b - 1) * u * .5, q = u * .9, P = (c, ...p) => { g.fillStyle = c; g.beginPath(); p.forEach((k, i) => i ? g.lineTo(...k) : g.moveTo(...k)); g.fill(); }; P(me ? '#b8f000' : '#efe9ff', [X, Y - z - q * .5], [X + q, Y - z], [X, Y - z + q * .5], [X - q, Y - z]); P(me ? '#86b300' : '#a08cf5', [X - q, Y - z], [X, Y - z + q * .5], [X, Y + q * .5], [X - q, Y]); P(me ? '#5f8000' : '#6a4be0', [X + q, Y - z], [X, Y - z + q * .5], [X, Y + q * .5], [X + q, Y]); } },
  (g, x, h) => { g.fillStyle = '#d8342b'; g.beginPath(); g.arc(x, h * .5, h * .42, 0, 7); g.fill(); const w = h * .105; g.fillStyle = '#ffb52e'; g.beginPath(); g.moveTo(x - w * .7, h * .82); g.lineTo(x, h * 1.0); g.lineTo(x + w * .7, h * .82); g.fill(); g.fillStyle = '#f5efdd'; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + w * .3, h * .14); g.lineTo(x + w * .62, h * .27); g.lineTo(x + w, h * .36); g.lineTo(x + w, h * .72); g.lineTo(x + w * 1.6, h * .83); g.lineTo(x - w * 1.6, h * .83); g.lineTo(x - w, h * .72); g.lineTo(x - w, h * .36); g.lineTo(x - w * .62, h * .27); g.lineTo(x - w * .3, h * .14); g.fill(); g.globalCompositeOperation = 'destination-out'; g.fillRect(x - w, h * .4, w, h * .1); g.fillRect(x, h * .54, w, h * .1); g.fillRect(x - w * 1.05, h * .7, w * 2.1, h * .018); g.globalCompositeOperation = 'source-over'; },
  (g, x, h) => { const u = h * .112, L = ['100001110', '100010001', '100010001', '100010001', '100010001', '100010001', '111101110']; g.fillStyle = '#ffd23a'; L.forEach((r, j) => [...r].forEach((c, i) => { if (c === '1') g.fillRect(x + (i - 4.5) * u, h * .5 + (j - 3.5) * u, u * 1.02, u * 1.02); })); },
  (g, x, h) => { const r = h * .23, n = 22; for (let i = 0; i < n; i++) { const a = i / n * PI * 2; g.strokeStyle = '#ffb08a'; g.lineWidth = h * .016; g.beginPath(); for (let k = 0; k <= 12; k++) { const R = r + k / 12 * h * .16, o = Math.sin(k * .95 + i) * h * .012; g.lineTo(x + Math.cos(a) * R - Math.sin(a) * o, h / 2 + Math.sin(a) * R + Math.cos(a) * o); } g.stroke(); g.fillStyle = '#5fe3b0'; g.beginPath(); g.arc(x + Math.cos(a) * h * .42, h / 2 + Math.sin(a) * h * .42, h * .036, 0, 7); g.fill(); } const G = g.createRadialGradient(x - r * .35, h / 2 - r * .4, r * .1, x, h / 2, r); G.addColorStop(0, '#ffd08a'); G.addColorStop(1, '#f0741a'); g.fillStyle = G; g.beginPath(); g.arc(x, h / 2, r, 0, 7); g.fill(); },
  (g, x, h) => { const R = (c, X, Y, w, e, r) => { g.fillStyle = c; g.beginPath(); g.roundRect(x + X * h, Y * h, w * h, e * h, r * h); g.fill(); }; R('#2f3fd0', -.17, .66, .34, .27, .09); R('#4a5cf0', -.36, .05, .72, .57, .17); R('#6b7dff', -.3, .08, .6, .16, .08); R('#2a37b8', -.41, .25, .06, .17, .03); R('#2a37b8', .35, .25, .06, .17, .03); R('#fff', -.17, .24, .085, .2, .042); R('#fff', .085, .24, .085, .2, .042); R('#fff', -.09, .72, .18, .13, .03); R('#4a5cf0', -.062, .78, .03, .045, .012); R('#4a5cf0', -.016, .745, .03, .08, .012); R('#4a5cf0', .03, .765, .03, .06, .012); R('#eef1ff', -.29, .7, .1, .1, .05); R('#eef1ff', .19, .7, .1, .1, .05); R('#1c2694', -.15, .925, .12, .06, .03); R('#1c2694', .03, .925, .12, .06, .03); },
  (g, x, h) => { x += h * .1; const R = (c, X, Y, w, e, r, a = 0) => { g.save(); g.translate(x + X * h, Y * h); g.rotate(a); g.fillStyle = c; g.beginPath(); g.roundRect(-w * h / 2, -e * h / 2, w * h, e * h, r * h); g.fill(); g.restore(); }; R('#c9d2ff', -.07, .38, .25, .2, .02, -.18); R('#eef1ff', .16, .3, .25, .2, .02, .18); R('#fff', .04, .47, .27, .24, .02, -.05); [[.02, .4, .16], [.02, .445, .11]].forEach(a => R('#4a5cf0', a[0], a[1], a[2], .02, .01, -.05)); /* one rounded square, cut in two: the lid is its top part, turned on the left corner and filled together with the body */ const o = new Path2D(), box$ = new Path2D(), lid$ = new Path2D(); box$.roundRect(-.29, .56, .58, .41, [0, 0, .16, .16]); lid$.roundRect(0, -.2, .58, .2, [.16, .16, 0, 0]); o.addPath(box$, new DOMMatrix([h, 0, 0, h, x, 0])); o.addPath(lid$, new DOMMatrix([h, 0, 0, h, x, 0]).translate(-.25, .62).rotate(-104)); g.fillStyle = '#4356e8'; g.fill(o); R('#fff', -.11, .735, .07, .16, .035); R('#fff', .11, .735, .07, .16, .035); },
];
const mgBuild = (w, h) => {
  const N = W < 760 ? 1700 : 3400, q = Math.max(1, Math.min(devicePixelRatio || 1, 2)); mg.w = w; mg.h = h; mg.N = N; const half = Math.min(h * .52, w * .5);
  mg.S = mgDraw.map((f, i) => {
    const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); const g = c.getContext('2d', { willReadFrequently: true }); f(g, i ? w / 2 : w, h); const d = g.getImageData(0, 0, c.width, c.height).data; let area = 0; for (let k = 3; k < d.length; k += 4 * 5) if (d[k] > 120) area += 5;
    const s = Math.sqrt(area / N), P = []; for (let y = s / 2; y < h; y += s) for (let x = s / 2; x < w; x += s) { const o = (Math.floor(y) * c.width + Math.floor(x)) * 4; if (d[o + 3] > 120) P.push([x, y, d[o] / 255, d[o + 1] / 255, d[o + 2] / 255, x + (hash(P.length) - .5) * half * .7]); }
    P.sort((a, b) => a[5] - b[5]); const out = new Float32Array(N * 5); for (let n = 0; n < N; n++) { const v = P[Math.min(P.length - 1, Math.floor(n * P.length / N))]; if (v) out.set(v.slice(0, 5), n * 5); } return { p: out, s };
  });
};
/* by hand, the way from one film to the next is walked at an even pace: no rush at the start, no waiting either */
const mgU = () => { const i = Math.floor(mg.p); return i + clamp((mg.p - i - .42) / .58); }, mgP = u => { const i = Math.floor(u), m = u - i; return m < 1e-4 ? i : i + .42 + .58 * m; };
const mgWalk = dt => { const u = mgU(), d = mg.to - u, a = Math.abs(d), top = mg.drag ? Math.min(2.2, a * 8) : Math.min(1.5, .8 * Math.max(1, a)); mg.v += (Math.sign(d) * top - mg.v) * Math.min(1, dt * 7); const s = mg.v * dt; if (a < .002 || (Math.sign(s) === Math.sign(d) && Math.abs(s) >= a)) { mg.p = mgP(mg.to); if (!mg.drag) mg.v = 0; } else mg.p = mgP(u + s); };
/* pull back, go, overshoot, settle */
const back = t => { t = clamp(t); return t < .16 ? -.035 * Math.sin(t / .16 * PI) : 1 + 2.1 * Math.pow((t - .16) / .84 - 1, 3) + 1.1 * Math.pow((t - .16) / .84 - 1, 2); };
const motion = now => {
  const r = box(mgs), dt = Math.min(.05, (now - mg.last) / 1000); mg.last = now; if (!LITE && !mg.S && r.width && !show.on && now - moved$ > 400) mgBuild(r.width, r.height); if (!r.width || r.bottom < -20 || r.top > H + 20) return; if (!mg.S || Math.abs(mg.w - r.width) > 2 || Math.abs(mg.h - r.height) > 2) mgBuild(r.width, r.height);
  const k = glide('mg', clamp((H - r.top) / (H * .4)), r.top); if (mg.to !== null) mgWalk(dt); else if (k >= 1) mg.p += dt / 2.3; if (mg.p >= MN) { mg.p -= MN; if (mg.to !== null) mg.to -= MN; } if (mg.p < 0) { mg.p += MN; if (mg.to !== null) mg.to += MN; } mg.p = Math.min(mg.p, MN - .0001);
  const i = Math.floor(mg.p), f = mg.p - i, m = clamp((f - .42) / .58), A = mg.S[i], B = mg.S[(i + 1) % MN], at = i + ez(m), near = Math.round(at) % MN;
  /* the playhead stays put and the films slide under it, one after the other, round and round */
  { const gap = r.width * (W < 760 ? .4 : 1 / 5.4), see = W < 760 ? .5 : 2.2; KF.forEach((b, n) => { const d = ((n - at) % MN + MN * 1.5) % MN - MN / 2, v = clamp((see - Math.abs(d)) / .6 + .4); b.style.transform = `translateX(${(d * gap).toFixed(1)}px)`; b.style.opacity = v; b.style.visibility = v < .02 ? 'hidden' : ''; }); } if (near !== mg.on) { mg.on = near; KF.forEach((b, n) => b.classList.toggle('on', n === near)); }
  const live = now - eye.last < 2600;
  for (let n = 0; n < mg.N; n++) {
    const o = n * 5, z = hash(n + 1), z2 = hash(n + 5.7), up = ez(k * 1.6 - z * .6); if (up < .02) continue; const pos = t => { const e = back((t - z * .3) / .7), w = Math.sin(clamp((t - z * .3) / .7) * PI), dx = B.p[o] - A.p[o], dy = B.p[o + 1] - A.p[o + 1]; return [A.p[o] + dx * e - dy * w * .22 * (z2 - .3), A.p[o + 1] + dy * e + dx * w * .2 * (z2 - .5)]; };
    const a = pos(m); let x = r.left + a[0], y = r.top + a[1], an = -PI / 2, s = A.s + (B.s - A.s) * m, L = s * .98 * up, R = s * .3;
    if (m > 0 && m < 1) { const b = pos(m - .035), vx = a[0] - b[0], vy = a[1] - b[1], v = Math.hypot(vx, vy); if (v > .6) { an = Math.atan2(vy, vx); L = Math.min(s * .8 + v * 1.1, 90); R *= clamp(1.1 - v / 160, .5, 1); } } else an += Math.sin(T * 1.6 + a[0] * .012 + a[1] * .02) * .22;
    const dx = x - eye.x, dy = y - eye.y, d = Math.hypot(dx, dy); if (live && d < 90) { const q = (1 - d / 90); x += dx / (d + 1) * q * 26; y += dy / (d + 1) * q * 26; an += q; }
    if (y < -60 - MG || y > H + 60 + MG) continue; const c = ez((m - z * .3) / .6), C = j => (A.p[o + j] + (B.p[o + j] - A.p[o + j]) * c) * up; put(x, y, an, L, C(2), C(3), C(4), Math.max(.9, R) / .62);
  }
  flush(2);
};
{ let rest = 0, drag = null, moved = 0; const stay = ms => { clearTimeout(rest); rest = setTimeout(() => { if (mg.to !== null && Math.abs(mg.to - mgU()) > .01) return stay(1200); mg.to = null; mg.v = 0; mg.p = Math.round(mg.p) % MN; }, ms); };
  const goto = n => { mg.to = n; stay(3600); }, step = d => goto(Math.round(mg.to === null ? mgU() : mg.to) + d);
  $('#mgprev').addEventListener('click', () => step(-1)); $('#mgnext').addEventListener('click', () => step(1));
  [mgs, mgt].forEach(x => { x.addEventListener('pointerdown', e => { if (e.target.closest('.mg-a')) return; drag = { x: e.clientX, p: mgU() }; moved = 0; }); x.addEventListener('pointermove', e => { if (!drag) return; const d = e.clientX - drag.x; if (Math.abs(d) < 6 && !moved) return; moved = mg.drag = 1; mg.to = drag.p - d / (mgs.clientWidth * (W < 760 ? .4 : 1 / 5.4)); clearTimeout(rest); }); ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => x.addEventListener(t, () => { mg.drag = 0; if (drag && moved) goto(Math.round(mg.to)); drag = null; })); });
  /* a name on the side comes to the middle; the one in the middle opens its film */
  KF.forEach((b, i) => { const d = () => ((i - Math.round(mgU())) % MN + MN * 1.5 - .5) % MN - (MN - 1) / 2; b.addEventListener('focus', () => { if (b.matches(':focus-visible')) goto(Math.round(mgU()) + d()); }); b.addEventListener('click', () => { if (moved) { moved = 0; return; } if (d()) goto(Math.round(mgU()) + d()); else if (i) go('mg-' + b.dataset.k); }); }); }

/* the films */
$$('.mg').forEach(a => {
  const el = $('motion-piece', a), pb = $('.mg-p', a), rg = $('input', a), tm = $('.mg-t', a), fr = $('.mg-f', a); let hold = false;
  /* a soft neon light behind the frame, in the one colour that rules its border */
  { const gl$ = document.createElement('span'); gl$.className = 'mg-g'; gl$.setAttribute('aria-hidden', 'true'); fr.prepend(gl$); let was = '';
    setInterval(() => { if (document.hidden || (LITE && performance.now() - moved$ < 200)) return; const b = box(fr); if (b.bottom < -80 || b.top > innerHeight + 80) return; const c = el.glow; if (c && (!was || [1, 3, 5].reduce((n, i) => n + Math.abs(parseInt(c.slice(i, i + 2), 16) - parseInt(was.slice(i, i + 2), 16)), 0) > 30)) { was = c; gl$.style.setProperty('--c', c); } }, LITE ? 420 : 200); } const f2 = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const face = () => { const on = el.active; if (pb.dataset.on === String(on)) return; pb.dataset.on = on; pb.innerHTML = on ? ICON.pause : ICON.play; pb.setAttribute('aria-label', on ? 'Pause' : 'Play'); }; const flip = () => { el.active ? el.pause() : el.play(); face(); };
  pb.addEventListener('click', flip); fr.addEventListener('click', flip); $('.mg-r', a).addEventListener('click', () => { el.currentTime = 0; el.play(); face(); });
  $('.mg-x', a).addEventListener('click', () => document.fullscreenElement ? document.exitFullscreen() : fr.requestFullscreen?.()); if (!document.fullscreenEnabled) $('.mg-x', a).hidden = true;
  /* the two launch videos carry sound: off until it is asked for, one at a time */
  { const sb = $('.mg-s', a); if (sb) { const sf = () => { const m = el.v.muted; if (sb.dataset.m === String(m)) return; sb.dataset.m = m; sb.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/>${m ? '<path d="M17 9.500l5 5M22 9.500l-5 5"/>' : '<path d="M16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>'}</svg>`; sb.setAttribute('aria-label', m ? 'Turn sound on' : 'Turn sound off'); }; el.v.addEventListener('volumechange', sf); sf(); sb.addEventListener('click', () => { const on = el.v.muted; if (on) { $$('motion-piece').forEach(o => { if (o !== el) o.v.muted = true; }); $$('video').forEach(o => { if (!o.muted) o.pause(); }); el.play(); face(); } el.v.muted = !on; }); } }
  rg.addEventListener('input', () => { hold = true; el.currentTime = rg.value / 1000 * (el.duration || 0); rg.style.setProperty('--k', rg.value / 1000); }); rg.addEventListener('change', () => { hold = false; });
  setInterval(() => { face(); if (!el.duration || document.hidden || !(el.on || hold)) return; const q = el.currentTime / el.duration; if (!hold) { rg.value = q * 1000; rg.style.setProperty('--k', q); } const tx = `${f2(el.currentTime)} / ${f2(el.duration)}`; if (tm.textContent !== tx) tm.textContent = tx; }, 100); face();
});

let pace = 16, lastF = 0, docH = 0, hqWas = -1;
/* the email: under the pointer its letters step up and its underline stands into needles, like a voice */
const ml = $('#mail'), mlx = { on: 0, k: 0, x: 0, tx: 0, was: 0 };
{ const t = ml.textContent; ml.setAttribute('aria-label', t); ml.replaceChildren(...[...t].map(c => { const s = document.createElement('span'); s.textContent = c; s.setAttribute('aria-hidden', 'true'); return s; }));
  const at = e => { mlx.tx = e.clientX; if (mlx.k < .05) mlx.x = mlx.tx; };
  ml.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; mlx.on = 1; at(e); }); ml.addEventListener('pointermove', at); ml.addEventListener('pointerleave', () => { mlx.on = 0; });
  ml.addEventListener('focus', () => { if (!ml.matches(':focus-visible')) return; const b = ml.getBoundingClientRect(); mlx.on = 1; mlx.x = mlx.tx = b.left + b.width / 2; }); ml.addEventListener('blur', () => { mlx.on = 0; }); }
const mailLine = () => {
  const o = mlx; o.k += (o.on - o.k) * .13; if (!o.on && o.k < .004) { if (o.was) { o.was = 0; o.k = 0; ml.classList.remove('live'); $$('span', ml).forEach(s => { s.style.transform = ''; }); } return; }
  if (!o.was) { o.was = 1; ml.classList.add('live'); } o.x += (o.tx - o.x) * .16;
  const b = ml.getBoundingClientRect(), fs = parseFloat(getComputedStyle(ml).fontSize), R = fs * 4.2, near = x => { const d = Math.abs(x - o.x) / R; return d < 1 ? (1 + Math.cos(d * PI)) / 2 : 0; };
  $$('span', ml).forEach(s => { s.style.transform = `translateY(${(-near(b.left + s.offsetLeft - ml.offsetLeft + s.offsetWidth / 2) * fs * .2 * o.k).toFixed(2)}px)`; });
  const n = Math.round(b.width / 7), y0 = b.bottom - fs * .02;
  for (let i = 0; i < n; i++) { const x = b.left + (i + .5) * b.width / n, q = near(x), l = 3 + (fs * .16 + q * fs * 1.25) * (.55 + .45 * Math.sin(T * 7 + i * .9) * Math.cos(T * 2.3 + i * .37)) * o.k, v = (.45 + .55 * q) * o.k; put(x, y0 + l / 2, -PI / 2, l, v, v, v); }
  flush(1.4);
};
const tickClock = () => { const p = reduce ? 1 : HQ, left = Math.round(3600 - 3540 * ez((p - .05) / .6)); const s = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`; if (clock.textContent !== s) clock.textContent = s; };
const frame = now => {
  requestAnimationFrame(frame); if (document.hidden || now - lastF < 7) return; fdt = Math.min(.05, Math.max(.004, (now - lastF) / 1000)); fno++; if (fno > 20) { pace += (Math.min(60, now - lastF) - pace) * .03; window.SLOW = pace > 25; } lastF = now; sy = scrollY; if (!LITE || ep !== epWas) docH = document.documentElement.scrollHeight - innerHeight; room = docH - sy; { const p = heldNow(); if (!p && box(pin$).top > H * .12) HQ = 0; /* before it arrives the clock is already back at the full hour */ HQ = Math.abs(p - HQ) > .0006 ? chase(HQ, p, 9) : p; if (HQ !== hqWas) { hqWas = HQ; tickClock(); } } T = now / 1000;
  if (now - eye.last > 2600) { eye.tx = W * (.5 + .34 * Math.sin(T * .43)); eye.ty = H * (.42 + .26 * Math.sin(T * .61 + 1)); } tilt$.lean += (tilt$.to - tilt$.lean) * .1; eye.x += (eye.tx - eye.x) * .09; eye.y += (eye.ty - eye.y) * .09;
  if (!gl) return; measure(); carry(); wiped = 0; seen.clear(); touch(now); opening(); portrait(); wave(); motion(now); mailLine(); letters(); weaves(now); shine(now); if (!wiped && wet) wipe(), wet = 0; else wet = wiped;
};
/* light of the films on the needles */
const lens = new WeakMap();
const sample = (el, now) => { const mp = el.classList.contains('mg-f') && $('motion-piece', el); if (mp && !mp.live) { let o = lens.get(el); if (!o) { lens.set(el, o = { w: 32, h: 18, d: null }); const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = 32; c.height = 18; const g = c.getContext('2d'); g.drawImage(im, 0, 0, 32, 18); try { o.d = g.getImageData(0, 0, 32, 18).data; } catch {} }; im.src = $('motion-piece', el).shadowRoot?.querySelector('img')?.src || ''; } return o; } const v = mp ? mp.v : el.tagName === 'VIDEO' ? el : $('video', el); if (!v) return null; let o = lens.get(v); if (!o) { const c = document.createElement('canvas'); const wide = el.offsetWidth > el.offsetHeight; c.width = wide ? 32 : 16; c.height = wide ? 18 : 28; o = { g: c.getContext('2d', { willReadFrequently: true }), w: c.width, h: c.height, t: 0, d: null }; lens.set(v, o); if (v.poster) { const im = new Image(); im.onload = () => { if (o.d) return; o.g.drawImage(im, 0, 0, o.w, o.h); try { o.d = o.g.getImageData(0, 0, o.w, o.h).data; } catch {} }; im.src = v.poster; } } if (now - o.t > (v.paused || LITE ? 900 : 90) && v.readyState > 1 && (v.currentTime > .05 || !v.poster)) { o.t = now; try { o.g.drawImage(v, 0, 0, o.w, o.h); o.d = o.g.getImageData(0, 0, o.w, o.h).data; } catch {} } return o; };
/* ---------- weaving: every piece of work opens out of the surface ---------- */
const PAL = { morrow: [[255, 122, 69], [255, 200, 112], [106, 90, 156], [245, 239, 230]], ground: [[255, 79, 26], [242, 238, 229], [138, 132, 121], [255, 79, 26]] }, BASE = { morrow: [21, 19, 31], ground: [17, 17, 17] };
const wv = new Map();
const WB = gl ? brush([3, 3, 3], ['O', 'K'], `float g=ez(K.x*1.5-a0.z*.5);if(g>0.){w=a0.xy+O.xy;A=-PI/2.+sin(E.z*.8+a0.x*.008)*.09*(1.-K.y);N=(O.z*.37*g*(1.-K.y)+.01)*2.;e=O.z*.1/.62;c=mix(a1,a2,K.z)*K.w;}`) : null;
const strew = (o, tint, D, smp) => { const P = [], w = o.w, h = o.h; for (const c of o.c) { if (c.e < 0) continue; let a, b; if (D) { const i = (clamp(Math.floor(c.y / h * smp.h), 0, smp.h - 1) * smp.w + clamp(Math.floor(c.x / w * smp.w), 0, smp.w - 1)) * 4; b = [D[i], D[i + 1], D[i + 2]]; a = b.map(v => v + 18); } else if (tint) { a = PAL[tint][Math.floor(c.z * 4)]; b = BASE[tint]; } else a = b = [57, 67, 74]; P.push(c.x, c.y, c.z, ...a.map(v => v / 255), ...b.map(v => v / 255)); } if (o.gb) WB.free(o.gb); o.gb = WB.load(new Float32Array(P)); o.gd = !!(D || tint); };
/* nothing plays behind its own entrance: the needles build the first picture, and the film starts from that same picture */
const hold = (el, on) => { const m = $('motion-piece', el), v = m || $('video', el); if (!v || !!v.held === on) return; v.held = on; if (m) m.go(); else if (!on && v.due) { v.due = 0; v.play().catch(() => {}); } };
/* two clips side by side start in the same instant: the first one ready waits for the other */
const letgo = el => { const P = SM() ? null : el.closest('.pair'); if (!P) return hold(el, false); el.set$ = 1; if (P.due$) return; const t = performance.now(), all = $$('.vs', P); const look = () => { if (all.every(x => x.set$ && ($('video', x)?.readyState ?? 4) > 2) || performance.now() - t > 2500) { P.due$ = 0; all.forEach(x => { if (x.set$) hold(x, false); }); } else setTimeout(look, 30); }; P.due$ = 1; look(); };
/* a whole picture seen through the mesh */
const melt = gl ? (() => {
  const P = gl.createProgram(), sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); gl.attachShader(P, o); }, U = {};
  sh(gl.VERTEX_SHADER, `#version 300 es
in vec2 q;uniform vec4 R;uniform vec4 B;out vec2 p;out vec2 t;
void main(){t=q*.5+.5;p=t*B.zw;vec2 w=B.xy+p;gl_Position=vec4(w.x/R.x*2.-1.,1.-(w.y+R.z)/(R.y+R.z*2.)*2.,0.,1.);}`);
  sh(gl.FRAGMENT_SHADER, `#version 300 es
precision highp float;in vec2 p;in vec2 t;uniform sampler2D I;uniform vec4 G;uniform vec4 K;uniform vec4 C;out vec4 o;
float h(vec2 v){return fract(sin(dot(v,vec2(41.3,289.1)))*4375.85);}
float ez(float x){x=clamp(x,0.,1.);return x*x*(3.-2.*x);}
float sm(float a,float b,float k){float q=max(k-abs(a-b),0.)/k;return min(a,b)-q*q*k*.25;}
void main(){float s=min(G.z,G.w);vec2 u=(p+G.xy)/G.zw,c=floor(u+.5);float g0=ez((K.x-.42-h(c+3.)*.18)/.36);if(g0>=1.){vec3 l=mix(texture(I,t).rgb,C.rgb,C.a);o=vec4(l,1.);return;}
vec2 n=floor(u),f=(u-n-.5)*G.zw;float r=K.y,rb=r*.6,d=length(f)-r,k=s*.14;
for(int i=0;i<4;i++){vec2 a=i==0?vec2(1,0):i==1?vec2(-1,0):i==2?vec2(0,1):vec2(0,-1);vec2 e=min(n,n+a);float g=ez(K.x*2.9-h(e+(i<2?.5:9.5))*.55);if(g<=0.)continue;float L=g*.5*(i<2?G.z:G.w),x=clamp(dot(f,a),0.,L);d=sm(d,length(f-a*x)-rb*(g>=1.?1.:1.-.55*x/L),k);}
vec2 v=abs((u-c)*G.zw);float g=g0;if(g>0.){vec2 S=(G.zw*.5-rb)*(1.-g);float ro=min(S.x,S.y)*.75;vec2 z=v-S+ro;float b=length(max(z,0.))+min(max(z.x,z.y),0.)-ro;d=min(d,g>=1.?-9.:-b);}
float a=clamp(.5-d*K.z,0.,1.);vec3 l=mix(texture(I,t).rgb,C.rgb,C.a);o=vec4(l*a,a);}`);
  gl.bindAttribLocation(P, 0, 'q'); gl.linkProgram(P); ['R', 'B', 'G', 'K', 'C', 'I'].forEach(u => { U[u] = gl.getUniformLocation(P, u); });
  const V = gl.createVertexArray(); gl.bindVertexArray(V); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, vb);
  return (tx, tint, r, w, h, g, m, s) => { wipe(); gl.useProgram(P); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tx); gl.uniform1i(U.I, 0); gl.uniform4f(U.R, W, H, MG, 0); gl.uniform4f(U.B, r.left, r.top, w, h); gl.uniform4f(U.G, GAP, GAP, g[0], g[1]); gl.uniform4f(U.K, m, s * .115, cv.width / W, 0); gl.uniform4f(U.C, ...(tint ? tint.map(v => v / 255) : [0, 0, 0]), tint ? 1 : 0); gl.bindVertexArray(V); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.bindVertexArray(null); gl.useProgram(prg); };
})() : null;
/* the picture a film will start on goes to the chip before its turn, the nearest first and one at a time, so nothing stops the scroll */
let loading = 0;
const stage = () => { if (loading || reduce || document.hidden) return; let win = null, near = 1e9;
  for (const [el, o] of wv) { if (o.bad || (o.tx && !o.old) || (o.u > 0 && life(o.u).fuse > 0) || el.dataset.tint) continue; const r = box(el); if (!r.width) continue; const d = r.top > H ? r.top - H : r.bottom < 0 ? -r.bottom : 0; if (d > near) continue; const m = $('motion-piece', el), v = m ? m.v : $('video', el), still = m ? (m.live ? null : m.img) : $('.cov', el); if (!v || (still ? !(still.complete && still.naturalWidth) : !(v.readyState > 1 && v.paused))) continue; near = d; win = { o, r, v, still }; }
  if (!win || (near > H * 2.5 && performance.now() - moved$ < 160)) return; { const { o, r, v, still } = win;
  const q = Math.min(devicePixelRatio || 1, 1.6), w = Math.round(r.width * q), h = Math.round(r.height * q); const keep = b => { if (o.u > 0 && life(o.u).fuse > 0) return; if (o.tx) gl.deleteTexture(o.tx); const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, b); [['WRAP_S', 'CLAMP_TO_EDGE'], ['WRAP_T', 'CLAMP_TO_EDGE'], ['MAG_FILTER', 'LINEAR'], ['MIN_FILTER', 'LINEAR']].forEach(([a, c]) => gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${a}`], gl[c])); o.tx = t; o.old = 0; };
  /* a film already seen hands over the frame it stopped at; a still is prepared aside. Neither can keep the rest waiting */
  if (!still) { try { keep(v); } catch { o.bad = 1; } return; }
  loading = 1; let gone = 0; const free = setTimeout(() => { gone = 1; o.bad = 1; loading = 0; }, 1500);
  createImageBitmap(still, { resizeWidth: w, resizeHeight: h, resizeQuality: 'high' }).then(b => { if (!gone) keep(b); b.close?.(); }).catch(() => { o.bad = 1; }).finally(() => { clearTimeout(free); if (!gone) loading = 0; });
} }; if (gl) setInterval(stage, 90);
const findWork = () => { $$('.vs,.rframe,.mg-f').forEach(el => { if (el.closest('.pp')) return; let o = wv.get(el); if (!o) { o = { el, u: reduce ? 1 : 0, w: 0, h: 0 }; if (!reduce) { el.style.setProperty('--op', 0); hold(el, true); } wv.set(el, o); if (!el.dataset.tint) sample(el, performance.now()); } }); wv.forEach((o, el) => { if (!el.isConnected) { if (o.gb) WB.free(o.gb); if (o.tx) gl.deleteTexture(o.tx); wv.delete(el); } }); };
let GAP = 26;
let wLast = 0;
const weaves = now => { const dt = now - wLast; wLast = now; GAP = W < 760 ? 16 : 26;
  wv.forEach(o => {
    const el = o.el, r = box(el); if (!r.width && !reduce && o.u) { o.u = 0; el.style.setProperty('--op', 0); } if (!r.width || r.bottom < -40 || r.top > innerHeight + 40) return; const w = LITE ? Math.round(r.width) : el.offsetWidth, h = LITE ? Math.round(r.height) : el.offsetHeight, s = W < 760 ? 11 : 14;
    if (w !== o.w || h !== o.h) { o.w = w; o.h = h; o.off = 0; const nx = Math.round((w + GAP * 2) / s), ny = Math.round((h + GAP * 2) / s), sx = (w + GAP * 2) / nx, sy = (h + GAP * 2) / ny; o.g = [sx, sy]; o.c = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = (i + .5) * sx - GAP, y = (j + .5) * sy - GAP, z = Math.abs(Math.sin((i * 41 + j * 289) * 12.9898) * 43758.5453) % 1; o.c.push({ x, y, z, e: Math.min(x, y, w - x, h - y), d: clamp(Math.hypot(x - w / 2, y - h / 2) / Math.hypot(w, h) * 1.5 + z * .25) }); } }
    { const u0 = o.u; let k = arrive(el, r); if (k > 0) { k = Math.min(k, u0 + fdt / .9); /* if the picture is not here yet the dots wait for it, instead of skipping the fusion */ const need = !el.dataset.tint && (!o.tx || o.old) && !o.bad; if (need && k > .54 && u0 <= .54) { o.late = (o.late || 0) + fdt; if (o.late < (o.old ? .3 : 1.2)) k = Math.max(u0, .54); } else if (!need) o.late = 0; }
      o.u = k; if (o.u !== u0) { if (k >= 1) letgo(el); else if (k <= 0) { el.set$ = 0; hold(el, true); o.gd = false; }  const f = life(o.u).fuse, q = el.dataset.tint ? ez((o.u - .88) / .12) : o.tx ? (o.u >= .95 ? 1 : 0) : ez((f - .1) / .8); if (q !== o.q) { o.q = q; el.style.setProperty('--op', q); } } }
    const done = o.u >= 1 || o.u <= 0; if (done) { if (o.u >= 1) o.old = 1; o.late = 0; o.off = 1; return; } o.off = 0;
    const tint = el.dataset.tint, smp = tint || (o.gb && o.gd && o.gw === o.c) ? null : sample(el, now), D = smp && smp.d; if (!o.gb || o.gw !== o.c || (!o.gd && D)) { o.gw = o.c; strew(o, tint, D, smp); }
    const { up, dot, fuse } = life(o.u), net = fuse > 0 && (o.tx || tint), out = net ? 1 - ez(fuse / (tint ? .6 : .16)) : 1 - ez((o.u - .82) / .18); if (net) melt(o.tx, tint ? BASE[tint] : null, r, w, h, o.g, fuse, s); if (out > 0) WB.draw(o.gb, { O: [r.left, r.top, s, 0], K: [up, dot, tint ? fuse : 0, out] });
  });
};
/* every brush makes one stroke out of sight while the page loads, so none of them has to be prepared in the middle of a scroll */
const warm = () => { if (!gl) return; const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  melt(t, null, { left: 0, top: 0 }, 4, 4, [11, 11], .5, 11); const one = (B, d, v) => { const c = B.load(new Float32Array(d)); B.draw(c, v); B.free(c); }, z = [0, 0, 1, 1], k = [1, 0, 1, 0], C = [0, 0, 0, 1];
  one(LB, [1, 1, 1, .5], { O: z, K: k, C }); one(TB, [1, 1, 4, 1, .5], { O: z, K: k, C }); one(WB, [1, 1, .5, 0, 0, 0, 0, 0, 0], { O: z, K: k }); gl.deleteTexture(t); }; warm();
let moved$ = -9e9; addEventListener('scroll', () => { moved$ = performance.now(); }, { passive: true }); if (LITE) new ResizeObserver(() => { ep++; }).observe($('#main'));
const gather = () => { if (LITE && performance.now() - moved$ < 200) return; ep++; findWork(); collect(); }; if (gl) { gather(); setInterval(() => { gather(); const t = $('.th-big'); if (t && !$('.ln', t)) lines(t); }, 300); }

/* ================= the skills, in folders ================= */
const skst = $('#skst'), fpan = $('#fpan'), folds = $$('.fold', skst); let openF = -1;
const seat = () => { if (openF < 0) return; const n = getComputedStyle(skst).gridTemplateColumns.split(' ').length; const last = folds[Math.min(folds.length, (Math.floor(openF / n) + 1) * n) - 1]; if (last.nextElementSibling !== fpan) last.after(fpan); };
const pour = () => { const s = $('.fdr', folds[openF]).getBoundingClientRect(), x = s.left + s.width / 2, y = s.top + s.height * .45; $$('[data-it]', fpan).forEach((e, i) => { const b = e.getBoundingClientRect(); e.animate([{ transform: `translate(${x - b.left - b.width / 2}px,${y - b.top - b.height / 2}px) scale(.12)`, opacity: 0 }, { opacity: 1, offset: .35 }, { transform: 'none', opacity: 1 }], { duration: e.closest('.apps') ? 760 : 620, delay: 90 + i * (e.closest('.apps') ? 85 : 60), easing: e.closest('.apps') ? 'cubic-bezier(.25,1.35,.4,1)' : 'cubic-bezier(.2,.85,.25,1)', fill: 'backwards' }); }); };
const inside = s => `<div class="fhd"><h4 data-it>${esc(s.h)}</h4><p class="use" data-it>${s.chips.map(esc).join(', ')}</p></div>${s.tools ? `<ul class="apps" aria-label="Tools">${s.tools.map(k => `<li data-it>${APPS[k][1]}<span>${APPS[k][0]}</span></li>`).join('')}</ul>` : ''}<ul class="files">${s.rows.map(r => `<li data-it><i class="doc" aria-hidden="true"></i><b>${esc(r[0])}</b><p>${esc(r[1])}</p></li>`).join('')}</ul>`;
/* the first time a folder opens, its letters and icons have already been drawn once, out of sight */
const ICONS$ = Object.values(APPS).map(a => (a[1].match(/src="([^"]+)"/) || [])[1]).filter(Boolean).map(u => { const i = new Image(); i.src = u; return i; });
const unpack = () => { if (show.on || performance.now() - moved$ < 300) return setTimeout(unpack, 500); Promise.all(ICONS$.map(i => i.decode().catch(() => {}))).then(() => { const d = document.createElement('div'); d.setAttribute('aria-hidden', 'true'); d.inert = true; d.style.cssText = `position:fixed;left:0;top:0;width:${skst.clientWidth}px;height:100vh;overflow:hidden;opacity:.004;pointer-events:none;z-index:0`; $('#main').append(d); let n = 0; const next = () => { if (n >= SKILLS.length) return d.remove(); d.innerHTML = inside(SKILLS[n++]); setTimeout(next, 60); }; next(); }); };
setTimeout(unpack, 1500);
const setFold = i => {
  const tops = reduce ? null : folds.map(f => f.offsetTop), was = openF; openF = i === openF ? -1 : i; folds.forEach((f, n) => { f.classList.toggle('open', n === openF); f.setAttribute('aria-expanded', n === openF); }); if (!gl) still$();
  if (openF < 0) { fpan.classList.remove('on'); fpan.inert = true; return; }
  panes[openF].t = performance.now(); const s = SKILLS[openF], at = fpan.previousElementSibling; fpan.inert = false; $('.fin', fpan).innerHTML = inside(s);
  seat(); if (was < 0 || at !== fpan.previousElementSibling) { fpan.classList.remove('on'); void fpan.offsetHeight; } fpan.classList.add('on'); if (reduce) return; folds.forEach((f, n) => { const d = tops[n] - f.offsetTop; if (d) f.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.2,.8,.2,1)' }); }); pour();
  setTimeout(() => { if (openF < 0) return; const b = fpan.getBoundingClientRect(), t = folds[openF].getBoundingClientRect().top, over = b.bottom - innerHeight + 40; if (over > 0) scrollBy({ top: Math.min(over, t - 90), behavior: 'smooth' }); }, 480);
};
folds.forEach((f, i) => f.addEventListener('click', () => setFold(i)));
/* each folder is one flat drawing: the depth is worked out here, point by point, so the browser never has layers in space to put together */
const curve = (P, n = 7) => { const o = []; let x = 0, y = 0; P.forEach(q => { if (q.length === 2) o.push([x, y] = q); else { const [a, b, c, d] = q; for (let i = 1; i <= n; i++) { const t = i / n, k = 1 - t; o.push([k * k * x + 2 * k * t * a + t * t * c, k * k * y + 2 * k * t * b + t * t * d]); } x = c; y = d; } }); return o; };
const slab = (x, y, w, h, a, b) => curve([[x, y + b], [x, y, x + a, y], [x + w - a, y], [x + w, y, x + w, y + b], [x + w, y + h - b], [x + w, y + h, x + w - a, y + h], [x + a, y + h], [x, y + h, x, y + h - b]]);
const FB$ = curve([[0, 24], [0, 20], [0, 6, 14, 6], [60, 6], [67, 6, 72, 10.5], [80, 17.5], [84.5, 21, 91, 21], [186, 21], [200, 21, 200, 35], [200, 144.5], [200, 160, 181, 160], [19, 160], [0, 160, 0, 144.5]]), LID = slab(0, 0, 200, 122.4, 17, 14);
/* the three sheets: where they are, how far they come out under the pointer and when open, how they turn, their light */
const SHEET = [{ x: 20, y: 19.2, w: 148, h: 128, a: [-9, -22], t: [-1.5, -4], c: ['170,180,187,.6', '150,160,168,.1', '150,160,168,0'], s: [0, .4, .8] }, { x: 14, y: 24.8, w: 168, h: 122.4, a: [-5, -14], t: [1, 3], c: ['205,213,218,.75', '170,180,187,.12', '170,180,187,0'], s: [0, .4, .8] }, { x: 10, y: 30.4, w: 180, h: 116.8, a: [0, -6], t: [0, 0], c: ['246,249,250,.95', '214,222,227,.3', '190,200,207,.06'], s: [0, .26, 1] }];
SHEET.forEach(s => { s.p = slab(-s.w / 2, -s.h / 2, s.w, s.h, 8, 8); });
const drawFolder = g => {
  const c = g.c, k = g.w / 200, q = Math.min(devicePixelRatio || 1, 2), PX = 28, PT = 30, w = Math.round((200 + PX * 2) * k * q), h = Math.round((160 + PT + 14) * k * q), G = g.g; if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } G.setTransform(k * q, 0, 0, k * q, PX * k * q, PT * k * q); G.clearRect(-PX, -PT, 200 + PX * 2, 160 + PT + 14);
  const rx = g.rx * PI / 180, ry = g.ry * PI / 180, cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry), lean = ([x, y]) => { x -= 100; y -= 80; const z1 = -x * sy, Y = y * cx - z1 * sx, z = y * sx + z1 * cx, s = 980 / (980 - z); return [100 + x * cy * s, 80 + Y * s]; };
  const path = (P, f) => { G.beginPath(); P.forEach((p, i) => { const [x, y] = lean(f ? f(p) : p); i ? G.lineTo(x, y) : G.moveTo(x, y); }); G.closePath(); }, grad = (a, b, S) => { const [x0, y0] = lean(a), [x1, y1] = lean(b), o = G.createLinearGradient(x0, y0, x1, y1); S.forEach(([t, v]) => o.addColorStop(t, v)); return o; };
  path(FB$); G.fillStyle = grad([100, 6], [100, 160], [[0, 'rgba(207,218,225,.3)'], [.35, 'rgba(174,186,195,.14)'], [1, 'rgba(174,186,195,.08)']]); G.fill(); G.lineWidth = 1.4; G.strokeStyle = grad([0, 6], [200, 160], [[0, 'rgba(255,255,255,.75)'], [.4, 'rgba(255,255,255,.16)'], [1, 'rgba(255,255,255,.3)']]); G.stroke();
  const mix = (a, i) => a[0] * g.h * (1 - g.o) + a[1] * g.o;
  SHEET.forEach(s => { const X = s.x + s.w / 2, Y = s.y + s.h / 2 + mix(s.a) / 100 * s.h, t = mix(s.t) * PI / 180, C = Math.cos(t), N = Math.sin(t), f = ([x, y]) => [X + x * C - y * N, Y + x * N + y * C]; path(s.p, f); G.fillStyle = grad(f([0, -s.h / 2]), f([0, s.h / 2]), s.s.map((v, i) => [v, `rgba(${s.c[i]})`])); G.fill(); });
  const a = (24 * g.h * (1 - g.o) + 52 * g.o) * PI / 180, ca = Math.cos(a), sa = Math.sin(a), f = ([x, y]) => { const t = 122.4 - y, s = 860 / (860 - t * sa); return [100 + (x - 100) * s, 80 + (160 - t * ca - 80) * s]; }, L = lean(f([g.x * 200, g.y * 160 - 37.6])), glow = (R, S) => { const o = G.createRadialGradient(L[0], L[1], 0, L[0], L[1], R); S.forEach(([t, v]) => o.addColorStop(t, `rgba(255,255,255,${(v * g.a).toFixed(3)})`)); return o; };
  path(LID, f); G.fillStyle = grad(f([100, 0]), f([100, 122.4]), [[0, '#a9b2b7'], [.09, '#7b858b'], [.22, '#596268'], [.42, '#3f474c'], [.66, '#2f363a'], [.84, '#2c3337'], [1, '#3a4145']]); G.fill(); if (g.a > .01) { G.fillStyle = glow(108, [[0, .17], [1, 0]]); G.fill(); }
  G.lineWidth = 1.7; G.strokeStyle = grad(f([0, 0]), f([200, 122.4]), [[0, '#f4f6f7'], [.28, '#8d969b'], [.55, '#50585d'], [.8, '#7d868b'], [1, '#c3cacd']]); G.stroke(); if (g.a > .01) { G.strokeStyle = glow(80, [[0, 1], [.35, .6], [1, 0]]); G.stroke(); }
};
const lamp = { x: 0, y: 0, on: 0 }, panes = folds.map(f => { const c = $('canvas', f); return { f, d: $('.fdr', f), c, g: c.getContext('2d'), x: .1, y: 0, a: 0, rx: 0, ry: 0, h: 0, o: 0, over: 0, w: 0, t: -9e9, was: '' }; });
panes.forEach(g => { g.f.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') g.over = 1; }); g.f.addEventListener('pointerleave', () => { g.over = 0; }); });
if (!coarse) { addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; lamp.x = e.clientX; lamp.y = e.clientY; lamp.on = 1; }, { passive: true }); document.documentElement.addEventListener('pointerleave', () => { lamp.on = 0; }); }
/* one light for all of them: each edge shines on the side that faces the pointer, and the folder under it leans a little */
const paintFolder = g => { const key = [g.x, g.y, g.a, g.h, g.o].map(v => v.toFixed(3)) + g.rx.toFixed(2) + '|' + g.ry.toFixed(2) + '|' + g.w; if (key !== g.was) { g.was = key; drawFolder(g); } };
const shine = now => {
  const s = box(skst); if (s.top > H || s.bottom < 0) return; const hand = coarse && tilt$.on, X = hand ? eye.x : lamp.x, Y = hand ? eye.y : lamp.y, k = 1 - Math.exp(-fdt * 9), k2 = 1 - Math.exp(-fdt * 8), to = (v, t, q) => Math.abs(t - v) < .002 ? t : v + (t - v) * q;
  panes.forEach((g, i) => { const b = LITE ? box(g.f) : g.f.getBoundingClientRect(), open = i === openF ? 1 : 0; g.w = g.d.offsetWidth; const h = g.w * .8, u = (X - b.left) / b.width, v = (Y - b.top) / h, inside = g.over && lamp.on; let a = 0, tx = u, ty = v;
    if (coarse) { const t = (now - g.t) / 1000; if (t < 1) { a = Math.sin(t * PI); g.x = -.3 + 1.6 * t; g.y = .25; g.a = a; tx = g.x; ty = g.y; } else if (hand) a = .8; }
    else if (lamp.on) a = clamp(1 - Math.hypot(Math.max(0, -u, u - 1) * b.width, Math.max(0, -v, v - 1) * h) / (b.width * 1.5));
    g.x = to(g.x, clamp(tx, -.3, 1.3), k); g.y = to(g.y, clamp(ty, -.3, 1.3), k); g.a = to(g.a, a, k); g.ry = to(g.ry, inside ? (clamp(u) - .5) * 15 : 0, k); g.rx = to(g.rx, inside ? (.5 - clamp(v)) * 11 : 0, k); g.h = to(g.h, inside || g.f.matches(':focus-visible') ? 1 : 0, k2); g.o = to(g.o, open, k2); paintFolder(g); });
};
/* where nothing moves by itself, they are drawn at once */
const still$ = () => panes.forEach((g, i) => { g.w = g.d.offsetWidth; if (!g.w) return; if (!gl) { g.o = i === openF ? 1 : 0; g.h = 0; } paintFolder(g); }); still$(); addEventListener('resize', still$);
/* the tools can be picked up and thrown. They push each other out of the way, and always find their way home */
const toys = { L: [], raf: 0, last: 0 };
const toyStep = now => {
  const dt = Math.min(.03, (now - toys.last) / 1000); toys.last = now; let busy = 0; const P = toys.L;
  P.forEach(o => { if (o.held) { busy = 1; return; } const air = clamp((now - o.free) / 700), K = 95 * air * air, D = 1.2 + 8 * air; o.vx += (-o.x * K - o.vx * D) * dt; o.vy += (-o.y * K - o.vy * D) * dt; o.x += o.vx * dt; o.y += o.vy * dt;
    const lo = 6 - o.hx, hi = W - 52 - o.hx; if (o.x < lo) { o.x = lo; o.vx = Math.abs(o.vx) * .7; } else if (o.x > hi) { o.x = hi; o.vx = -Math.abs(o.vx) * .7; } });
  P.forEach((a, i) => { for (let j = i + 1; j < P.length; j++) { const b = P[j], dx = b.hx + b.x - a.hx - a.x, dy = b.hy + b.y - a.hy - a.y, d = Math.hypot(dx, dy) || 1, m = 52 - d; if (m <= 0) continue; const f = m * 9, x = dx / d, y = dy / d; if (!a.held) { a.vx -= x * f; a.vy -= y * f; a.x -= x * m * .5; a.y -= y * m * .5; } if (!b.held) { b.vx += x * f; b.vy += y * f; b.x += x * m * .5; b.y += y * m * .5; } } });
  P.forEach(o => { if (!o.held && Math.abs(o.x) + Math.abs(o.y) < .3 && Math.hypot(o.vx, o.vy) < 6 && now - o.free > 700) { o.x = o.y = o.vx = o.vy = 0; } else busy = 1; o.e.style.transform = o.x || o.y || o.held ? `translate(${o.x.toFixed(1)}px,${o.y.toFixed(1)}px) rotate(${clamp(o.x * .12 + o.vx * .01, -28, 28).toFixed(1)}deg) scale(${o.held ? 1.14 : 1})` : ''; });
  toys.raf = busy ? requestAnimationFrame(toyStep) : 0;
};
const wake = () => { if (!toys.raf) { toys.last = performance.now(); toys.raf = requestAnimationFrame(toyStep); } };
fpan.addEventListener('dragstart', e => e.preventDefault());
fpan.addEventListener('pointerdown', e => {
  const t = e.target.closest('.apps li>:first-child'); if (!t || reduce || e.button) return; const all = $$('.apps li>:first-child', fpan);
  if (toys.L.length !== all.length || toys.L.some((o, i) => o.e !== all[i])) toys.L = all.map(x => ({ e: x, x: 0, y: 0, vx: 0, vy: 0, held: 0, free: -9e9 })); toys.L.forEach(o => { const b = o.e.parentElement.getBoundingClientRect(); o.hx = b.left; o.hy = b.top; });
  const o = toys.L.find(o => o.e === t), sx = e.clientX - o.x, sy0 = e.clientY - o.y; o.held = 1; o.vx = o.vy = 0; let lt = e.timeStamp; t.classList.add('up'); try { t.setPointerCapture(e.pointerId); } catch {} wake();
  const mv = q => { if (q.pointerId !== e.pointerId) return; const x = q.clientX - sx, y = q.clientY - sy0, dt = Math.max(8, q.timeStamp - lt) / 1000; lt = q.timeStamp; o.vx += ((x - o.x) / dt - o.vx) * .5; o.vy += ((y - o.y) / dt - o.vy) * .5; o.x = x; o.y = y; },
    up = q => { if (q.pointerId !== e.pointerId) return; o.held = 0; o.free = performance.now(); if (q.timeStamp - lt > 90) o.vx = o.vy = 0; const v = Math.hypot(o.vx, o.vy), c = v > 1500 ? 1500 / v : 1; o.vx *= c; o.vy *= c; t.classList.remove('up'); ['pointermove', 'pointerup', 'pointercancel'].forEach((n, i) => t.removeEventListener(n, i ? up : mv)); wake(); };
  t.addEventListener('pointermove', mv); t.addEventListener('pointerup', up); t.addEventListener('pointercancel', up);
});


addEventListener('pointermove', e => { eye.tx = e.clientX; eye.ty = e.clientY; eye.last = performance.now(); }, { passive: true });
addEventListener('pointerdown', e => { eye.tx = e.clientX; eye.ty = e.clientY; eye.last = performance.now(); }, { passive: true });

/* ================= the voice ================= */
const line = $('#line'), words$ = $('p', line), mouth = $('#mouth'); let speak = 0, tk = 0, hideT = 0, lastSay = -9e9; let now$ = ''; const said = new Set();
const hush = () => { tk++; now$ = ''; clearTimeout(hideT); line.classList.remove('on'); speak = 0; mouth.style.setProperty('--s', 0); };
const say = async (key, txt, act, force) => {
  if (document.body.classList.contains('show') || said.has(key) || menu.classList.contains('open') || (!force && performance.now() - lastSay < 2200)) return; said.add(key); lastSay = performance.now(); clearTimeout(hideT); const me = ++tk; now$ = key; words$.textContent = ''; line.classList.add('on');
  const t = document.createElement('span'); t.setAttribute('aria-hidden', 'true'); const full = document.createElement('span'); full.className = 'sr'; full.textContent = txt; words$.append(full, t);
  for (const w of txt.split(' ')) { t.textContent += (t.textContent ? ' ' : '') + w; speak = 1; if (!reduce) await wait(46 + w.length * 13 + (/[.,?]$/.test(w) ? 170 : 0)); if (me !== tk) return; }
  speak = 0; if (act) { const b = document.createElement('button'); b.textContent = act[0]; b.addEventListener('click', () => { act[1](); hush(); }); words$.append(b); }
  hideT = setTimeout(() => { if (me === tk) hush(); }, (act ? 6500 : 3400) + txt.length * 28);
};
setInterval(() => { $$('i', mouth).forEach(i => i.style.setProperty('--s', speak ? Math.random() : 0)); }, 95);
/* ask it: a tap always gets an answer about what is on screen; a tap while it talks closes it */
const asked = {};
mouth.addEventListener('click', () => { if (line.classList.contains('on')) return hush(); const id = cur, L = TIPS[id] || TIPS.inicio, n = asked[id] = ((asked[id] ?? -1) + 1) % L.length; said.delete('ask'); say('ask', ...[L[n][0], L[n][1] || null, 1]); });
let why = '';
const tap = coarse ? 'Tap' : 'Click';
const TIPS = {
  inicio: [['Short on time? Start with the most watched film.', ['Take me', () => go('numero')]], [`${tap} any underlined word and I’ll take you there.`]],
  'quien-soy': [[coarse ? 'Touch the portrait. It follows you.' : 'Move your cursor over the portrait. It follows you.']],
  habilidades: [['Open a folder to see what’s inside.', ['Open one', () => { if (openF < 0) setFold(0); }]]],
  clips: [['Keep scrolling and the hour gets cut down.'], ['Want to skip to the clips?', ['Show me', () => go('ent')]]],
  ent: [['Scroll down for the real cut list, in Premiere.'], ['Next one is about your job.', ['The Economist', () => go('news')]]],
  news: [['Next one is about getting back up.', ['Huberman Lab', () => go('sport')]]],
  sport: [['Next one is slower.', ['Service95', () => go('books')]]],
  books: [['Next one is darker.', ['LADbible Stories', () => go('psicologia')]]],
  psicologia: [[`${tap} a moment on the list to jump to it.`]],
  numero: [['Want to watch it?', ['La Polar', () => go('polar')]]],
  cronicas: [['Pick a film. Its chapters are under the picture.']],
  motion: [[`${tap} the name in the middle to open its film.`], ['Slide across the timeline to scrub it.']],
  carruseles: [['Brands that would never share a client.'], [`${tap} a step under the reel to jump to it.`]],
  fuentes: [['This is why the work doesn’t age.', ['Contact', () => go('contact')]]],
  contact: [['Rather not write? Ruth can contact you.', ['Leave your details', () => setAsk(true)]], ['One tap copies the email.', ['Copy it', () => $('#copyMail').click()]]],
};
const LINES = Object.fromEntries(Object.keys(TIPS).filter(k => k !== 'inicio').map(k => [k, () => TIPS[k][0]]));
/* it notices what you do */
const played = new Set(), t0 = Date.now(); let heard = false;
document.addEventListener('play', e => { const v = e.target, b = v.closest && v.closest('.vs'); if (!b) return; played.add(b.dataset.src); if (b.classList.contains('auto') && !heard) setTimeout(() => { if (!v.paused && b.classList.contains('auto')) say('sound', 'It’s better with sound.', ['Turn it on', () => $('.tap', b)?.click()]); }, 3200); }, true);
document.addEventListener('volumechange', e => { const v = e.target; if (!v.closest?.('.vs') || v.muted || heard) return; heard = true; say('heard', 'There it is. Listen to where the cuts land.', null, 1); }, true);
document.addEventListener('ended', e => { if (e.target.closest?.('.vs')) say('ended', 'You watched it to the end. Thank you.', null, 1); }, true);
document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - t0 > 20000) say('return', 'You came back. I kept your place.', null, 1); });
document.addEventListener('pointerdown', e => { if (e.target.closest?.('.view')) say('cut', 'That’s the real cut list. Go on, drag it.', null, 1); });
const recap = () => { const s = Math.round((Date.now() - t0) / 1000), n = played.size, m = Math.floor(s / 60), t = m ? `${m} minute${m > 1 ? 's' : ''}` : `${s} seconds`; $('#stay').textContent = s < 45 ? `You got here in ${t}. Thanks for stopping by.` : `You stayed ${t}${n ? ` and watched ${n} video${n > 1 ? 's' : ''}` : ''}. Thanks for staying.`; };

/* ================= scroll ================= */
const clock = $('#clock');
/* big letters carry air on their left: take it out so every line starts on the same margin */
const ink = (() => { const g = document.createElement('canvas').getContext('2d'); return (e, s) => { const f = getComputedStyle(e); g.font = `${f.fontWeight} ${f.fontSize} ${f.fontFamily}`; return g.measureText(s); }; })();
const LEAD$ = new Map(), begin = (e, s) => { const f = getComputedStyle(e), k = s + f.fontWeight + f.fontFamily; if (!LEAD$.has(k)) { const c = document.createElement('canvas'); c.width = 320; c.height = 320; const g = c.getContext('2d', { willReadFrequently: true }); g.font = `${f.fontWeight} 200px ${f.fontFamily}`; g.fillText(s, 60, 230); const d = g.getImageData(0, 0, 320, 320).data; let x = 0; out: for (; x < 320; x++) for (let y = 0; y < 320; y++) if (d[(y * 320 + x) * 4 + 3] > 120) break out; LEAD$.set(k, x < 320 ? (60 - x) / 200 : 0); } return LEAD$.get(k) * parseFloat(f.fontSize); };
const lead = (e, s) => +(s === 't' ? parseFloat(getComputedStyle(e).fontSize) * .006 : begin(e, s) * .82).toFixed(2);
/* every line of a heading, not just the first, starts on the margin */
const lines = e => {
  const txt = e.dataset.t || (e.dataset.t = e.textContent.trim()); e.textContent = txt; const n = e.firstChild; if (!n) return; const R = document.createRange(), L = []; let y = -1e9, at = 0;
  for (const w of txt.split(' ')) { R.setStart(n, at); R.setEnd(n, at + 1); const t = R.getBoundingClientRect().top; if (t > y + 8) { L.push([]); y = t; } L[L.length - 1].push(w); at += w.length + 1; }
  e.replaceChildren(...L.map((l, i) => { const s = document.createElement('span'); s.className = 'ln'; s.textContent = l.join(' ') + (i < L.length - 1 ? ' ' : ''); s.style.marginLeft = lead(e, l[0][0]) + 'px'; return s; }));
};
const align = () => { { const d = $('.digits'); d.style.fontSize = '200px'; const t = ink(d, '10,476'); d.style.fontSize = 200 * d.parentElement.clientWidth / (d.scrollWidth || t.width) + 'px'; const r = document.createRange(); r.selectNodeContents(d); const w = r.getBoundingClientRect().width, c = d.offsetWidth; d.style.fontSize = parseFloat(d.style.fontSize) * c / w * 1.0 + 'px'; } $$('#inicio h1,.loop h2,#clock,.digits').forEach(e => { const s = e.textContent.trim()[0]; if (s) e.style.marginLeft = lead(e, s) + 'px'; }); $$('.hd,.spk,.name h2,.big,.me .one,.me h2,.bye h2,.cut-hd h3,.reel-hd h3,.mg h3,.th-big').forEach(e => { if (!e.closest('.loop')) lines(e); }); };
let urlT = 0, ready = false, ly = scrollY, lt0 = performance.now(), fast = 0;
const onScroll = () => {
  sy = scrollY; const V = VH(), now = performance.now(), dy = scrollY - ly, dt = Math.max(16, now - lt0); ly = scrollY; lt0 = now; fast = Math.abs(dy) / dt * 1000 / V > 5 && !busy ? fast + dt : 0; if (fast > 700) say('fast', 'In a hurry? I can take you to the most watched one.', ['Take me', () => go('numero')], 1);
  let s = SECS[0]; SECS.forEach(x => { if (box(x).top < V * .5) s = x; }); if (s.id !== cur || !ready) { if (ready && line.classList.contains('on') && now$ !== 'hi') hush(); cur = s.id; if (ready) { clearTimeout(urlT); urlT = setTimeout(() => history.replaceState(null, '', '#' + cur), LITE ? 260 : 0); } const nav = cur === 'numero' ? 'cronicas' : cur === 'fuentes' ? 'carruseles' : cur; $$('#rail a').forEach(a => a.toggleAttribute('aria-current', a.hash === '#' + nav)); if (cur === 'contact') recap(); const l = LINES[cur] && LINES[cur](); if (l && ready) { const at = cur; setTimeout(() => { if (cur === at) say('s-' + at, ...l); }, 500); } }
};
let tick = 0; addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; onScroll(); }); }, { passive: true });

/* ================= getting around ================= */
var busy = false; const mainEl = $('#main');
const land = id => { const film = FILMS.some(f => f.id === id); if (film) showFilm(id); const s = document.getElementById(film ? 'thpick' : id); if (!s) return; const to = CASEID.includes(id) ? $('.name', s) : s; if (id === 'clips') { scrollTo({ top: s.getBoundingClientRect().top + scrollY, behavior: 'instant' }); return onScroll(); } scrollTo({ top: id === 'inicio' ? 0 : Math.max(0, to.getBoundingClientRect().top + scrollY - (film || id.startsWith('mg-') ? 84 : H * .2) + (to === s && !film ? parseFloat(getComputedStyle(s).paddingTop) : 0)), behavior: 'instant' }); onScroll(); };
const go = async id => { if (busy) return; if (reduce) return land(id); hush(); busy = true; mainEl.classList.add('gone'); await wait(360); land(id); await wait(160); busy = false; mainEl.classList.remove('gone'); };
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); openMenu(false); if (a.dataset.why) why = a.dataset.why; go(a.hash.slice(1)); });
const menu = $('#menu'), menuBtn = $('#menuBtn'), peek = $('#peek');
const openMenu = o => { if (o === menu.classList.contains('open')) return; if (o) hush(); menu.classList.toggle('open', o); menu.classList.remove('pk'); document.body.style.overflow = o ? 'hidden' : ''; peek.classList.remove('on'); (o ? $('#menuX') : menuBtn).focus({ preventScroll: true }); };
menuBtn.addEventListener('click', () => openMenu(true)); $('#menuX').addEventListener('click', () => openMenu(false));
$$('#nav a').forEach(a => {
  const ks = a.dataset.peek ? a.dataset.peek.split(',') : []; if (!ks.length) return; const pos = e => { peek.style.left = innerWidth - peek.offsetWidth - Math.max(30, innerWidth * .06) + 'px'; peek.style.top = clamp(e.clientY, 150, innerHeight - 150) + 'px'; };
  a.addEventListener('mouseenter', e => { peek.className = /^(polar|santander|ia-)/.test(ks[0]) ? 'wide' : ''; peek.innerHTML = ks.map(k => `<video muted loop playsinline autoplay poster="posters/${k}.jpg" src="media/${k}.mp4#t=2"></video>`).join(''); $$('video', peek).forEach(v => { v.muted = true; v.play().catch(() => {}); }); pos(e); menu.classList.add('pk'); requestAnimationFrame(() => peek.classList.add('on')); });
  a.addEventListener('mousemove', pos); a.addEventListener('mouseleave', () => { peek.classList.remove('on'); menu.classList.remove('pk'); $$('video', peek).forEach(v => v.pause()); });
});
addEventListener('keydown', e => {
  if (/input|textarea|select/i.test(e.target.tagName)) return; if (e.key === 'Escape') return openMenu(false);
  if (menu.classList.contains('open')) { if (e.key === 'Tab') { const f = [$('#menuX'), ...$$('#nav a')], i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); } return; }
  const i = SECS.findIndex(s => s.id === cur), to = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : -1; if (SECS[to]) { e.preventDefault(); go(SECS[to].id); }
});
$('#copyMail').addEventListener('click', () => { copy('magaa.sitkewich@gmail.com'); say('copied', 'Copied. It’s ready to paste.', null, 1); });

/* for those who would rather be written to: three fields, and Ruth takes it from there */
const askB = $('#askB'), askP = $('#askP'), askF = $('#askF'), askS = $('#askS'), askD = $('#askD'), NOTE = askS.textContent;
const setAsk = on => {
  askB.setAttribute('aria-expanded', on); askP.inert = !on; askP.classList.toggle('on', on); askP.classList.remove('open'); if (!on) return;
  const shown = () => { if (askP.inert || askP.classList.contains('open')) return; askP.classList.add('open'); const over = askP.getBoundingClientRect().bottom - innerHeight + 40; if (over > 0) scrollBy({ top: Math.min(over, askB.getBoundingClientRect().top - 90), behavior: reduce ? 'auto' : 'smooth' }); if (!askF.hidden && matchMedia('(hover:hover)').matches) askF.elements.name.focus({ preventScroll: true }); };
  askP.addEventListener('transitionend', e => { if (e.target === askP) shown(); }); setTimeout(shown, 2500);
};
askB.addEventListener('click', () => setAsk(askP.inert));
const isMail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), isTel = v => /^[+()\d\s.\/-]+$/.test(v) && v.replace(/\D/g, '').length >= 7;
const note = (t, bad) => { askS.textContent = t; askS.classList.toggle('bad', !!bad); };
askF.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid')) { e.target.removeAttribute('aria-invalid'); note(NOTE); } });
askF.addEventListener('submit', async e => {
  e.preventDefault(); const F = askF.elements, val = k => F[k].value.trim(), btn = $('.btn', askF); if (btn.disabled) return;
  const bad = [['name', !val('name'), 'Tell me your name.'], ['contact', !isMail(val('contact')) && !isTel(val('contact')), 'Check your email or mobile, so I can reach you.'], ['idea', !val('idea'), 'Tell me a little about what you need.']].filter(x => x[1]);
  ['name', 'contact', 'idea'].forEach(k => F[k].removeAttribute('aria-invalid')); if (bad.length) { bad.forEach(b => F[b[0]].setAttribute('aria-invalid', 'true')); note(bad[0][2], 1); return F[bad[0][0]].focus(); }
  if (F._honey.value) return; btn.disabled = true; btn.textContent = 'Sending'; note('One moment.');
  const data = { name: val('name'), contact: val('contact'), idea: val('idea'), _subject: 'Portfolio: ' + val('name') + ' wants you to get in touch', _template: 'table' }; if (isMail(data.contact)) data._replyto = data.contact;
  const stop = new AbortController(), t = setTimeout(() => stop.abort(), 15000); let ok = false;
  try { const r = await fetch('https://formsubmit.co/ajax/magaa.sitkewich@gmail.com', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data), signal: stop.signal }); ok = r.ok && String((await r.json()).success) === 'true'; } catch {}
  clearTimeout(t); btn.disabled = false; btn.textContent = 'Contact me';
  if (ok) { askD.textContent = `Thank you, ${data.name}. I’ll contact you at ${data.contact}.`; askF.hidden = true; askD.hidden = false; askD.focus({ preventScroll: true }); return; }
  note('That didn’t go through. Your text is still here. ', 1); const a = document.createElement('a'); a.href = 'mailto:magaa.sitkewich@gmail.com?subject=' + encodeURIComponent('Please contact me') + '&body=' + encodeURIComponent(`${data.name}\n${data.contact}\n\n${data.idea}`); a.textContent = 'Send it from your email instead.'; askS.append(a);
});

/* the reels are as tall as what they hold, so they never scroll on their own */
{ const fit = f => { try { const d = f.contentDocument, b = d && d.body; if (!b || !f.offsetWidth || d.readyState !== 'complete') return; const h = Math.ceil(Math.max(...[...b.children].filter(x => !/SCRIPT|STYLE/.test(x.tagName)).map(x => x.getBoundingClientRect().bottom))); if (h > 200 && Math.abs(h - f.offsetHeight) > 1) { f.style.aspectRatio = 'auto'; f.style.height = h + 'px'; } } catch {} }, all = () => $$('.rframe iframe').forEach(fit); $$('.rframe iframe').forEach(f => f.addEventListener('load', () => { fit(f); setTimeout(() => fit(f), 700); })); let z = 0; addEventListener('resize', () => { clearTimeout(z); z = setTimeout(all, 200); }); }

/* ================= on a phone, the hand is the cursor: tilt it and the needles follow ================= */
const tilt$ = { on: 0, b0: null, g0: null, lean: 0, to: 0 };
const onTilt = e => {
  if (e.gamma === null || e.beta === null) return; const a = (screen.orientation && screen.orientation.angle) || 0; let g = e.gamma, b = e.beta; if (a === 90) [g, b] = [b, -g]; else if (a === 270) [g, b] = [-b, g];
  if (tilt$.b0 === null) { tilt$.b0 = b; tilt$.g0 = g; } if (Math.abs(b - tilt$.b0) > 70 || Math.abs(g - tilt$.g0) > 70) { tilt$.b0 = b; tilt$.g0 = g; }
  /* whatever way it is held becomes the resting position, little by little */
  tilt$.b0 += (b - tilt$.b0) * .006; tilt$.g0 += (g - tilt$.g0) * .004; const x = clamp((g - tilt$.g0) / 22, -1, 1), y = clamp((b - tilt$.b0) / 20, -1, 1);
  tilt$.on = 1; tilt$.to = x; eye.tx = W * (.5 + x * .52); eye.ty = H * (.5 + y * .4); eye.last = performance.now();
};
const canTilt = coarse && !reduce && isSecureContext && 'DeviceOrientationEvent' in window, askTilt = canTilt && typeof DeviceOrientationEvent.requestPermission === 'function';
const startTilt = async () => { try { if (askTilt && await DeviceOrientationEvent.requestPermission() !== 'granted') return; addEventListener('deviceorientation', onTilt, { passive: true }); } catch {} };
if (canTilt && !askTilt) startTilt();
const tiltTip = () => { if (!canTilt || cur !== 'inicio' || (!askTilt && !tilt$.on)) return; askTilt ? say('tilt', 'My needles can follow your hand.', ['Turn on tilt', () => { startTilt(); }], 1) : say('tilt', 'Tilt your phone. The needles follow.', null, 1); };

/* ================= start ================= */
let lw = innerWidth, lh = innerHeight; addEventListener('resize', () => { if (innerWidth === lw && (coarse || Math.abs(innerHeight - lh) < 120)) return; lw = innerWidth; lh = innerHeight; align(); build(); seat(); if (show.on) raise(); onScroll(); });
const first = location.hash.slice(1); history.scrollRestoration = 'manual';
Promise.race([document.fonts.load('900 100px Geologica', 'RUTH10,476.3K'), wait(2500)]).then(() => { align(); build(); if (first && first !== 'inicio') land(first); else scrollTo(0, 0); onScroll(); ready = true; if (gl && hx.length && (!first || first === 'inicio')) { raise(); show.on = 1; } else document.body.classList.remove('show'); requestAnimationFrame(frame); if (first && first !== 'inicio') { let mine = 1; ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(t => addEventListener(t, () => { mine = 0; }, { passive: true, once: true })); /* whoever has already moved on is not brought back */ const re = () => setTimeout(() => { if (mine) land(first); }, 60); document.readyState === 'complete' ? re() : addEventListener('load', re, { once: true }); } if (!show.on) setTimeout(() => say('hi', 'Hi, I’m Cue, your guide. Ruth designed me to show you around.', null, 1), 1300); $('#skip').addEventListener('click', wrapShow); addEventListener('keydown', e => { if (show.on && /^(Escape|Enter| )$/.test(e.key) && e.target === document.body) { e.preventDefault(); wrapShow(); } }); });
if (!gl) $('#inicio').insertAdjacentHTML('afterbegin', '<p style="position:absolute;left:var(--pad);top:14vh;font-weight:800;font-size:24vw;line-height:1;letter-spacing:-.05em">RUTH</p>');
addEventListener('popstate', () => { const h = location.hash.slice(1); if (h && h !== cur) land(h); });

/* a phone can only hold a few videos open: a clip that is far away gives its place, and comes back from its still */
if (LITE) { const io = new IntersectionObserver(es => es.forEach(e => { const el = e.target, v = $('video', el); if (!v) return;
  if (e.isIntersecting) { if (v.dataset.far) { v.src = v.dataset.far; delete v.dataset.far; const c = $('.cov', el); if (c) shown(v, () => c.remove()); } }
  else if (v.src && v.paused && el.dataset.poster) { v.dataset.far = v.src; if (!$('.cov', el)) { const c = new Image(); c.className = 'cov'; c.alt = ''; c.src = el.dataset.poster; v.after(c); } v.removeAttribute('src'); v.load(); } }), { rootMargin: '120% 0px' }); $$('.pair .vs,.psy .vs').forEach(x => io.observe(x)); }
}
