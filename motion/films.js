/* The motion films. Each one is a normal video (1080p, 60 fps) behind the small set of controls the page uses. */
(() => {
/* the still is a frame from the opening second, and the first play starts on that very frame */
const AT = { roam: 54, north: 66, apollo: 60, cloud: 30, arpanet: 60, bigtiny: 72 };
const FILM = { roam: [33.8, '#1E0410'], north: [25.2, '#F6EFE0'], apollo: [11.6, '#EADFC8'], cloud: [17.5, '#CFC6FF'], arpanet: [12, '#050301'], bigtiny: [23.8, '#07503F'] };
class MotionPiece extends HTMLElement {
  constructor() {
    super(); const r = this.attachShadow({ mode: 'open' });
    r.innerHTML = '<style>:host{display:block;position:relative;aspect-ratio:16/9;overflow:hidden;contain:content}video,img{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:cover}img{transition:opacity .2s linear}img.off{opacity:0}</style><video muted playsinline loop preload="none" disablepictureinpicture tabindex="-1"></video><img alt="">';
    this.v = r.querySelector('video'); this.v.muted = true; this.img = r.querySelector('img'); this.want = true; this.on = false; this.to = null; this.held = false; this.live = false;
  }
  get id_() { return this.getAttribute('piece') }
  get duration() { return this.v.duration || FILM[this.id_][0] }
  get currentTime() { return this.to ?? this.v.currentTime }
  set currentTime(t) { this.user = true; this.to = Math.max(0, Math.min(+t || 0, this.duration - .03)); this.load(); this.seek() }
  /* one jump at a time, always to the latest place asked for */
  seek() { const v = this.v; if (this.to === null || v.seeking || v.readyState < 1) return; if (Math.abs(v.currentTime - this.to) < .02) { this.to = null; if (this.user) this.show(); this.go(); return } v.currentTime = this.to }
  connectedCallback() {
    if (this.near) return; const p = this.id_; this.setAttribute('role', 'img'); this.style.background = FILM[p][1]; this.img.src = `posters/first/mg-${p}.jpg?2`;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) this.want = false;
    const v = this.v; v.addEventListener('loadedmetadata', () => this.seek()); v.addEventListener('seeked', () => this.seek());
    const show = this.show = () => { if (this.live || this.to !== null) return; this.live = true; this.img.classList.add('off') };
    v.addEventListener('playing', () => { if (this.live) return; v.requestVideoFrameCallback ? v.requestVideoFrameCallback(() => requestAnimationFrame(show)) : v.addEventListener('timeupdate', show, { once: true }) });
    this.near = new IntersectionObserver(e => { if (e[e.length - 1].isIntersecting) this.load() }, { rootMargin: '80% 0px' }); this.near.observe(this);
    new IntersectionObserver(e => { this.on = e[e.length - 1].isIntersecting; this.go() }, { threshold: .15 }).observe(this); document.addEventListener('visibilitychange', () => this.go());
  }
  load() { if (this.v.src) return; if (this.to === null) this.to = (AT[this.id_] + .5) / 60; this.v.preload = 'auto'; this.v.src = `media/motion/${innerWidth < 760 ? 'm/' : ''}${this.id_}.mp4` }
  go() { const v = this.v; if (this.on && this.want && !this.held && !document.hidden) { this.load(); if (v.paused && (this.live || this.to === null)) v.play().catch(() => {}) } else if (!v.paused) v.pause() }
  play() { this.want = true; this.go() }
  pause() { this.want = false; this.go() }
}
if (!customElements.get('motion-piece')) customElements.define('motion-piece', MotionPiece);
})();
