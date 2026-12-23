// SPDX-License-Identifier: GPL-3.0-or-later
// The flipped page, which is also how it opens: runs on a 172 bpm beat; the button folds it like the phone and opens the calm one. Big colour changes come at most once a bar (1.4 s), nothing strobes.
// With reduced motion only the look changes.
(function () {
  var $ = function (i) { return document.getElementById(i); }, html = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var STEP = 60 / 172 / 4, on = false, t0 = 0, last = -1, h1 = document.querySelector('.face h1'), lock = $('lock'), key = $('flip');
  function el(tag, cls, text) { var e = document.createElement(tag); e.className = cls; if (text) e.textContent = text; return e; }
  var fold = el('div', 'fold'), top = el('i', 't'), bot = el('i', 'b'); fold.append(top, bot); document.body.appendChild(fold);
  // the paper strip Japanese books and magazines wear, down the right side
  var obi = el('div', 'obi'); obi.lang = 'ja'; obi.setAttribute('aria-hidden', 'true'); obi.appendChild(el('span', '', 'パカッと開くアンドロイド十一★'.repeat(6))); lock.appendChild(obi);
  var JP = { what: 'これは何', themes: '着せ替え', outside: '背面液晶', apps: '全部キーで', works: '動く?', ask: '質問', get: 'もうすぐ', help: '手伝って', thanks: 'ありがとう' };
  Object.keys(JP).forEach(function (k) { var j = el('span', 'jp', JP[k]); j.lang = 'ja'; j.setAttribute('aria-hidden', 'true'); $(k).appendChild(j); });
  var chop = el('span', 'chop'); chop.setAttribute('aria-hidden', 'true'); h1.appendChild(chop);

  // one bar of cuts, a sixteenth each; the whole line stands in the three bars after it
  var CUTS = [['An', 'An', 'An', 'And', 'Androin', 'Androin', '11', '11', 'fl', 'fl', 'fl', 'flip', 'flip', 'flip', 'phone', 'phone'],
              ['flip', 'pilf', 'flip', 'pilf', 'fl', 'fl', 'flip', 'flip', '11', '1', '11', '1', 'phone', 'ph', 'ph', 'phone'],
              ['パ', 'パ', 'パカ', 'パカ', 'パカパカ', 'パカパカ', 'ガ', 'ガ', 'ガラ', 'ガラ', 'ガラケー', 'ガラケー', 'フ', 'フリ', 'フリップ', 'フリップ'],
              ['フ', 'フ', 'フリ', 'flip', 'フリップ', 'flip', 'フリップ', 'flip', '11', '十一', '11', '十一', 'ケ', 'ケー', 'ケータイ', 'ケータイ']];
  function word(w, n) {
    chop.textContent = w; chop.style.transform = 'none'; var k = h1.clientWidth / chop.offsetWidth;
    chop.style.transform = 'scaleX(' + Math.min(k, 5) + ')' + (w === 'pilf' ? ' ' : '') + ' skewX(' + (n % 4 === 1 ? -9 : 0) + 'deg)';
  }
  // the golden androin slams in on the snare, in a new free spot each time (the version with all the stickers is in website/parts)
  var SPOT = [[.62, .42, -8], [.7, .5, 9], [.5, .52, 5]], sn = 0, stuck = [];
  function stick() {
    var p = SPOT[sn++ % SPOT.length], e = el('div', 'stk a'), a = new Image(); a.src = 'img/androin.gif'; a.alt = ''; e.appendChild(a);
    e.setAttribute('aria-hidden', 'true'); lock.appendChild(e); stuck.push(e);
    var small = innerWidth < 820, w = small ? 200 : Math.max(240, Math.min(innerWidth * .3, 460)), x = Math.min(p[0] * innerWidth, innerWidth - w - 100), y = p[1] * lock.clientHeight;
    if (small) {   // no free spot beside the text here: it goes in the middle of the gap between the buttons and the slider
      var r = lock.getBoundingClientRect(), top = lock.querySelector('.go').getBoundingClientRect().bottom - r.top, low = $('unroot').getBoundingClientRect(), bar = low.height ? low : $('slide').getBoundingClientRect(), gap = bar.top - r.top - top;
      w = Math.max(90, Math.min(240, (gap - 24) * 3)); x = (innerWidth - 34 - w) / 2; y = top + (gap - w * 76 / 260) / 2;
    }
    a.style.width = w + 'px'; var at = 'translate(' + x + 'px,' + y + 'px) rotate(' + p[2] + 'deg) '; e.style.transform = at;
    e.animate([{ transform: at + 'scale(2.6)' }, { transform: at + 'scale(.86)', offset: .55 }, { transform: at + 'scale(1)' }], { duration: 150, easing: 'ease-in' });
  }
  function clear() { stuck.forEach(function (e) { e.remove(); }); stuck = []; }

  // what happens on which sixteenth
  var seen = {}, vis = new IntersectionObserver(function (es) { es.forEach(function (e) { seen[e.target.id] = e.isIntersecting; }); }, { threshold: .15 }); ['lock', 'phone', 'outside'].forEach(function (i) { vis.observe($(i)); });
  function hit(n) {
    var s = n % 16, bar = (n / 16 | 0) % 4;
    if (seen.lock) {
      if (s % 4 === 0) obi.firstChild.style.transform = 'translateY(' + -((n / 4 | 0) % 15) + 'em)';
      if (bar === 0) { h1.classList.add('cut'); word(CUTS[[0, 2, 1, 3][(n / 64 | 0) % 4]][s], s); } else if (s === 0) h1.classList.remove('cut');
      if (s === 0) { lock.dataset.c = [3, 0, 2, 1][bar]; $('field').style.transform = bar % 2 ? 'scaleX(-1)' : ''; if (bar === 0) clear(); }
      if (bar === 1 && s === 4) stick();
    }
    if (seen.phone && (s === 0 || bar === 3 && s > 9 && s % 2 === 0)) $('next').click();   // the phone flips through every Android, a little fill at the end
    if (seen.phone && s % 8 === 0) $('phone').animate([{ transform: 'scale(1.035)' }, { transform: 'none' }], { duration: 200, easing: 'ease-out' });
  }
  function loop() { if (!on) return; requestAnimationFrame(loop); var n = Math.floor((now() - t0) / STEP); if (n !== last && n >= 0) { last = n; hit(n); } }
  function now() { return performance.now() / 1000; }

  // a heading stutters in once when it comes up
  var heads = new IntersectionObserver(function (es) { if (!on || still) return; es.forEach(function (e) { if (!e.isIntersecting) return; var h = e.target, f = [['scaleX(.2)', 0], ['scaleX(1.25) skewX(-14deg)', .16], ['scaleX(.2)', .32], ['translateX(-5vw) scaleX(1.12)', .48], ['scaleX(.55) skewX(10deg)', .64], ['scaleX(1.06)', .8], ['none', 1]];
    h.animate(f.map(function (k) { return { transform: k[0], offset: k[1], easing: 'steps(1,end)' }; }), { duration: STEP * 7000 }); }); }, { threshold: .6 });
  document.querySelectorAll('h2').forEach(function (h) { heads.observe(h); });

  // ---- the lid
  function wear(v) { on = v; html.classList.toggle('hyper', v); key.textContent = v ? 'Calm down' : 'Flip it'; key.setAttribute('aria-pressed', v); lock.dataset.c = 3; $('field').style.transform = ''; h1.classList.remove('cut'); clear(); dispatchEvent(new Event('resize')); if (v && !still) { t0 = now() + .12; last = -1; requestAnimationFrame(loop); } }
  function flip() {
    if (still) { wear(!on); return; } if (flip.busy) return; flip.busy = true; fold.style.visibility = 'visible';
    [top, bot].forEach(function (p) { p.animate([{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 170, easing: 'cubic-bezier(.7,0,1,.6)', fill: 'forwards' }); });
    setTimeout(function () { wear(!on); if (on) scrollTo({ top: 0, behavior: 'instant' }); [top, bot].forEach(function (p) { p.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(0)' }], { duration: 210, easing: 'cubic-bezier(0,.7,.2,1)', fill: 'forwards' }); }); setTimeout(function () { fold.style.visibility = 'hidden'; flip.busy = false; }, 230); }, 260);
  }
  key.onclick = flip;

  wear(true);   // the page opens flipped; the button goes to the calm one
  window.ponyNote = { hit: hit };
})();
