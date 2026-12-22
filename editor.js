/* Premiere Pro live-edit timeline + After Effects hook comp.
   Cuts and caption timings come from edit.js (measured frame by frame from each clip). */
window.makeEditor = ({ $, $$, esc, tc, mmss, FPS, slot, pauseOthers, DATA }) => {
  const EDIT = window.EDIT || {};
  const ease = { lin: x => x, out: x => 1 - (1 - x) ** 3, inout: x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2 };

  /* ================= PREMIERE ================= */
  const buildPP = (host, k, accent) => {
    const d = DATA[k.src] || { dur: 60, wave: [] }, E = EDIT[k.src] || { cuts: [], caps: [] }, D = d.dur;
    const P = t => (t / D * 100).toFixed(4) + '%';
    const segs = [0, ...E.cuts, D];
    const ev = [...E.cuts.map((t, i) => ({ t, h: `Cut · angle ${i + 2}` })), ...E.caps.map(c => ({ t: c[0], h: `Caption · “${c[2]}”` }))].sort((a, b) => a.t - b.t);
    let ruler = ''; for (let t = 0; t <= D; t += 1) ruler += `<i class="${t % 5 ? '' : 'm'}" style="left:${P(t)}"></i>${t % 5 === 0 ? `<span style="left:${P(t)}">${tc(t).slice(3, 8)}</span>` : ''}`;
    host.innerHTML = `
    <div class="pp">
      <div class="mon"><div class="bar"><span>Program: Sequence 01</span><b data-tc>00:00:00:00</b></div><div class="vs r916" data-src="media/seek/${k.src}.mp4" data-poster="posters/first/${k.src}.jpg?2"></div></div>
      <div class="seq">
        <div class="bar"><span>Sequence 01 · 1080×1920 · ${FPS} fps</span><span class="tool">Selection tool (V)</span><button class="zoom">Zoom to fit</button></div>
        <div class="tracks">
          <div class="lab"><div class="rl"></div><div>V3</div><div>V2</div><div>V1</div><div class="a1l">A1</div></div>
          <div class="view"><div class="lanes">
            <div class="lane rl">${ruler}</div>
            <div class="lane v3"><div class="blk" style="left:0;width:100%;background:${accent}"><b>fx</b> Hook_Title · After Effects comp</div></div>
            <div class="lane v2">${E.caps.map(c => `<div class="blk cap" data-a="${c[0]}" data-b="${c[1]}" style="left:${P(c[0])};width:calc(${P(c[1] - c[0])} - 1px)">${esc(c[2])}</div>`).join('')}</div>
            <div class="lane v1">${segs.slice(0, -1).map((a, i) => `<div class="blk seg" data-a="${a}" style="left:${P(a)};width:calc(${P(segs[i + 1] - a)} - 1px)">${esc(k.src)}.mp4 <em>${tc(segs[i + 1] - a).slice(6)}</em></div>`).join('')}<div class="raw"><span>Source · not cut yet</span></div></div>
            <div class="lane a1"><canvas></canvas></div>
            <i class="phd"></i>
          </div></div>
        </div>
        <div class="log"><div class="bar"><span>Edit history</span><span class="cnt"></span></div><ol></ol><p class="hint">Real cuts and captions, in real time.</p></div>
      </div>
    </div>`;
    const v = slot($('.vs', host)), view = $('.view', host), lanes = $('.lanes', host), phd = $('.phd', host), tcEl = $('[data-tc]', host), cv = $('canvas', host);
    const v3l = $('.v3 .blk', host), raw = $('.raw', host), caps = $$('.cap', host), sgs = $$('.seg', host), ol = $('ol', host), cnt = $('.cnt', host), tool = $('.tool', host), hint = $('.hint', host);
    let fit = false, last = -1, prevT = 0, iw = 0, vw = 0, pan = 0, drag = false, want = null;
    const zoomBtn = $('.zoom', host);
    const setW = () => { lanes.style.width = fit ? '100%' : Math.max(100, D / 14 * 100) + '%'; draw(); };
    const draw = () => {
      iw = lanes.offsetWidth; vw = view.clientWidth; const w = cv.clientWidth, h = cv.clientHeight, r = Math.min(devicePixelRatio || 1, 2); if (!w) return;
      cv.width = w * r; cv.height = h * r; const g = cv.getContext('2d'); g.scale(r, r); g.fillStyle = '#7ee2a4';
      const n = d.wave.length; for (let x = 0; x < w; x++) { const a = d.wave[Math.floor(x / w * n)] || 0, hh = Math.max(1, a * (h - 6)); g.fillRect(x, (h - hh) / 2, 1, hh); }
    };
    new ResizeObserver(draw).observe(cv);
    zoomBtn.addEventListener('click', () => { fit = !fit; zoomBtn.textContent = fit ? 'Follow playhead' : 'Zoom to fit'; setW(); sync(); });
    raw.style.right = 0; let flashT = 0;
    const sync = () => {
      const t = want ?? (v.currentTime || 0);
      phd.style.transform = `translateX(${t / D * iw}px)`; tcEl.textContent = tc(t);
      raw.style.left = P(t);
      sgs.forEach(s => s.classList.toggle('on', +s.dataset.a < t || t === 0 && +s.dataset.a === 0));
      caps.forEach(c => { const a = +c.dataset.a, b = +c.dataset.b; c.classList.toggle('on', a <= t); c.classList.toggle('cur', a <= t && t < b); });
      if (E.cuts.some(c => prevT < c && c <= t && t - prevT < 1)) { flashT = performance.now(); phd.classList.add('flash'); tool.textContent = 'Razor tool (C)'; }
      if (performance.now() - flashT > 450) { phd.classList.remove('flash'); tool.textContent = 'Selection tool (V)'; }
      prevT = t;
      const done = ev.filter(e => e.t <= t), n = done.length;
      if (n !== last) {
        last = n; cnt.textContent = `${n} edits`; hint.style.display = n ? 'none' : '';
        ol.innerHTML = done.slice(-6).map((e, i, a) => `<li class="${i === a.length - 1 ? 'new' : ''}"><span class="tc">${tc(e.t)}</span>${esc(e.h)}</li>`).join('');
      }
      if (!fit) { /* the view follows the playhead, except while a hand holds it */ if (!drag && !rested) { const to = Math.min(Math.max(t / D * iw - vw * .35, 0), iw - vw); pan += (to - pan) * (v.paused || Math.abs(to - pan) < .5 ? 1 : .08); } const x = pan; lanes.style.transform = `translateX(${-x}px)`; v3l.style.paddingLeft = x + 6 + 'px'; }
      else { lanes.style.transform = ''; v3l.style.paddingLeft = ''; }
    };
    let raf = 0; const loop = () => { sync(); if (!v.paused) raf = requestAnimationFrame(loop); };
    let rested = 0; v.addEventListener('play', () => { if (!drag) { rested = 0; want = null; } cancelAnimationFrame(raf); loop(); });
    v.addEventListener('pause', sync); v.addEventListener('loadedmetadata', sync);
    /* one jump at a time: the playhead goes with the hand, and the picture catches up with the latest place as soon as it can */
    let going = 0; const chase = () => { if (want === null || going && performance.now() - going < 700) return; if (Math.abs(v.currentTime - want) < .012) { if (!drag) want = null; return; } going = performance.now(); v.currentTime = want; };
    v.addEventListener('seeked', () => { going = 0; chase(); if (!drag && !v.seeking) sync(); });
    let px = 0, was = false, mv = 0;
    const place = () => { prevT = 1e9; want = Math.min(Math.max((px + (fit ? 0 : pan)) / iw * D, 0), D - .05); };
    const hold = () => { if (!drag) return; /* near an edge the sequence slides by itself */ if (!fit) { const e = Math.min(vw * .14, 60), d = px > vw - e ? (px - vw + e) / e : px < e ? (px - e) / e : 0; if (d) pan = Math.min(Math.max(pan + Math.max(-1.5, Math.min(1.5, d)) * 7, 0), Math.max(0, iw - vw)); } place(); sync(); chase(); mv = requestAnimationFrame(hold); };
    const seekTo = t => { rested = 1; want = Math.min(Math.max(t, 0), D - .05); prevT = 1e9; sync(); chase(); };
    let left = 0; view.addEventListener('pointerdown', e => { if (e.button) return; left = view.getBoundingClientRect().left; px = e.clientX - left; drag = true; rested = 1; was = !v.paused; if (was) v.pause(); view.setPointerCapture(e.pointerId); if (v.readyState < 1) v.load(); cancelAnimationFrame(mv); hold(); });
    view.addEventListener('pointermove', e => { if (drag) px = e.clientX - left; });
    const drop = () => { if (!drag) return; drag = false; cancelAnimationFrame(mv); chase(); sync(); if (was) v.play().catch(() => {}); };
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => view.addEventListener(n, drop));
    setW(); sync();
  };

  /* ================= AFTER EFFECTS ================= */
  const EMPH = { 'chd-1': ['tweets', 'kidnapped', 'divorce', 'keep', 'texts', 'italy', 'denied', 'reality', 'sucks'], 'chd-2': ['hated', 'olympian', 'positive', 'accountability', 'peeve'] };
  const kf = (t, v, e = 'out') => ({ t, v, e });
  const val = (keys, t) => {
    if (!keys.length) return null;
    if (t <= keys[0].t) return keys[0].v;
    for (let i = 1; i < keys.length; i++) if (t < keys[i].t) { const a = keys[i - 1], b = keys[i], x = (t - a.t) / (b.t - a.t); return a.v + (b.v - a.v) * ease[b.e](x); }
    return keys[keys.length - 1].v;
  };
  const tpl = k => {
    const s = k.src, title = k.title, kicker = (k.kicker || '').toUpperCase();
    if (s.startsWith('econ')) return {
      T: 3, clean: true, cls: 'econ', capsY: 73,
      html: `<div class="kick"><span>${esc(kicker)}</span></div><div class="box">${'<i></i>'.repeat(6)}<div class="ttl">${esc(title)}</div><b class="shine"></b></div>`,
      layers: [
        { n: 'KICKER', type: 'T', props: [{ n: 'Text › Animator 1 › Range Selector › End', u: '%', k: [kf(.8, 0, 'lin'), kf(1.05, 100, 'lin')] }] },
        { n: 'SHINE', type: '★', props: [{ n: 'Transform › Position X', u: '%', k: [kf(.7, -40, 'lin'), kf(1.1, 140, 'inout')] }] },
        { n: 'TITLE', type: 'T', props: [{ n: 'Transform › Position Y', u: 'px', k: [kf(.36, 60), kf(.62, 0)] }, { n: 'Transform › Opacity', u: '%', k: [kf(.36, 0), kf(.5, 100)] }] },
        { n: 'RED BOX · 6 slices', type: '★', props: [{ n: 'Slices › Offset', u: '%', k: [kf(0, 100), kf(.45, 0)] }] }
      ],
      apply: (root, V) => {
        const sp = $('.kick span', root); sp.style.clipPath = `inset(0 ${100 - V[0][0]}% 0 0)`;
        $('.shine', root).style.left = V[1][0] + '%';
        const tt = $('.ttl', root); tt.style.transform = `translateY(${V[2][0] / 6}%)`; tt.style.opacity = V[2][1] / 100;
        $$('.box i', root).forEach((el, i) => { const o = V[3][0] * (1 + i * .35) * (i % 2 ? -1 : 1); el.style.transform = `translateX(${o}%)`; });
      }
    };
    if (s.startsWith('s95')) return {
      T: 2.4, clean: false, cls: 's95', capsY: 75,
      html: `<div class="box"><div class="ttl">${esc(title)}</div></div>`,
      layers: [
        { n: 'TITLE', type: 'T', props: [{ n: 'Transform › Position Y', u: '%', k: [kf(.08, 110), kf(.3, 0)] }] },
        { n: 'WHITE BOX', type: '★', props: [{ n: 'Transform › Scale X', u: '%', k: [kf(0, 0), kf(.22, 100)] }] }
      ],
      apply: (root, V) => { $('.ttl', root).style.transform = `translateY(${V[0][0]}%)`; $('.box', root).style.transform = `scaleX(${V[1][0] / 100})`; }
    };
    return {
      T: 6, clean: false, cls: 'chd', capsY: 69,
      html: `<div class="box"><div class="ttl">${esc(title.toUpperCase())}</div></div>`,
      layers: [
        { n: 'TITLE', type: 'T', props: [{ n: 'Transform › Opacity', u: '%', k: [] , hold: 100 }] },
        { n: 'TITLE BOX', type: '★', props: [{ n: 'Contents › Size (sourceRectAtTime)', u: '', k: [], hold: 'expr' }] }
      ],
      apply: () => {}
    };
  };
  const capHTML = (s, src) => { const em = EMPH[src] || []; return esc(s).split(' ').map(w => em.some(e => w.toLowerCase().replace(/[^a-z]/g, '') === e) ? `<em>${w}</em>` : w).join(' '); };
  const buildAE = (host, k, accent) => {
    const C = tpl(k), E = EDIT[k.src] || { caps: [] }, T = C.T;
    const caps = E.caps.filter(c => c[0] < T);
    const layers = [...C.layers, { n: 'CAPTIONS', type: 'T', props: [{ n: 'Text › Source Text', u: '', hold: true, k: caps.map(c => ({ t: c[0], v: c[2] })) }] }];
    let ruler = ''; for (let t = 0; t <= T + 1e-6; t += .5) ruler += `<span style="left:${t / T * 100}%">${t.toFixed(1)}s</span>`;
    host.innerHTML = `
    <div class="ae">
      <div class="ae-view"><div class="bar"><span>Composition: Hook_Title</span><b data-tc>0:00:00:00</b></div>
        <div class="comp ${C.cls}" style="--acc:${accent}"><div class="bgp" style="background-image:url('posters/${k.src}.jpg')"></div><div class="gfx">${C.html}<div class="capl" style="top:${C.capsY}%"><span></span></div></div></div>
        <div class="ae-tr"><button class="play">❚❚</button><span>1080×1920 · ${FPS} fps · footage proxy blurred</span></div></div>
      <div class="ae-tl"><div class="bar"><span>Hook_Title · 0:00 – ${T.toFixed(1)}s</span><span>Graph: Easy Ease out</span></div>
        <div class="ae-grid"><div class="ae-rl"><div></div><div class="ticks">${ruler}</div></div>
        ${layers.map((L, li) => `<div class="ae-l"><div class="ln"><i>${li + 1}</i><b>${L.type}</b>${esc(L.n)}</div><div class="bar-l"></div></div>
          ${L.props.map((p, pi) => `<div class="ae-p" data-l="${li}" data-p="${pi}"><div class="pn">${esc(p.n)}<span class="pv"></span></div><div class="kt">${(p.k || []).map(q => `<i class="${p.hold ? 'hold' : ''}" style="left:${q.t / T * 100}%"></i>`).join('')}${!p.k.length ? `<span class="nok">no keyframes · ${p.hold === 'expr' ? 'expression' : 'static'}</span>` : ''}</div></div>`).join('')}`).join('')}
        <i class="ae-ph"></i></div>
      </div>
    </div>`;
    const comp = $('.comp', host), gfx = $('.gfx', host), capEl = $('.capl span', host), tcEl = $('[data-tc]', host), ph = $('.ae-ph', host), grid = $('.ae-grid', host), btn = $('.play', host);
    const pv = $$('.ae-p', host);
    const fitGfx = () => { gfx.style.setProperty('--u', comp.clientWidth / 100 + 'px'); };
    new ResizeObserver(fitGfx).observe(comp);
    let t = 0, playing = true, t0 = performance.now(), vis = false, raf = 0;
    const render = () => {
      const V = C.layers.map(L => L.props.map(p => p.k.length ? val(p.k, t) : p.hold));
      C.apply(gfx, V);
      const cur = caps.filter(c => c[0] <= t).pop(); capEl.innerHTML = cur && t < cur[1] ? capHTML(cur[2], k.src) : ''; capEl.style.display = capEl.innerHTML ? '' : 'none';
      pv.forEach(row => { const L = layers[+row.dataset.l], p = L.props[+row.dataset.p]; let x;
        if (p.hold === true) { const c = p.k.filter(q => q.t <= t).pop(); x = c ? `“${c.v}”` : '—'; }
        else if (!p.k.length) x = p.hold === 'expr' ? 'expr' : p.hold + p.u; else x = val(p.k, t).toFixed(1) + p.u;
        $('.pv', row).textContent = x; });
      tcEl.textContent = '0:' + tc(t).slice(3);
      ph.style.left = `calc(var(--lw) + (100% - var(--lw)) * ${t / T})`;
    };
    const loop = now => { if (playing) { t = ((now - t0) / 1000) % (T + .8); if (t > T) t = T; } render(); if (vis) raf = requestAnimationFrame(loop); };
    new IntersectionObserver(es => { vis = es[0].isIntersecting; cancelAnimationFrame(raf); if (vis) raf = requestAnimationFrame(loop); }).observe(host);
    btn.addEventListener('click', () => { playing = !playing; btn.textContent = playing ? '❚❚' : '▶'; if (playing) t0 = performance.now() - t * 1000; });
    let drag = false;
    const at = e => { const r = grid.getBoundingClientRect(), lw = parseFloat(getComputedStyle(grid).getPropertyValue('--lw')) || 0; return Math.min(Math.max((e.clientX - r.left - lw) / (r.width - lw), 0), 1) * T; };
    grid.addEventListener('pointerdown', e => { drag = true; grid.setPointerCapture(e.pointerId); playing = false; btn.textContent = '▶'; t = at(e); render(); });
    grid.addEventListener('pointermove', e => { if (drag) { t = at(e); render(); } });
    grid.addEventListener('pointerup', () => { drag = false; });
    fitGfx(); render();
  };
  return { buildPP, buildAE };
};
