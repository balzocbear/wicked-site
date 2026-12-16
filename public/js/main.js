/* =====================================================================
   WICKED BAR · Soi 6 — le moteur du site (pas besoin d'y toucher)
   Le contenu (textes, photos, horaires, events) est dans js/content.js
   ===================================================================== */
(() => {
const C = window.WICKED, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const safe = f => { try { f(); } catch (e) { console.warn(e); } };
let lang = (() => { try { const s = localStorage.getItem('wkd-lang'); if (C.text[s]) return s; } catch (e) {}
  const n = (navigator.language || 'en').slice(0, 2); return C.text[n] ? n : 'en'; })();
const T = k => (C.text[lang] || C.text.en)[k] ?? C.text.en[k] ?? '';
const fancy = s => esc(s).replace(/\*(.+?)\*/g, '<span class="g">$1</span>');
const tbc = on => on ? ` <span class="tbc">${esc(T('tbc'))}</span>` : '';
const I = C.info || {};
const LOC = { en: 'en-GB', ko: 'ko-KR', ja: 'ja-JP', zh: 'zh-CN', th: 'th-TH' };

/* ---------- langue ---------- */
function applyLang(){
  document.documentElement.lang = lang;
  $$('[data-t]').forEach(el => el.textContent = T(el.dataset.t));
  $$('[data-h]').forEach(el => el.innerHTML = fancy(T(el.dataset.h)));
  $$('[data-lang]').forEach(b => b.classList.toggle('act', b.dataset.lang === lang));
  $('#barLines').innerHTML = (T('barLines') || []).map(l => `<p>${esc(l)}</p>`).join('');
  $('#steps').innerHTML = (T('steps') || []).map((s, i) => `<li><b>${i + 1}</b><span><strong>${esc(s[0])}</strong><em>${esc(s[1])}</em></span></li>`).join('');
  safe(renderPack);
  $$('.lang-cur').forEach(el => el.textContent = lang.toUpperCase());
  const hrs = `${esc(I.open)} – ${esc(I.close)}`;
  $('#barHours').innerHTML = hrs + tbc(I.hoursTodo);
  $('#hours').innerHTML = `${esc(T('everyday'))} · ${hrs}` + tbc(I.hoursTodo);
  $('#addr').innerHTML = esc(I.address) + tbc(I.todo);
  safe(openStatus); safe(renderEvents); safe(renderSocials); safe(glowWords);
}
/* ---------- mots importants en néon vert (un par mot et par bloc) ---------- */
const GLOW = /(Wicked|Soi 6|madness|party|crazy|wildest|광란|파티|マッドネス|パーティー|疯狂|派对|ซอย 6|ปาร์ตี้)/i;
function glowWords(){
  $$('.lead, .sub, #barLines p').forEach(el => {
    if (el.querySelector('.neo')) return;
    const seen = new Set(), walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      if (n.parentNode.closest('.neo,.g,.tbc')) return;
      let txt = n.nodeValue, frag = null, mt;
      const re = new RegExp(GLOW.source, 'gi');
      while ((mt = re.exec(txt))){
        const k = mt[0].toLowerCase(); if (seen.has(k)) continue; seen.add(k);
        frag = frag || document.createDocumentFragment();
        frag.append(txt.slice(0, mt.index));
        const s = document.createElement('span'); s.className = 'neo'; s.textContent = mt[0]; frag.append(s);
        txt = txt.slice(mt.index + mt[0].length); re.lastIndex = 0;
      }
      if (frag){ frag.append(txt); n.replaceWith(frag); }
    });
  });
}

/* ---------- effet wouah : explosion d'étincelles vertes + traînée au doigt ---------- */
const FX = { cv: null, ctx: null, ps: [], run: false, lite: innerWidth < 700, calm: matchMedia('(prefers-reduced-motion:reduce)').matches };
function fxCanvas(){
  if (FX.cv) return FX.ctx;
  const cv = FX.cv = document.createElement('canvas'); cv.className = 'fx'; cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv);
  const fit = () => { const d = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; FX.ctx.setTransform(d, 0, 0, d, 0, 0); };
  FX.ctx = cv.getContext('2d'); fit(); addEventListener('resize', fit);
  return FX.ctx;
}
const NEON = ['#39ff14', '#c6ff00', '#7dff5a', '#ffffff', '#ff2d95'];
function fxLoop(){
  const c = FX.ctx, W = innerWidth, H = innerHeight; c.clearRect(0, 0, W, H); c.globalCompositeOperation = 'lighter';
  FX.ps = FX.ps.filter(p => p.life > 0 && p.y < H + 60);
  for (const p of FX.ps){
    p.life -= p.decay; p.vy += p.g; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
    c.globalAlpha = Math.max(0, Math.min(1, p.life)); c.fillStyle = p.col; c.shadowColor = p.col; c.shadowBlur = FX.lite ? 0 : 12;
    if (p.bar){ c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.fillRect(-p.size, -p.size / 4, p.size * 2, p.size / 2); c.restore(); }
    else { c.beginPath(); c.arc(p.x, p.y, p.size, 0, 6.283); c.fill(); }
  }
  c.globalAlpha = 1; c.shadowBlur = 0;
  if (FX.ps.length) requestAnimationFrame(fxLoop); else { FX.run = false; c.clearRect(0, 0, W, H); }
}
function fxGo(){ if (!FX.run){ FX.run = true; requestAnimationFrame(fxLoop); } }
function burst(el, big){
  if (matchMedia("(min-width:821px) and (hover:hover)").matches) return; /* pas de confettis sur PC : ça ramait */
  if (FX.calm) return; fxCanvas();
  const r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
  const x = r.left + r.width / 2, y = r.top + r.height / 2, small = innerWidth < 700;
  const n = big ? (small ? 70 : 120) : (small ? 24 : 38);
  for (let i = 0; i < n; i++){
    const ang = Math.random() * Math.PI * 2, sp = (big ? 6 : 4) + Math.random() * (big ? 9 : 5);
    FX.ps.push({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - (big ? 5 : 3), g: .22, life: 1, decay: .008 + Math.random() * .012,
      size: 2 + Math.random() * 3.5, col: NEON[i % NEON.length], bar: Math.random() < .5, rot: Math.random() * 6, vr: (Math.random() - .5) * .3 });
  }
  fxGo();
}
(function trail(){
  if (FX.calm || matchMedia("(min-width:821px) and (hover:hover)").matches) return;
  let last = 0;
  const add = (x, y) => { const now = performance.now(); if (now - last < 24 || FX.ps.length > 160) return; last = now; fxCanvas();
    for (let i = 0; i < 2; i++) FX.ps.push({ x: x + (Math.random() - .5) * 8, y: y + (Math.random() - .5) * 8, vx: (Math.random() - .5) * 1.4, vy: -Math.random() * 1.2,
      g: .03, life: .9, decay: .035, size: 1.5 + Math.random() * 2.2, col: NEON[(Math.random() * 3) | 0], bar: false, rot: 0, vr: 0 });
    fxGo(); };
  addEventListener('pointermove', e => add(e.clientX, e.clientY), { passive: true });
  addEventListener('touchmove', e => { const t = e.touches[0]; if (t) add(t.clientX, t.clientY); }, { passive: true });
})();
document.addEventListener('click', e => { const el = e.target.closest('.ev-in,.live-btn,.sup-btn,.lv-card,.tab-mid'); if (el) burst(el, 0); });
$$('[data-lang]').forEach(b => b.addEventListener('click', () => {
  lang = b.dataset.lang; try { localStorage.setItem('wkd-lang', lang); } catch (e) {} applyLang(); langMenu(false);
}));
function langMenu(open){ const m = $('.lang-menu'), b = $('.lang-btn'); if (!m) return; m.hidden = !open; b.setAttribute('aria-expanded', open); }
$('.lang-btn').addEventListener('click', e => { e.stopPropagation(); langMenu($('.lang-menu').hidden); });
document.addEventListener('click', e => { if (!e.target.closest('.lang-dd')) langMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') langMenu(false); });

/* ---------- heure de Bangkok ---------- */
const mins = s => { const [h, m] = String(s).split(':').map(Number); return h * 60 + (m || 0); };
function bkk(){
  const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const g = t => p.find(x => x.type === t).value;
  return { day: `${g('year')}-${g('month')}-${g('day')}`, min: +g('hour') * 60 + +g('minute') };
}
const dayNum = d => Math.round(Date.UTC(...d.split('-').map((v, i) => i === 1 ? v - 1 : +v)) / 864e5);
function openStatus(){
  const { min: now } = bkk(), o = mins(I.open), c = mins(I.close);
  const open = c > o ? (now >= o && now < c) : (now >= o || now < c);
  const hh = String(Math.floor(now / 60)).padStart(2, '0') + ':' + String(now % 60).padStart(2, '0');
  $$('.status').forEach(el => {
    el.classList.toggle('closed', !open);
    $('span', el).innerHTML = (open ? `<b>${esc(T('openNow'))}</b><em class="st-till"> · <span class="st-w">${esc(T('closesAt'))}</span> ${esc(I.close)}</em>` : `<b>${esc(T('closedNow'))}</b><em class="st-till"> · <span class="st-w">${esc(T('opensAt'))}</span> ${esc(I.open)}</em>`)
      + ` <small class="tz">${esc(T('thaiTime'))} ${hh}</small>`;
  });
}
setInterval(() => safe(openStatus), 60000);

/* ---------- son : musique + petits effets ---------- */
const S = C.sound || {}, SND = { on: false }, MV = S.musicVolume ?? .6;
const music = S.music ? Object.assign(new Audio(S.music), { loop: true, preload: 'auto', volume: MV }) : null;
function fadeTo(a, v, ms = 600){
  if (!a) return; cancelAnimationFrame(a._raf);
  const v0 = a.volume, t0 = performance.now();
  const step = now => { const k = Math.min(1, (now - t0) / ms); try { a.volume = v0 + (v - v0) * k; } catch (e) {}
    if (k < 1) a._raf = requestAnimationFrame(step); else if (v === 0) a.pause(); };
  a._raf = requestAnimationFrame(step);
}
function playIn(a, fromStart){ if (!a) return; if (fromStart){ try { a.currentTime = 0; } catch (e) {} } if (a.paused){ try { a.volume = MV * .5; } catch (e) {} a.play().catch(() => {}); } fadeTo(a, MV, fromStart ? 150 : 600); }
let AC = null; const BUF = {};
/* bruitages de bar (fichiers dans assets/audio/sfx/) : verres qui trinquent, glaçons, bouchon, canette, shot, basse */
const SFX = { tap: 'ice', girls: 'cheers', live: 'drop', support: 'cork', events: 'shot', btn: 'pssht', party: 'cork', on: 'pssht' };
const SFX_VOL = { ice: .55, cheers: .7, drop: .9, cork: .8, shot: .8, pssht: .5 };
function sfxLoad(){
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
    [...new Set(Object.values(SFX))].forEach(n => { if (BUF[n]) return; BUF[n] = 'wait';
      fetch(`assets/audio/sfx/${n}.mp3`).then(r => r.arrayBuffer()).then(d => new Promise((ok, ko) => AC.decodeAudioData(d, ok, ko)))
        .then(buf => { BUF[n] = buf; if (BUF._next === n){ BUF._next = null; sfx(n, true); } }).catch(() => { BUF[n] = null; }); });
  } catch (e) {}
}
function sfx(kind, raw){
  if (!SND.on || S.sfx === false) return;
  const n = raw ? kind : (SFX[kind] || kind);
  try {
    if (!AC || !BUF[n]) sfxLoad();
    if (!(BUF[n] instanceof AudioBuffer)){ BUF._next = n; return; }
    if (AC.state === 'suspended') AC.resume();
    const src = AC.createBufferSource(), g = AC.createGain();
    src.buffer = BUF[n]; g.gain.value = (S.sfxVolume ?? .8) * (SFX_VOL[n] ?? .7);
    src.connect(g); g.connect(AC.destination); src.start();
  } catch (e) {}
}
function setSound(on, kind){
  SND.on = on;
  $$('[data-snd]').forEach(b => b.setAttribute('aria-pressed', on));
  if (on) playIn(music, kind === 'party'); else if (music){ cancelAnimationFrame(music._raf); music.pause(); }
  if (on) sfx(kind || 'on');
}
$$('[data-snd]').forEach(b => b.addEventListener('click', () => setSound(!SND.on)));
document.addEventListener('visibilitychange', () => { if (SND.on && music) (document.hidden ? music.pause() : music.play().catch(() => {})); });
document.addEventListener('click', e => {
  const el = e.target.closest('a,button'); if (!el || el.matches('[data-snd]')) return;
  const h = el.getAttribute('href') || '';
  sfx(el.closest('#liveBtn,#liveCard,.tab-mid') || h === '#live' ? 'live'
    : el.closest('#supBtn,#supCard') ? 'support'
    : el.closest('.gcard') || h === '#girls' ? 'girls'
    : el.closest('.ev-in,#nextEv') || h === '#events' ? 'events'
    : el.matches('button') ? 'btn' : 'tap');
}, true);

/* ---------- intro ---------- */
function intro(){
  const box = $('#intro');
  $('.in-logo', box).src = C.logoFlat || C.logo;
  if (document.documentElement.classList.contains('in')){ box.remove(); return; }
  if (C.introImage) $('.in-bg', box).style.backgroundImage = `url("${C.introImage}")`;
  const iv = $('.in-vid', box);
  if (iv && C.introVideo){
    iv.muted = true; iv.poster = C.introImage || ''; iv.src = C.introVideo;
    iv.addEventListener('playing', () => box.classList.add('vid'), { once: true });
    const go = () => iv.play().catch(() => {}); go();
    document.addEventListener('touchstart', go, { once: true, passive: true });
  }
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => box.classList.add('play'));
  const showEnd = () => box.classList.add('end');
  setTimeout(showEnd, 900);
  $('#skipBtn').addEventListener('click', showEnd);
  let sndTouched = false;
  $('[data-snd]', box).addEventListener('click', () => { sndTouched = true; });
  $('#enterBtn').addEventListener('click', () => {
    if (!sndTouched || SND.on) setSound(true, 'party');
    /* plus de confettis à l'entrée (demande d'Alex) */
    box.classList.add('out'); document.body.style.overflow = '';
    try { sessionStorage.setItem('wkd-in', '1'); } catch (e) {}
    setTimeout(() => box.remove(), 1000);
  });
}

/* ---------- party starter pack ---------- */
function renderPack(){
  const P = C.pack || [], box = $('#racks'); if (!box) return;
  if (C.barBg) $('.bar-bg').style.backgroundImage = `url("${C.barBg}")`;
  box.innerHTML = P.map((r, i) => `<button class="rack reveal on${r.top ? ' top' : ''}${r.when ? ' wk' : ''}" type="button" data-i="${i}" aria-label="${esc(r.name)}">
    <span class="rk-img"><img src="${esc(r.thumb || r.img)}" alt="" loading="lazy" decoding="async"></span>
    ${r.hot ? `<i class="rk-tag">${esc(T('packHot'))}</i>` : r.top ? `<i class="rk-tag">${esc(T('packTop'))}</i>` : ''}
    <span class="rk-cap"><b>${esc(r.name)}</b>${r.price ? `<em><strong>${esc(r.price)}</strong> THB</em>` : `<em class="rk-when">${esc(T(r.when))}</em>`}</span>
  </button>`).join('');
  const imgs = P.map(r => r.img);
  $$('#racks .rack').forEach(b => b.addEventListener('click', () => lb(imgs, +b.dataset.i)));
}

/* ---------- photo du haut + liens ---------- */
function hero(){
  const H = C.hero || {}, img = $('img.hero-img'), vid = $('.hero-vid'), ok = () => $('.hero').classList.add('ok');
  img.src = H.poster || H.image; img.style.objectPosition = vid.style.objectPosition = H.focus || '50% 30%';
  img.decode ? img.decode().then(ok).catch(ok) : ok();
  if (H.video && vid){
    vid.poster = H.poster || H.image || '';
    vid.muted = true; vid.defaultMuted = true;
    vid.addEventListener('playing', () => $('.hero').classList.add('vid'), { once: true });
    vid.src = H.video;
    const go = () => { const p = vid.play && vid.play(); if (p && p.catch) p.catch(() => {}); };
    go(); document.addEventListener('touchstart', go, { once: true, passive: true });
  } else if (vid) vid.remove();
  ['#liveBtn', '#liveCard'].forEach(s => $(s).href = I.live || '#');
  ['#supBtn', '#supCard'].forEach(s => $(s).href = I.support || '#');
  $('#liveCard img').src = H.image; $('#supCard img').src = (C.girls[2] || {}).src || H.image;
}

/* ---------- photos ---------- */
const VIDS = C.videos || [];
const girls = (C.girls || []).map(g => g.src).concat(VIDS.map(v => v.video));
function photos(){
  $('.pill-logo img').src = C.logoFlat || C.logo; $('.foot-logo').src = C.logo;
  $('#girlsGrid').innerHTML = (C.girls || []).map((g, i) => `<button class="gcard reveal" type="button" data-i="${i}" aria-label="Photo ${i + 1}">
    <span class="ph"><img src="${esc(g.thumb || g.src)}" alt="" loading="lazy"></span>
    <span class="num">${String(i + 1).padStart(2, '0')}</span>
    ${g.name ? `<span class="nm">${esc(g.name)}</span>` : ''}</button>`).join('')
    + VIDS.map((v, k) => `<button class="gcard vcard reveal" type="button" data-i="${(C.girls || []).length + k}" aria-label="Video ${k + 1}">
    <span class="ph"><img src="${esc(v.thumb || '')}" alt="" loading="lazy"></span><span class="vplay" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span></button>`).join('');
  $$('#girlsGrid .gcard').forEach(b => b.addEventListener('click', () => lb(girls, +b.dataset.i)));
}

/* visionneuse photos */
const LB = { list: [], i: 0 };
function lb(list, i){ LB.list = list; LB.i = i; $('#lb').hidden = false; document.body.style.overflow = 'hidden'; lbShow(); }
function lbShow(){ const n = LB.list.length; LB.i = (LB.i + n) % n; const u = LB.list[LB.i], isV = /\.mp4$/i.test(u), im = $('#lb img'), vd = $('#lb video');
  vd.pause(); im.hidden = isV; vd.hidden = !isV;
  if (isV){ vd.src = u; vd.muted = true; vd.play().catch(() => {}); } else { vd.removeAttribute('src'); im.src = u; } $('.lb-count').textContent = `${LB.i + 1} / ${n}`;
  $$('.lb-nav').forEach(b => b.hidden = n < 2); }
function lbClose(){ $('#lb video').pause(); $('#lb').hidden = true; document.body.style.overflow = ''; }
$('.lb-x').addEventListener('click', lbClose);
$('#lb').addEventListener('click', e => { if (e.target.id === 'lb') lbClose(); });
$('.lb-nav.prev').addEventListener('click', () => { LB.i--; lbShow(); });
$('.lb-nav.next').addEventListener('click', () => { LB.i++; lbShow(); });
let tx = 0;
$('#lb').addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive: true });
$('#lb').addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50){ LB.i += d < 0 ? 1 : -1; lbShow(); } });
document.addEventListener('keydown', e => {
  if ($('#lb').hidden) return;
  if (e.key === 'Escape') lbClose(); if (e.key === 'ArrowRight'){ LB.i++; lbShow(); } if (e.key === 'ArrowLeft'){ LB.i--; lbShow(); }
});

/* ---------- events (une soirée passée disparaît le lendemain à la fermeture) ---------- */
function upcoming(){
  const now = bkk(), today = dayNum(now.day);
  return (C.events || []).map(e => {
    let d = dayNum(e.date) - today;
    /* après minuit et avant la fermeture, la soirée d'hier est encore « ce soir » */
    if (d === -1 && mins(e.to) < mins(e.from) && now.min < mins(e.to)) d = 0;
    return { ...e, d };
  }).filter(e => e.d >= 0).sort((a, b) => a.d - b.d);
}
const evTitle = e => e.kind === 'birthday' ? (lang === 'ko' || lang === 'th' ? `${e.name}${T('birthday')}` : `${e.name}${T('birthday')}`) : (e.title || e.name);
const evWhen = e => e.d === 0 ? T('tonight') : e.d === 1 ? T('tomorrow') : T('inDays').replace('{n}', e.d);
const evDate = e => { const [y, m, d] = e.date.split('-').map(Number);
  return new Intl.DateTimeFormat(LOC[lang] || 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, d))); };
function renderEvents(){
  const E = upcoming(), box = $('#evList'), nx = $('#nextEv');
  if (!E.length){ box.innerHTML = `<p class="ev-none">${esc(T('noEvents'))}</p>`; nx.hidden = true; return; }
  box.innerHTML = E.map((e, i) => `<article class="ev reveal on${e.d === 0 ? ' now' : ''}"><button class="ev-in" type="button" data-i="${i}" aria-label="${esc(evTitle(e))}">
    <span class="ev-img"><img src="${esc(e.thumb || e.img)}" alt="" loading="lazy"><span class="ev-when">${esc(evWhen(e))}</span></span>
    <span class="ev-cap"><b>${esc(evTitle(e))}</b><em>${esc(evDate(e))}</em><span class="ev-time">${esc(e.from)} – ${esc(e.to)}</span></span>
  </button></article>`).join('');
  const imgs = E.map(e => e.img);
  $$('#evList .ev-in').forEach(b => b.addEventListener('click', () => lb(imgs, +b.dataset.i)));
  const f = E[0]; nx.hidden = false;
  nx.innerHTML = `<i aria-hidden="true"></i><span><small>${esc(T('next'))} · ${esc(evWhen(f))}</small><b>${esc(evTitle(f))}</b></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>`;
}

/* ---------- accès ---------- */
const ICON = {
  fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v6h4v-6h3l.5-4h-3.5V8.8c0-.5.3-.8.5-.8z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1"/></svg>',
  yt: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.2v5.6l5-2.8z"/></svg>',
  tt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.2 4.4 5 4.6"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"/></svg>'
};
function renderSocials(){
  $('#socials').innerHTML = (I.socials || []).filter(s => s.url && s.url !== '#').map(s =>
    `<a class="soc ${esc(s.icon || '')}" href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.name)}">${ICON[s.icon] || ''}<span>${esc(s.name)}</span></a>`).join('');
}
function map(){
  const q = encodeURIComponent(I.mapQuery || 'Wicked Bar Soi 6 Pattaya');
  $('#mapLink').href = I.mapUrl || `https://www.google.com/maps/search/?api=1&query=${q}`;
  /* vraie carte Google Maps, en sombre (filtre CSS), épingle sur la recherche « Wicked Bar Soi 6 Pattaya » */
  const f = $('#mapFrame iframe');
  if (f && !f.src) f.src = I.mapEmbed || `https://maps.google.com/maps?q=${q}&z=17&hl=en&output=embed`;
}

/* ---------- menu actif + apparitions ---------- */
function observe(){
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('on'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach(el => io.observe(el));
  const links = $$('.pill a[href^="#"]:not(.pill-logo), .tabbar a');
  let cur = '', lastS = 0;
  const so = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle('act', a.getAttribute('href') === '#' + e.target.id));
    if (cur && cur !== e.target.id && performance.now() - lastS > 900){ lastS = performance.now(); } cur = e.target.id; }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => so.observe(s));
  const top = $('.top'); addEventListener('scroll', () => top.classList.toggle('scrolled', scrollY > 40), { passive: true });
}

$('#year').textContent = new Date().getFullYear();
safe(intro); safe(hero); safe(photos); safe(map); safe(applyLang); safe(observe);
/* ---------- boutons Menu + recrutement ---------- */
function topBtns(){
  const menuSrc = () => { const m = C.menu || {}; return m[document.documentElement.lang] || m[(window.LANG || '')] || m.en || ''; };
  const mb = $('#menuBtn'), jb = $('#jobBtn');
  const M = C.drinkMenu || [], d = $('#dmenu');
  if (mb && d && M.length){ mb.hidden = false;
    const tr = v => typeof v === 'string' ? v : (v[lang] || v.en);
    const close = () => { d.hidden = true; document.body.style.overflow = ''; };
    mb.addEventListener('click', () => { $('#dmCols').innerHTML = M.map(c => `<section class="dm-cat"><h3>${esc(tr(c.cat))}</h3>${c.items.map(([n, p]) => `<p><span>${esc(tr(n))}</span><b>${p}</b></p>`).join('')}</section>`).join(''); d.hidden = false; d.scrollTop = 0; document.body.style.overflow = 'hidden'; });
    $('.dm-x').addEventListener('click', close); d.addEventListener('click', e => { if (e.target === d) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !d.hidden) close(); }); }
  else if (mb){ mb.hidden = !(C.menu && C.menu.en); mb.addEventListener('click', () => { const u = menuSrc(); if (u) lb([u], 0); }); }
  if (jb){ jb.hidden = !C.jobFlyer; jb.addEventListener('click', () => lb([C.jobFlyer], 0)); }
}
safe(topBtns);
})();


