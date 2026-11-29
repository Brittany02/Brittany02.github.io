/* ------------------------------------------------------------------
   Brittany Portfolio — application logic.

   Ported from the DCLogic component in "Brittany Portfolio.dc.html".
   The design file's runtime (support.js) needs React + ReactDOM, which
   the export never loads, so the component is rewritten here in plain
   DOM code. Behaviour is the same: six rooms, EN/ZH, day/night, drifting
   blobs, floating poppable bubbles, five hidden collectibles, and the
   project story overlay built from the data in projects.js.

   One fix: the original declared componentDidMount() twice, so the
   second declaration silently replaced the first and the blobs, decor
   and pointer parallax never started. Both bodies run here.
   ------------------------------------------------------------------ */
(() => {
  'use strict';

  /* Tunables, matching the design file's exposed props. */
  const CFG = {
    language: 'en',    // 'en' | 'zh'
    motionLevel: 6,    // 1–10
    nightMode: false
  };

  const THEME_DAY = {
    '--ink': '#4A3D57', '--dim': '#82758F', '--acc': '#C77FA6',
    '--glass': 'rgba(255,255,255,0.52)', '--edge': 'rgba(255,255,255,0.82)',
    '--sheet': 'rgba(255,250,252,0.72)', '--toggle-bg': 'rgba(255,255,255,0.6)',
    '--night-on': '0', '--blob-a': '.75', '--pill-active': 'rgba(255,255,255,0.85)'
  };
  const THEME_NIGHT = {
    '--ink': '#F1EAFF', '--dim': '#B5A9CC', '--acc': '#F0B8D2',
    '--glass': 'rgba(255,255,255,0.09)', '--edge': 'rgba(255,255,255,0.18)',
    '--sheet': 'rgba(20,16,40,0.78)', '--toggle-bg': 'rgba(255,255,255,0.14)',
    '--night-on': '1', '--blob-a': '.45', '--pill-active': 'rgba(255,255,255,0.18)'
  };

  const ROOMS = ['home', 'about', 'projects', 'photo', 'resume', 'contact'];
  const BUBBLE_FILL = ['#F4B8CE', '#A8DCC8', '#C3B4F0', '#FFD79A', '#B9DCEF'];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const state = { room: 'home', night: CFG.nightMode, lang: CFG.language, proj: null, stars: {}, prize: false };
  const motion = Math.max(1, Math.min(10, CFG.motionLevel));

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const decor = $('#decor'), blobs = $('#blobs'), stage = $('#stage');
  const modal = $('#modal'), modalInner = $('#modalInner');
  const prize = $('#prize'), lightbox = $('#lightbox'), lightboxImg = $('#lightboxImg');

  /* ================= theme, language, room highlight ================= */
  function applyTheme() {
    const t = state.night ? THEME_NIGHT : THEME_DAY;
    const r = document.documentElement;
    Object.keys(t).forEach((k) => r.style.setProperty(k, t[k]));

    const zh = state.lang === 'zh';
    r.style.setProperty('--en-d', zh ? 'none' : 'block');
    r.style.setProperty('--cn-d', zh ? 'block' : 'none');
    r.style.setProperty('--en-i', zh ? 'none' : 'inline');
    r.style.setProperty('--cn-i', zh ? 'inline' : 'none');
    r.style.setProperty('--en-f', zh ? 'none' : 'flex');
    r.style.setProperty('--cn-f', zh ? 'flex' : 'none');
    r.lang = zh ? 'zh' : 'en';

    $('#langBtn').textContent = zh ? 'EN' : '中文';
    $('#nightBtn').textContent = state.night ? '☾' : '☀';

    $$('.bubmeter i').forEach((n, i) => {
      n.style.background = state.stars['s' + (i + 1)] ? BUBBLE_FILL[i] : 'transparent';
    });
    $$('.navbtn').forEach((b) => {
      if (b.dataset.room === state.room) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
  }

  /* ================= slots (replaces <image-slot>) ================= */
  function fillSlot(node) {
    const id = node.dataset.slot;
    const src = (typeof SLOTS === 'object' && SLOTS[id]) || '';
    const hint = node.dataset.hint || '';
    node.classList.add('slot');
    if (src) {
      node.classList.add('filled');
      node.innerHTML = '<img src="' + esc(src) + '" alt="' + esc(hint) + '" loading="lazy">';
    } else {
      node.classList.remove('filled');
      node.textContent = hint;
    }
  }
  const fillSlots = (root) => $$('[data-slot]', root).forEach(fillSlot);

  /* ================= rooms ================= */
  function go(room) {
    if (room === state.room) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    stage.classList.add('fade');
    setTimeout(() => {
      window.scrollTo(0, 0);
      state.room = room;
      ROOMS.forEach((n) => $('#room-' + n).classList.toggle('active', n === room));
      stage.classList.remove('fade');
      applyTheme();
      if (history.replaceState) history.replaceState(null, '', '#' + room);
    }, 260);
  }

  /* ================= drifting blobs + floating bubbles ================= */
  function buildBlobs() {
    if (!blobs) return;
    blobs.innerHTML = '';
    const colors = ['#FFC6DE', '#FFE9AE', '#B8EFD3', '#BFDDFF', '#D9C9FF', '#FFD2B0'];
    const n = Math.round(4 + motion * 0.5);
    for (let i = 0; i < n; i++) {
      const d = document.createElement('div');
      const size = 26 + Math.random() * 26;
      d.style.cssText = 'position:absolute;border-radius:50%;mix-blend-mode:multiply;' +
        'width:' + size + 'vw;height:' + size + 'vw;' +
        'left:' + (Math.random() * 90 - 5) + '%;top:' + (Math.random() * 90 - 5) + '%;' +
        'background:' + colors[i % colors.length] + ';opacity:.5;' +
        'animation:om-blob ' + (26 + Math.random() * 22) + 's ease-in-out ' + (-Math.random() * 20) + 's infinite';
      blobs.appendChild(d);
    }
  }

  function buildDecor() {
    if (!decor) return;
    decor.innerHTML = '';
    const bubbleCount = Math.round(4 + motion * 2.2);
    for (let i = 0; i < bubbleCount; i++) {
      const wrap = document.createElement('div');
      const size = 14 + Math.random() * 56;
      const dur = 26 + Math.random() * 30 - motion;
      wrap.style.cssText = 'position:absolute;left:' + (Math.random() * 96) + '%;top:110%;' +
        'width:' + size + 'px;height:' + size + 'px;pointer-events:auto;' +
        'animation:om-float ' + dur + 's linear ' + (-Math.random() * dur) + 's infinite';
      const b = document.createElement('div');
      b.style.cssText = 'width:100%;height:100%;border-radius:50%;cursor:pointer;' +
        'background:radial-gradient(circle at 32% 28%, rgba(255,255,255,.92), rgba(255,255,255,.18) 42%, rgba(255,255,255,.05) 70%);' +
        'border:1px solid rgba(255,255,255,.6);box-shadow:inset -4px -6px 12px rgba(255,255,255,.35), 0 4px 18px rgba(170,140,200,.18);' +
        'animation:om-sway ' + (7 + Math.random() * 9) + 's ease-in-out infinite';
      b.addEventListener('click', (ev) => { ev.stopPropagation(); pop(wrap); });
      wrap.appendChild(b);
      decor.appendChild(wrap);
    }
    const twinkles = Math.round(motion * 1.6);
    const tints = ['#FFD9E6', '#FFEFC2', '#C9F0DE', '#CFE4FF', '#DED0FF'];
    for (let i = 0; i < twinkles; i++) {
      const s = document.createElement('div');
      const sz = 5 + Math.random() * 8;
      s.style.cssText = 'position:absolute;left:' + (Math.random() * 96) + '%;top:' + (Math.random() * 92) + '%;' +
        'width:' + sz + 'px;height:' + sz + 'px;background:' + tints[i % tints.length] + ';' +
        'clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);' +
        'animation:om-twinkle ' + (3 + Math.random() * 4) + 's ease-in-out ' + (-Math.random() * 4) + 's infinite';
      decor.appendChild(s);
    }
  }

  function pop(wrap) {
    const rect = wrap.getBoundingClientRect();
    for (let i = 0; i < 9; i++) {
      const p = document.createElement('div');
      const a = (Math.PI * 2 * i) / 9 + Math.random();
      const dist = 30 + Math.random() * 50;
      p.style.cssText = 'position:fixed;left:' + (rect.left + rect.width / 2) + 'px;top:' + (rect.top + rect.height / 2) + 'px;' +
        'width:6px;height:6px;border-radius:50%;pointer-events:none;' +
        'background:radial-gradient(circle,#fff,rgba(255,220,240,.6));box-shadow:0 0 10px rgba(255,255,255,.9);' +
        '--dx:' + Math.cos(a) * dist + 'px;--dy:' + Math.sin(a) * dist + 'px;' +
        'animation:om-burst .72s cubic-bezier(.2,.8,.3,1) forwards';
      decor.appendChild(p);
      setTimeout(() => p.remove(), 800);
    }
    wrap.style.transition = 'transform .18s ease, opacity .18s ease';
    wrap.style.transform = 'scale(1.35)';
    wrap.style.opacity = '0';
    setTimeout(() => {
      wrap.style.transition = '';
      wrap.style.transform = '';
      wrap.style.opacity = '1';
      wrap.style.left = (Math.random() * 96) + '%';
      wrap.style.animation = 'none';
      void wrap.offsetWidth;
      wrap.style.animation = 'om-float ' + (26 + Math.random() * 30 - motion) + 's linear infinite';
    }, 320);
  }

  /* ================= pointer parallax ================= */
  let tx = 0, ty = 0, raf = null;
  function tick() {
    raf = null;
    const k = motion * 2.4;
    if (decor) decor.style.transform = 'translate3d(' + (-tx * k) + 'px,' + (-ty * k) + 'px,0)';
    if (blobs) blobs.style.transform = 'translate3d(' + (tx * k * 1.6) + 'px,' + (ty * k * 1.6) + 'px,0)';
  }
  function onMove(e) {
    tx = e.clientX / window.innerWidth - 0.5;
    ty = e.clientY / window.innerHeight - 0.5;
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function onScroll() {
    if (decor) decor.style.marginTop = (-(window.scrollY || 0) * 0.05 * (motion / 6)) + 'px';
  }

  /* ================= projects room ================= */
  function renderProjectCards() {
    const grid = $('#projGrid');
    grid.innerHTML = '';
    PROJECT_CARDS.forEach((c) => {
      const cover = COVERS[c.key];
      const b = el('button', 'proj');
      b.type = 'button';
      b.dataset.proj = c.key;
      b.innerHTML =
        '<div class="cover">' + (cover ? '<img src="' + esc(cover) + '" alt="" loading="lazy">' : (c.coverEn ? '<div class="cover-label"><span class="en-d">' + esc(c.coverEn) + '</span><span class="cn-d">' + esc(c.coverZh) + '</span></div>' : '')) + '</div>' +
        '<div class="body">' +
          '<div class="en-d">' +
            '<span class="kicker" style="color:' + c.accent + '">' + esc(c.kickerEn) + '</span>' +
            '<h3>' + esc(c.titleEn) + '</h3>' +
            '<p class="blurb">' + esc(c.blurbEn) + '</p>' +
          '</div>' +
          '<div class="cn-d">' +
            '<span class="kicker" style="color:' + c.accent + '">' + esc(c.kickerZh) + '</span>' +
            '<h3>' + esc(c.titleZh) + '</h3>' +
            '<p class="blurb">' + esc(c.blurbZh) + '</p>' +
          '</div>' +
          '<span class="open"><span class="en-i">Open the story ✦</span><span class="cn-i">打开故事 ✦</span></span>' +
        '</div>';
      b.addEventListener('click', () => openProject(c.key));
      if (!reduceMotion) {
        b.addEventListener('mousemove', (e) => {
          const r = b.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          const k = motion / 6;
          b.style.transform = 'perspective(900px) rotateY(' + (px * 7 * k) + 'deg) rotateX(' + (-py * 7 * k) + 'deg) translateY(-6px) scale(1.015)';
        });
        b.addEventListener('mouseleave', () => { b.style.transform = 'none'; });
      }
      grid.appendChild(b);
    });
  }

  /* ================= photography ================= */
  function renderPhotos() {
    const build = (target, list) => {
      const g = $(target);
      g.innerHTML = '';
      list.forEach(([id, alt]) => {
        const d = el('div', 'shot');
        d.innerHTML = '<img src="assets/photos/' + id + '.jpg" alt="' + esc(alt) + '" loading="lazy">';
        d.querySelector('img').addEventListener('click', () => {
          lightboxImg.src = 'assets/photos/' + id + '.jpg';
          lightboxImg.alt = alt;
          lightbox.hidden = false;
          document.body.style.overflow = 'hidden';
        });
        g.appendChild(d);
      });
    };
    build('#gridPortrait', PHOTOS_PORTRAIT);
    build('#gridCampus', PHOTOS_CAMPUS);
  }

  /* ================= resume ================= */
  function renderResume() {
    const rows = (list) => list.map((r) => {
      const adv = r.advisorEn
        ? '<p class="adv"><span class="en-i">' + esc(r.advisorEn) + '</span><span class="cn-i">' + esc(r.advisorZh) + '</span></p>' : '';
      const desc = r.descEn
        ? '<p class="desc en-d">' + esc(r.descEn) + '</p><p class="desc cn-d">' + esc(r.descZh) + '</p>' : '';
      return '<div class="row"><span class="when" style="color:' + r.color + '">' + esc(r.when) + '</span><div>' +
        '<h4 class="en-d">' + esc(r.en) + '</h4><h4 class="cn-d">' + esc(r.zh) + '</h4>' + adv + desc +
        '</div></div>';
    }).join('');
    $('#resProjects').innerHTML = rows(RESUME_PROJECTS);
    $('#resExperience').innerHTML = RESUME_EXPERIENCE.map((r) => {
      const desc = r.descEn
        ? '<p class="desc en-d" style="font-size:14.5px">' + esc(r.descEn) + '</p><p class="desc cn-d" style="font-size:14.5px">' + esc(r.descZh) + '</p>' : '';
      return '<div class="row"><span class="when" style="color:' + r.color + '">' + esc(r.when) + '</span><div>' +
        '<p class="en-d" style="margin:0 0 4px;font-size:16px;line-height:1.6">' + esc(r.en) + '</p>' +
        '<p class="cn-d" style="margin:0 0 4px;font-size:16px;line-height:1.8">' + esc(r.zh) + '</p>' + desc +
        '</div></div>';
    }).join('');
  }

  /* ================= project story overlay ================= */
  function chaptersFor(key, lang) {
    const p = PROJECTS[key];
    const c = p[lang];
    const meta = c.chapters || (lang === 'zh' ? CHAPTERS_ZH : CHAPTERS_EN);
    return meta.map((m, i) => ({
      num: m[0], title: m[1], sub: m[2], body: c.bodies[i],
      list: c.lists[i] || null,
      media: (CHAPTER_MEDIA[key] && CHAPTER_MEDIA[key][i]) || []
    }));
  }

  function mediaHTML(m) {
    if (m.img) {
      return '<div class="media' + (m.plain ? ' plain' : '') + '">' +
        '<img src="' + esc(m.img) + '" alt="' + esc(m.alt || '') + '" loading="lazy"></div>';
    }
    if (m.video) {
      return '<div class="media' + (m.half ? ' half' : '') + '">' +
        '<video src="' + esc(m.video) + '" controls autoplay muted loop playsinline preload="metadata"' +
        (m.rate ? ' data-rate="' + m.rate + '"' : '') +
        (m.half ? '' : ' style="height:260px;object-fit:cover"') + '></video></div>';
    }
    if (m.slot) {
      const style = m.ratio ? 'aspect-ratio:' + m.ratio : 'min-height:260px';
      return '<div class="media"><div data-slot="' + esc(m.slot) + '" data-hint="' + esc(m.hint || '') + '" style="' + style + '"></div></div>';
    }
    return '';
  }

  function openProject(key) {
    state.proj = key;
    const lang = state.lang;
    const p = PROJECTS[key][lang];
    const hero = HEROES[key];

    modalInner.innerHTML =
      '<p class="kicker">' + esc(p.kicker) + '</p>' +
      '<h1>' + esc(p.title) + '</h1>' +
      '<p class="lede">' + esc(p.lede) + '</p>' +
      (p.role ? '<p class="project-role"><strong>' + (lang === 'zh' ? '我的角色' : 'My role') + '</strong> ' + esc(p.role) + '</p>' : '') +
      '<div class="metarow">' + p.meta.map((t) => '<span>' + esc(t) + '</span>').join('') + '</div>' +
      '<div class="hero-frame">' +
        (hero ? '<img src="' + esc(hero) + '" alt="">' : (p.summary ? '<div class="hero-summary"><h2>' + esc(p.title) + '</h2><ul>' + p.summary.map((item) => '<li>' + esc(item) + '</li>').join('') + '</ul></div>' : '<div data-slot="' + key + '-hero" data-hint="Project hero image"></div>')) +
      '</div>' +
      '<div class="chapters">' + chaptersFor(key, lang).map((ch) =>
        '<div class="chapter">' +
          '<div class="head"><span class="num">' + esc(ch.num) + '</span><h2>' + esc(ch.title) + '</h2></div>' +
          '<p class="sub2">' + esc(ch.sub) + '</p>' +
          '<p class="body">' + esc(ch.body) + '</p>' +
          (ch.list ? '<ul>' + ch.list.map((li) => '<li>' + esc(li) + '</li>').join('') + '</ul>' : '') +
          ch.media.map(mediaHTML).join('') +
        '</div>').join('') +
      '</div>' +
      '<div class="modal-foot">' +
        '<button type="button" class="btn btn-primary" id="nextProj"><span class="en-i">Next story →</span><span class="cn-i">下一个故事 →</span></button>' +
        '<button type="button" class="btn btn-ghost" id="backProj"><span class="en-i">Back to all projects</span><span class="cn-i">返回所有项目</span></button>' +
      '</div>';

    fillSlots(modalInner);
    $$('video[data-rate]', modalInner).forEach((v) => { v.playbackRate = parseFloat(v.dataset.rate); });
    $('#nextProj').addEventListener('click', () => {
      const i = ORDER.indexOf(state.proj);
      openProject(ORDER[(i + 1) % ORDER.length]);
      modal.scrollTop = 0;
    });
    $('#backProj').addEventListener('click', closeProject);

    modal.hidden = false;
    modal.scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }

  function closeProject() {
    state.proj = null;
    modal.hidden = true;
    modalInner.innerHTML = '';
    document.body.style.overflow = '';
  }

  /* ================= collectible bubbles ================= */
  function collectStar(btn) {
    const id = btn.dataset.star;
    state.stars[id] = true;
    btn.classList.add('gone');
    applyTheme();
    if (Object.keys(state.stars).length >= 5) {
      state.prize = true;
      prize.hidden = false;
    }
  }

  /* ================= wiring ================= */
  function init() {
    applyTheme();
    buildBlobs();
    buildDecor();
    renderProjectCards();
    renderPhotos();
    renderResume();
    fillSlots(document);

    $$('[data-room]').forEach((b) => b.addEventListener('click', () => go(b.dataset.room)));
    $$('.star').forEach((b) => b.addEventListener('click', () => collectStar(b)));
    $('#langBtn').addEventListener('click', () => { state.lang = state.lang === 'zh' ? 'en' : 'zh'; applyTheme(); if (state.proj) openProject(state.proj); });
    $('#nightBtn').addEventListener('click', () => { state.night = !state.night; applyTheme(); });
    $('#modalClose').addEventListener('click', closeProject);
    $('#prizeClose').addEventListener('click', () => { state.prize = false; prize.hidden = true; });
    lightbox.addEventListener('click', () => { lightbox.hidden = true; lightboxImg.src = ''; document.body.style.overflow = ''; });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (!lightbox.hidden) { lightbox.hidden = true; lightboxImg.src = ''; document.body.style.overflow = ''; }
      else if (!modal.hidden) closeProject();
    });

    if (!reduceMotion) {
      window.addEventListener('mousemove', onMove, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    const start = (location.hash || '').replace('#', '');
    const room = ROOMS.indexOf(start) >= 0 ? start : 'home';
    state.room = room;
    ROOMS.forEach((n) => $('#room-' + n).classList.toggle('active', n === room));
    applyTheme();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
