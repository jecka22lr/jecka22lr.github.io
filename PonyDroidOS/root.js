// SPDX-License-Identifier: GPL-3.0-or-later
// Meadow wallpaper, the slider that pulls the sun down, the Superuser box, the phone's keys. Without it the neat page is still complete.
(function () {
  var $ = function (i) { return document.getElementById(i); }, html = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches, two = function (n) { return ('0' + n).slice(-2); };
  var KAO = ['(⌐■_■)', '(≧▽≦)', 'ヽ(´▽`)/', '(=^･ω･^=)', '(・∀・)', '(¬‿¬)', 'ᕕ( ᐛ )ᕗ', '(ﾉ◕ヮ◕)ﾉ', '(*´ε｀*)', '☆彡', '(^o^)/', '(´・ω・`)'];
  var SUN = '#ffd21f';   // the phone's accent colour, the same as --lit in style.css
  var KEYS = { 1: '(＾▽＾)', 2: '(=^･ω･^=)', 3: '(♡˙︶˙♡)', 4: '(¬‿¬)', 5: '┏(・o･)┛♪', 6: '(⌐■_■)', 7: 'Σ(°△°)', 8: '(ノ°Д°)ノ', 9: '(-_-) zzZ', '*': '☆彡', 0: '(・∀・)', '#': '(╯°□°)╯︵ ┻━┻', ok: 'ヽ(´▽`)/', up: '(ﾉ◕ヮ◕)ﾉ', down: '(´；ω；`)', call: '(´・ω・)☎', clr: '(・_・;)', end: '(´・ω・`)ﾉ~', contacts: '(・ω・)人(・ω・)', mail: '✉ヽ(・∀・)', camera: '(＾▽＾)v', apps: '(☆▽☆)', F1: '(￣ω￣;)', F2: '(o´ω`o)', F3: 'ᕕ( ᐛ )ᕗ' };

  // ---- the meadow. night: 0 = noon, 1 = night
  var c = $('field'), g = c.getContext('2d'), W, H, D, blades = [], flies = [], stars = [], night = 0, goal = 0, gust = 0, seen = true, pony = new Image();
  pony.onload = function () { draw(performance.now()); }; pony.src = 'img/pony.svg';
  function mix(a, b, t) { return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * t); }) + ')'; }
  function sky(d, s, n) { return night < .55 ? mix(d, s, night / .55) : mix(s, n, (night - .55) / .45); }
  function size() {
    D = Math.min(2, devicePixelRatio || 1); W = c.clientWidth; H = c.clientHeight; c.width = W * D; c.height = H * D; blades = []; stars = []; var n = Math.min(330, W / 4.2 | 0);
    for (var i = 0; i < n; i++) { var z = i / n; blades.push({ x: Math.random() * W, h: H * (.09 + Math.random() * .17) * (.7 + z * .5), w: 3 + z * 6, z: z, p: Math.random() * 6.3, l: Math.random() * 30 - 15 }); }
    for (i = 0; i < 90; i++) stars.push([Math.random() * W, Math.random() * H * .62, Math.random() * 1.4 + .5]);
    flies = KAO.slice(0, W < 700 ? 6 : 12).map(function (t, i, a) { return { t: t, x: (i + .5) / a.length * W, y: H * (.5 + Math.random() * .22), p: Math.random() * 6.3, s: 17 + Math.random() * 12 }; }); draw(performance.now());
  }
  function draw(t) {
    var s = t / 1000, q = g.createLinearGradient(0, 0, 0, H * .85); g.setTransform(D, 0, 0, D, 0, 0); q.addColorStop(0, sky([240, 172, 0], [104, 72, 8], [8, 8, 10])); q.addColorStop(1, sky([255, 232, 128], [255, 176, 20], [70, 72, 77])); g.fillStyle = q; g.fillRect(0, 0, W, H);
    if (night > .5) { g.fillStyle = '#fff'; stars.forEach(function (a, i) { g.globalAlpha = (night - .5) * 2 * (.55 + .4 * Math.sin(s * 1.3 + i)); g.fillRect(a[0], a[1], a[2], a[2]); }); g.globalAlpha = 1; }
    var px = W > 820 ? W * .74 : W * .7, ph = Math.min(H * .47, W * .62), r = ph * .36;
    g.fillStyle = sky([255, 250, 220], [255, 224, 110], [255, 196, 20]); g.beginPath(); g.arc(px, H * ((W > 820 ? .2 : .5) + night * 1.1), r * .8, 0, 7); g.fill();          // the sun goes behind the grass
    if (night > .6) { g.fillStyle = SUN; g.beginPath(); g.arc(px, H * .92 - ph * .87 + (1 - night) * 2.5 * H * .5, r, 0, 7); g.fill(); }                               // the moon comes up behind the pony
    if (night > .75) { g.textAlign = 'center'; g.fillStyle = SUN; flies.forEach(function (f) { g.globalAlpha = (night - .75) * 4 * (.62 + .38 * Math.sin(s * 1.1 + f.p)); g.font = f.s + 'px "Noto Sans CJK JP","Hiragino Sans","Yu Gothic",sans-serif'; g.fillText(f.t, f.x + Math.sin(s * .32 + f.p) * 46, f.y + Math.sin(s * .55 + f.p * 2) * 30); }); g.globalAlpha = 1; }
    if (pony.naturalWidth) { g.globalAlpha = .92; g.drawImage(pony, px - ph * .315, H * .92 - ph, ph * .63, ph); g.globalAlpha = 1; }
    var gr = g.createLinearGradient(0, H * .82, 0, H); gr.addColorStop(0, sky([74, 76, 80], [48, 46, 42], [26, 27, 30])); gr.addColorStop(1, sky([22, 23, 25], [16, 15, 13], [5, 5, 6])); g.fillStyle = gr; g.beginPath(); g.moveTo(0, H); g.lineTo(0, H * .9); g.quadraticCurveTo(W * .6, H * .82, W, H * .89); g.lineTo(W, H); g.fill();
    var wind = Math.sin(s * .7) * 9 + gust;
    blades.forEach(function (b) { var y = H + 4, tip = b.x + b.l + (wind + Math.sin(s * 1.4 + b.p + b.x / 160) * 9) * (.5 + b.z * .7); g.fillStyle = sky([104 - b.z * 82, 106 - b.z * 83, 110 - b.z * 85], [70 - b.z * 52, 62 - b.z * 46, 48 - b.z * 36], [44 - b.z * 34, 46 - b.z * 36, 50 - b.z * 39]); g.beginPath(); g.moveTo(b.x - b.w, y); g.quadraticCurveTo(b.x - b.w * .4, y - b.h * .6, tip, y - b.h); g.quadraticCurveTo(b.x + b.w * .8, y - b.h * .5, b.x + b.w, y); g.fill(); });
  }
  var last = 0;
  function loop(t) { if (!seen) return; requestAnimationFrame(loop); if (t - last < 30) return; var d = Math.min(.1, (t - last) / 1000); last = t; night += (goal - night) * Math.min(1, d * 7); gust *= Math.exp(-d * 1.6); draw(t); }
  function dusk(v) { goal = v; if (still) { night = v; draw(0); } }
  var mx = null; $('lock').addEventListener('pointermove', function (e) { if (mx !== null) gust = Math.max(-45, Math.min(45, gust + (e.clientX - mx) * .12)); mx = e.clientX; });

  // ---- slide, ask, root
  var tab = $('tab'), box = $('su'), back = 0;
  function home() { cancelAnimationFrame(back); if (still) { tab.value = 0; dusk(0); return; } (function f() { tab.value = tab.value * .8 - .5; dusk(tab.value / 100); if (tab.value > 0) back = requestAnimationFrame(f); })(); }
  function say(t) { var o = $('toast'); o.textContent = t; o.classList.add('on'); clearTimeout(say.t); say.t = setTimeout(function () { o.classList.remove('on'); }, 2600); }
  function let_go() { if (tab.value >= 92) { tab.value = 100; dusk(1); if (!box.open) box.showModal(); } else home(); }
  tab.addEventListener('pointerdown', function () { cancelAnimationFrame(back); }); tab.addEventListener('input', function () { dusk(tab.value / 100); if (tab.value >= 100 && !tab.matches(':active')) let_go(); }); tab.addEventListener('change', function () { if (tab.matches(':focus-visible') && tab.value < 92) return; let_go(); });
  tab.addEventListener('keydown', function (e) { if (e.key === 'Enter') { tab.value = 100; let_go(); }
    // a phone's d-pad has to get past the slider: up and down leave it, left and right move it in big steps
    else if (e.key === 'ArrowDown') { e.preventDefault(); tab.blur(); scrollBy(0, innerHeight * .75); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); document.querySelector('.lock .go a').focus(); }
    else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); tab.value = +tab.value + (e.key === 'ArrowRight' ? 12 : -12); dusk(tab.value / 100); if (tab.value >= 100) let_go(); } });
  function root(on, quiet) { html.classList.toggle('rooted', on); $('sign').textContent = on ? '#' : '$'; dusk(on ? 1 : 0); try { on ? sessionStorage.setItem('root', 1) : sessionStorage.removeItem('root'); } catch (e) { } if (on && !quiet) { say('PonyDroidOS R has been granted superuser permissions'); burst(KAO, W / 2, H * .75, 16); } if (!on) home(); }
  var done = false; $('yes').onclick = function () { done = true; box.close(); root(true); }; $('nope').onclick = function () { box.close(); }; box.addEventListener('close', function () { if (!done) { home(); say('Denied. (´・ω・`)'); } done = false; }); $('unroot').onclick = function () { root(false); };

  // ---- kaomoji thrown from somewhere, they fall out of the window
  function burst(list, x, y, n) {
    if (still) { say(list[0]); return; }
    for (var i = 0; i < n; i++) { var e = document.createElement('span'), dx = (Math.random() - .5) * (n > 3 ? innerWidth * .9 : 340), up = 170 + Math.random() * (n > 3 ? 380 : 170), a = Math.random() * 80 - 40; e.className = 'fly'; e.textContent = list[i % list.length]; document.body.appendChild(e);
      e.animate([{ transform: 'translate(' + (x - 40) + 'px,' + y + 'px) scale(.3)', easing: 'cubic-bezier(.1,.6,.4,1)' }, { transform: 'translate(' + (x - 40 + dx * .6) + 'px,' + (y - up) + 'px) rotate(' + a + 'deg)', offset: .4, easing: 'cubic-bezier(.6,0,.9,.5)' }, { transform: 'translate(' + (x - 40 + dx) + 'px,' + (innerHeight + 60) + 'px) rotate(' + a * 3 + 'deg)' }], { duration: 1700 + Math.random() * 900 }).onfinish = function (e) { return function () { e.remove(); }; }(e); }
  }

  // ---- phone
  var ERAS = [['donut', '1.6'], ['gingerbread', '2.3'], ['ics', '4.0'], ['kitkat', '4.4'], ['lollipop', '5.1'], ['nougat', '7.1'], ['l3', '11']], era = 1;
  ERAS.forEach(function (e, i) { var b = document.createElement('button'); b.textContent = e[1]; b.setAttribute('aria-label', 'Android ' + e[1]); b.onclick = function () { wear(i); }; $('pick').appendChild(b); });
  function wear(i) { era = (i + ERAS.length) % ERAS.length; $('shot').src = 'img/' + ERAS[era][0] + '.webp'; $('shot').alt = 'Home screen in the look of Android ' + ERAS[era][1]; [].forEach.call($('pick').children, function (b, j) { b.setAttribute('aria-pressed', j === era); }); }
  $('prev').onclick = function () { wear(era - 1); }; $('next').onclick = function () { wear(era + 1); };
  // the keypad, printed like the real one: digit, kana, letters
  var KANA = 'あかさたなはまやら゛わ、'.split(''), ABC = ['.@', 'ABC', 'DEF', 'GHI', 'JKL', 'MNO', 'PQRS', 'TUV', 'WXYZ', '大小', 'をん', '。'];
  var CALL = '<svg viewBox="0 0 40 16" aria-hidden="true"><path d="M4 12C2 6 12 1 20 1s18 5 16 11h-9V8c-4-1-10-1-14 0v4z"', UP = ' transform="rotate(-24 20 9)"';
  function key(k, html, label, cls) { var b = document.createElement('button'); b.innerHTML = html; b.dataset.k = k; b.setAttribute('aria-label', label); if (cls) b.className = cls; $('keys').appendChild(b); }
  key('call', CALL + UP + '/></svg>', 'Call key'); key('clr', '<b lang="ja">クリア</b>', 'Clear key', 'clr'); key('end', CALL + '/></svg>', 'End key');
  '123456789*0#'.split('').forEach(function (k, i) { key(k, '<b>' + k + '</b><i lang="ja"><em>' + KANA[i] + '</em>' + ABC[i] + '</i>', 'Key ' + k); });
  ['F1', 'F2', 'F3'].forEach(function (k) { key(k, '<b>' + k + '</b>', k + ' key', 'fn'); });
  function press(b) { var r = b.getBoundingClientRect(); burst([KEYS[b.dataset.k]], r.left + r.width / 2, r.top, 1); }
  $('phone').addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (b) press(b); });

  // ---- status bar, clock, outer screen
  var shade = $('shade'), pull = $('pull'); function open(on) { shade.hidden = !on; pull.setAttribute('aria-expanded', on); } pull.onclick = function () { open(shade.hidden); }; shade.addEventListener('click', function (e) { if (e.target.tagName === 'A') open(false); }); addEventListener('keydown', function (e) { if (e.key === 'Escape' && !shade.hidden) { open(false); pull.focus(); } }); document.addEventListener('click', function (e) { if (!shade.hidden && !e.target.closest('.shade,.bar')) open(false); });
  // ---- outer screen: recordings of the real one, 15 pictures a second, stacked in one tall image each
  var FILMS = [['faces', 'Clocks', '46 clocks, from split-flap to space invaders. This is eight of them.'], ['camera', 'Viewfinder', 'What the camera sees, live. Press the side key and the photo is taken.'], ['racer', 'Road racer', 'Tilt the phone to steer.'], ['lyrics', 'Lyrics', 'The words of the song you have on, in time with it.'], ['launcher', 'Launcher', 'Pick what to open. It comes in 12 styles, these are four.'], ['water', 'Charging', 'Plug it in and the battery fills with water that moves when you do.'], ['tube', 'Tube', 'Tilt to roll the tunnel, press to jump.'], ['androin', 'Androin', 'androin'], ['beer', 'Beer', 'Tip the phone to drink it.'], ['copter', 'Cave copter', 'One key to climb and dive. Mind the walls.'], ['floaty', 'Floaty', 'A cat on a balloon. Press to float.'], ['ticker', 'Your own text', 'Any words, any font, or a picture of yours.']];
  var film = 0, reel = new Image(), at = 0, chosen = false, inView = false, said = '', pen = $('panel').getContext('2d', { willReadFrequently: true });
  FILMS.forEach(function (f, i) { var b = document.createElement('button'); b.textContent = f[1]; b.onclick = function () { chosen = true; play(i); }; $('films').appendChild(b); });
  function play(i) { film = i % FILMS.length; at = 0; said = $('msg').value = ''; reel = new Image(); reel.onload = frame; reel.src = 'img/outer-' + FILMS[film][0] + '.png'; $('cap').textContent = FILMS[film][2]; $('panel').setAttribute('aria-label', 'The outer screen: ' + FILMS[film][1]); [].forEach.call($('films').children, function (b, j) { b.setAttribute('aria-pressed', j === film); }); }
  function frame() { if (!said && reel.complete && reel.naturalWidth) pen.drawImage(reel, 0, (still ? reel.naturalHeight / 72 | 0 : at) * 36, 128, 36, 0, 0, 128, 36); }
  $('side').onclick = function () { chosen = true; play(film + 1); };
  new IntersectionObserver(function (e) { inView = e[0].isIntersecting; }).observe($('panel'));
  if (!still) setInterval(function () { if (!inView || said || !reel.complete || !reel.naturalWidth) return; if (++at >= reel.naturalHeight / 36) { at = 0; if (!chosen) return play(film + 1); } frame(); }, 67);
  function write() {   // your own words, as big as they fit, then black or white like the real panel
    var o = pen, s = 26; o.fillStyle = '#000'; o.fillRect(0, 0, 128, 36); o.fillStyle = '#fff'; o.textBaseline = 'middle'; o.textAlign = 'center';
    do o.font = '700 ' + s + 'px Droid,sans-serif'; while (o.measureText(said).width > 124 && --s > 8); o.fillText(said, 64, 19);
    var p = o.getImageData(0, 0, 128, 36); for (var i = 0; i < p.data.length; i += 4) p.data[i] = p.data[i + 1] = p.data[i + 2] = p.data[i] > 110 ? 255 : 0; o.putImageData(p, 0, 0);
  }
  function tick() { var d = new Date(); $('clock').textContent = $('tick').textContent = two(d.getHours()) + ':' + two(d.getMinutes()); }
  $('msg').oninput = function () { said = this.value.trim(); if (said) write(); else frame(); }; $('write').onsubmit = function (e) { e.preventDefault(); };
  play(0);

  size(); wear(1); tick(); setInterval(tick, 1000); addEventListener('resize', size);
  try { if (sessionStorage.getItem('root')) { root(true, true); night = 1; draw(0); } } catch (e) { }
  if (!still) { new IntersectionObserver(function (e) { var n = e[0].isIntersecting; if (n && !seen) { seen = true; requestAnimationFrame(loop); } seen = n; }).observe(c); requestAnimationFrame(loop); }
})();
