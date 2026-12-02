/* scene03-fx.js — إضافات المشهد 3 (موسكو… وبعدها روما)
   بتتحمّل بعد السكربت الرئيسي في scene03.html وبتلفّ دالة render().
   مفيش أي تعديل في الصوت ولا في توقيتات T — كله مربوط بنفس ساعة الصوت.

   اللي بتضيفه:
   1) علم الدولة (بيتحرك زي القماش) فوق الشمال: روسيا ← البرتغال ← إنجلترا ← إيطاليا ← إسبانيا ← إنجلترا→إسبانيا
   2) ساعة المباراة في النهائي: 26′ هدف رونالدو · 45+1′ تعادل تشيلسي · 120′ ركلات الترجيح
   3) إحصائية 42 هدف في الموسم: رقم بيعدّ + 42 مربّع بتتملي
   4) كؤوس يونايتد الأوروبية 1968 · 1999 · 2008 (التالتة بتلمع)
   5) هدّافين نهائي روما: إيتو 10′ · ميسي 70′
*/
(function () {
  'use strict';
  if (typeof render !== 'function' || typeof T === 'undefined' || typeof make !== 'function') {
    console.warn('scene03-fx: السكربت الرئيسي مش موجود'); return;
  }

  /* ───────── CSS ───────── */
  const css = `
.fxtag{display:flex;align-items:center;gap:14px;padding:8px 26px 8px 10px;background:rgba(5,6,8,.82);border:1px solid rgba(247,223,169,.55);box-shadow:0 14px 40px rgba(0,0,0,.6);text-align:left;direction:ltr}
.fxtag .fw{position:relative;width:78px;height:52px;overflow:hidden;flex:none;box-shadow:0 0 0 2px rgba(247,223,169,.85);transform-origin:0 50%}
.fxtag .fw svg{display:block;width:100%;height:100%}
.fxtag .fw i{position:absolute;inset:0;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.55) 50%,transparent 62%)}
.fxtag .fa{font:900 34px/1 Cairo,Tahoma,sans-serif;color:#f7dfa9}
.fxtag .fl{direction:rtl;text-align:left}
.fxtag .fl b{display:block;font:900 30px/1.15 Cairo,Tahoma,sans-serif;color:#f4efe6}
.fxtag .fl span{display:block;direction:ltr;font:700 17px/1.2 'Cormorant Garamond',Georgia,serif;letter-spacing:.2em;color:#f7dfa9;text-transform:uppercase}
.fxclk{display:flex;align-items:center;gap:12px;padding:6px 26px 8px 18px;background:linear-gradient(120deg,#f7dfa9,#c99a50);color:#120d05;box-shadow:0 14px 40px rgba(0,0,0,.6);transform-origin:0 50%;direction:ltr}
.fxclk u{display:block;flex:none;width:13px;height:13px;border-radius:3px;background:#d3281c;text-decoration:none;animation:fxb 1s linear infinite}
.fxclk b{font:700 56px/1 'Cormorant Garamond',Georgia,serif;font-variant-numeric:lining-nums tabular-nums;min-width:132px;text-align:left}
.fxclk span{font:900 24px/1 Cairo,Tahoma,sans-serif;direction:rtl;min-width:170px;text-align:left}
@keyframes fxb{0%,49%{opacity:1}50%,100%{opacity:.15}}
.fxtk{position:absolute;width:20px;height:24px;transform-origin:50% 100%;background:linear-gradient(#f7dfa9,#c99a50);box-shadow:0 0 12px rgba(230,189,121,.55);opacity:0}
.fxcup{position:absolute;top:0;width:120px;text-align:center;opacity:0}
.fxcup svg{display:block;margin:0 auto}
.fxcup b{display:block;margin-top:2px;font:700 36px/1 'Cormorant Garamond',Georgia,serif;color:#f7dfa9;letter-spacing:.06em;text-shadow:0 4px 18px #000}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ───────── الأعلام (SVG بسيطة، من غير صور خارجية) ───────── */
  const F = {
    ru: '<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#fff"/><rect y="13.34" width="60" height="13.33" fill="#1c57a5"/><rect y="26.67" width="60" height="13.33" fill="#d52b1e"/></svg>',
    pt: '<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#d6211f"/><rect width="24" height="40" fill="#0b7a3e"/><circle cx="24" cy="20" r="7.4" fill="#ffd21f"/><rect x="20.6" y="16" width="6.8" height="8.4" rx="2" fill="#d6211f" stroke="#fff" stroke-width=".9"/></svg>',
    gb: '<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#fff"/><rect x="26" width="8" height="40" fill="#cf142b"/><rect y="16" width="60" height="8" fill="#cf142b"/></svg>',
    it: '<svg viewBox="0 0 60 40"><rect width="20" height="40" fill="#009246"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#ce2b37"/></svg>',
    es: '<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#c60b1e"/><rect y="10" width="60" height="20" fill="#ffc400"/></svg>'
  };
  const L = {
    ru: ['روسيا', 'Russia · Moscow'], pt: ['البرتغال', 'Portugal · No. 7'], gb: ['إنجلترا', 'England'],
    it: ['إيطاليا', 'Italy · Rome'], es: ['إسبانيا', 'Spain · Barcelona'], xfer: ['من إنجلترا… لإسبانيا', 'England → Spain']
  };
  const FL = [[.15, 'ru'], [T.cr, 'pt'], [T.final, 'gb'], [T.inRome, 'it'], [T.barca, 'es'], [T.leave, 'xfer']];

  /* ───────── العناصر ───────── */
  const tag = make('fxTag', 'fxtag', '', 'texts', 'left:56px;top:24px');
  const clk = make('fxClk', 'fxclk', '<u></u><b>0′</b><span></span>', 'texts', 'left:480px;top:24px');
  const clkN = clk.querySelector('b'), clkL = clk.querySelector('span');

  make('g42', 'num', '0', 'texts', 'font-size:250px');
  make('g42L', 'ar lbl', 'هدف في كل البطولات', 'texts', '', 'Goals in all competitions');
  const tkBox = make('fxTicks', '', '', 'texts', 'width:400px;height:92px');
  const ticks = Array.from({ length: 42 }, (_, i) => {
    const d = document.createElement('div'); d.className = 'fxtk';
    d.style.left = (i % 14) * 29 + 'px'; d.style.top = ((i / 14) | 0) * 34 + 'px'; tkBox.appendChild(d); return d;
  });

  const troBox = make('fxTro', '', '', 'texts', 'width:560px;height:150px');
  const cups = ['1968', '1999', '2008'].map((y, i) => {
    const d = document.createElement('div'); d.className = 'fxcup'; d.style.left = (100 + i * 180 - 60) + 'px';
    d.innerHTML = `<svg width="100" height="100" viewBox="-66 -66 132 132"><use href="#cup" transform="scale(1.9)"/></svg><b>${y}</b>`;
    troBox.appendChild(d); return d;
  });

  make('fxScor', 'ar lbl', 'إيتو <span dir="ltr">10′</span> · ميسي <span dir="ltr">70′</span>', 'texts', 'font-size:28px;color:#f7dfa9', 'Eto’o 10′ · Messi 70′');

  /* شوية شرر + اهتزاز خفيف وقت ما الإحصائية تنزل (نفس نظام الـ HITS الموجود) */
  const A42 = T.best + .15, B42 = A42 + 1.3, TRO = T.cupLand + .35;
  HITS.push({ t: B42, x: COL, y: 480, a: 10, s: 1 }, { t: TRO + .84, x: COL, y: 282, a: 8, s: 1 });
  HITS.sort((p, q) => p.t - q.t);

  /* ───────── العلم: بيتبدّل مع الحكاية ───────── */
  let curKey = '', fws = [], gls = [], lbl = null;
  function setTag(k) {
    curKey = k;
    const [ar, en] = L[k];
    tag.innerHTML = k === 'xfer'
      ? `<div class="fw">${F.gb}<i></i></div><div class="fa">➜</div><div class="fw">${F.es}<i></i></div><div class="fl"><b>${ar}</b><span>${en}</span></div>`
      : `<div class="fw">${F[k]}<i></i></div><div class="fl"><b>${ar}</b><span>${en}</span></div>`;
    fws = [...tag.querySelectorAll('.fw')]; gls = [...tag.querySelectorAll('.fw i')]; lbl = tag.querySelector('.fl');
  }
  function drawTag(t) {
    let ent = FL[0]; FL.forEach(e => { if (t >= e[0]) ent = e });
    const k = ent[1], a = t - ent[0];
    if (k !== curKey) setTag(k);
    tag.style.opacity = a < 0 ? 0 : smooth(0, .12, a) * (1 - smooth(T.rm - .25, T.rm + .05, t));
    const q = back(0, .55, a), wv = Math.sin(t * 2.6) * 8, sk = Math.sin(t * 2.6 + 1) * 2.2;
    fws.forEach((f, i) => {
      let flip = (1 - q) * -95, op = 1, fil = 'none';
      if (k === 'xfer') {
        const a2 = T.leave + .5;
        if (i === 0) fil = `grayscale(${(.85 * smooth(a2, a2 + .5, t)).toFixed(2)})`;
        else { flip = (1 - back(a2, a2 + .55, t)) * -95; op = smooth(a2, a2 + .1, t) }
      }
      f.style.transform = `perspective(260px) rotateY(${(flip + wv).toFixed(1)}deg) skewY(${sk.toFixed(1)}deg)`;
      f.style.opacity = op; f.style.filter = fil;
    });
    gls.forEach(g => { g.style.transform = `translateX(${(((t * 60) % 220) - 110).toFixed(0)}%)` });
    if (lbl) { const p = smooth(.12, .5, a); lbl.style.opacity = p; lbl.style.transform = `translateX(${((1 - p) * -24).toFixed(1)}px)` }
    const ar = tag.querySelector('.fa'); if (ar) ar.style.transform = `translateX(${(Math.sin(t * 6) * 4).toFixed(1)}px)`;
  }

  /* ───────── ساعة النهائي ───────── */
  let lastTxt = '', lastLab = '';
  function drawClock(t) {
    const v = span(T.final, T.cupIn - .2, t, .3, .3);
    clk.style.opacity = v; if (v <= 0) return;
    const g = T.goal, c = T.hard + .15, c2 = c + .9, d = T.pens;
    let txt, lab;
    if (t < g) txt = Math.floor(26 * clamp((t - T.final) / (g - T.final))) + '′';
    else if (t < c) txt = Math.floor(lerp(26, 45, (t - g) / (c - g))) + '′';
    else if (t < c2) txt = '45+1′';
    else txt = Math.floor(lerp(46, 120, clamp((t - c2) / (d - c2)))) + '′';
    const m = parseInt(txt, 10);
    lab = t >= d ? 'ركلات الترجيح' : m >= 90 ? 'وقت إضافي' : (t >= c2 && m >= 46) ? 'الشوط التاني' : 'الشوط الأول';
    if (t >= c && t < c2) lab = 'تعادل تشيلسي';
    if (txt !== lastTxt) { lastTxt = txt; clkN.textContent = txt }
    if (lab !== lastLab) { lastLab = lab; clkL.textContent = lab }
    const pg = t >= g && t < g + .5 ? .22 * (1 - (t - g) / .5) : 0, pe = t >= c && t < c + .5 ? .22 * (1 - (t - c) / .5) : 0;
    clk.style.transform = `scale(${(1 + pg + pe).toFixed(3)})`;
  }

  /* ───────── 42 هدف في الموسم ───────── */
  function drawStats(t) {
    const pc = out(A42, B42, t), n = Math.round(42 * pc);
    if (el.g42._n !== n) { el.g42._n = n; el.g42.textContent = n }
    const ov = span(A42, T.eight - .1, t, .2, .25), pl = t >= B42 ? .14 * (1 - smooth(B42, B42 + .35, t)) : 0;
    put('g42', COL, 480, ov, slam(A42, t, 2.2, .3) * (1 + pl));
    put('g42L', COL, 650, span(A42 + .35, T.eight - .1, t, .3, .2), back(A42 + .35, A42 + .85, t));
    put('fxTicks', COL, 800, span(A42 + .1, T.eight - .1, t, .2, .25));
    const glow = t >= B42 && t < B42 + .6 ? 1 - (t - B42) / .6 : 0;
    ticks.forEach((d, i) => {
      const p = clamp(pc * 42 - i);
      d.style.opacity = p > 0 ? 1 : 0; d.style.transform = `scaleY(${p.toFixed(2)})`;
      d.style.filter = glow ? `brightness(${(1 + glow * .7).toFixed(2)})` : 'none';
    });
  }

  /* ───────── كؤوس يونايتد ───────── */
  function drawCups(t) {
    put('fxTro', COL, 280, span(TRO, T.year + .2, t, .1, .3));
    const a3 = TRO + .84;
    cups.forEach((c, i) => {
      const a0 = TRO + i * .42, s = back(a0, a0 + .5, t);
      let o = smooth(a0, a0 + .15, t); if (i < 2) o *= 1 - .3 * smooth(a3, a3 + .3, t);
      c.style.opacity = o;
      c.style.transform = `translateY(${((1 - s) * -40).toFixed(1)}px) scale(${(.6 + .4 * s).toFixed(3)})`;
      c.style.filter = i === 2 && t > a3 ? `drop-shadow(0 0 ${(10 + 8 * Math.sin(t * 5)).toFixed(1)}px rgba(247,223,169,.95))` : 'none';
    });
  }

  function fx(t) {
    drawTag(t); drawClock(t); drawStats(t); drawCups(t);
    put('fxScor', COL, 520, span(T.two + .3, T.bigger - .2, t, .3, .3), back(T.two + .3, T.two + .8, t));
  }

  /* لفّ render: الأصلي الأول وبعده الإضافات (لو حصل خطأ بيتسجّل مرة واحدة ومش بيوقّف المشهد) */
  const baseRender = render;
  window.render = function (t) {
    baseRender(t);
    try { fx(t) } catch (e) { if (!fx.err) { fx.err = 1; console.error('scene03-fx', e) } }
  };
  window.render(typeof voice !== 'undefined' && !voice.paused ? voice.currentTime : 0);
})();
