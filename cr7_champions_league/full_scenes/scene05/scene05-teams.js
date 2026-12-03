/* scene05-teams.js — الفرق الحقيقية (شارات الأندية) + نتيجة كل مباراة + مين سجّل
   على نمط المشهدين 3 و4. كل حاجة متحكَّم فيها من وقت الصوت (render(t)).
   الصوت والتوقيتات (كائن T) ما اتلمسوش. الملف بيشتغل فوق scene05.html و scene05-anim.js.
   لو حطيت شعار رسمي PNG في assets/crests/ بيحل محل الرسمة تلقائي:
   real-madrid.png · schalke-04.png · bayern-munich.png · atletico-madrid.png */
(function(){
'use strict';

var stage=$('stage');
var q1=function(s,r){return (r||document).querySelector(s)};
var qa=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var bk=function(p){p=clamp(p);return 1+2.70158*Math.pow(p-1,3)+1.70158*Math.pow(p-1,2)};
var setText=function(el,s){if(el&&el._t!==s){el._t=s;el.textContent=s}};

/* ================= رسمات الشارات (مرة واحدة، وبعدين use) ================= */
var SH='M4 4H146V100Q146 152 75 174Q4 152 4 100Z';
var F='font-family="Cairo,Tahoma,sans-serif" font-weight="900" text-anchor="middle"';
var defs=document.createElement('div');
defs.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+
 '<clipPath id="crShield"><path d="'+SH+'"/></clipPath>'+
 '<pattern id="crBayP" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="translate(75 89) rotate(45)"><rect width="30" height="30" fill="#fff"/><rect width="15" height="15" fill="#0a58a8"/><rect x="15" y="15" width="15" height="15" fill="#0a58a8"/></pattern>'+
 '<clipPath id="crBayC"><circle cx="75" cy="89" r="50"/></clipPath>'+
 '<path id="crBayT" d="M75 89m-61 0a61 61 0 1 1 122 0a61 61 0 1 1 -122 0"/>'+
 /* ريال مدريد */
 '<symbol id="cr_rm" viewBox="0 0 150 178"><path d="'+SH+'" fill="#f4f4f6" stroke="#e6bd79" stroke-width="6"/><text x="75" y="92" '+F+' font-size="28" fill="#10131a">REAL</text><text x="75" y="124" '+F+' font-size="28" fill="#10131a">MADRID</text></symbol>'+
 /* شالكه 04 */
 '<symbol id="cr_sch" viewBox="0 0 150 178"><path d="'+SH+'" fill="#004d9d"/><path d="M14 14H136V99Q136 143 75 163Q14 143 14 99Z" fill="none" stroke="#fff" stroke-width="3"/><text x="75" y="60" '+F+' font-size="22" letter-spacing="3" fill="#fff">SCHALKE</text><text x="75" y="125" '+F+' font-size="54" fill="#fff">S04</text><path d="'+SH+'" fill="none" stroke="#e6bd79" stroke-width="6"/></symbol>'+
 /* بايرن ميونخ */
 '<symbol id="cr_bay" viewBox="0 0 150 178"><circle cx="75" cy="89" r="70" fill="#d3122a"/><circle cx="75" cy="89" r="66" fill="#0a58a8" stroke="#fff" stroke-width="3"/><text font-family="Cairo,Tahoma,sans-serif" font-weight="800" font-size="11" letter-spacing="1.5" fill="#fff"><textPath href="#crBayT" startOffset="6%">FC BAYERN MÜNCHEN</textPath></text><circle cx="75" cy="89" r="52" fill="#fff"/><rect x="25" y="39" width="100" height="100" fill="url(#crBayP)" clip-path="url(#crBayC)"/><circle cx="75" cy="89" r="50" fill="none" stroke="#0a58a8" stroke-width="2"/></symbol>'+
 /* أتلتيكو مدريد */
 '<symbol id="cr_atm" viewBox="0 0 150 178"><g clip-path="url(#crShield)"><rect width="150" height="178" fill="#fff"/><rect x="0" width="30" height="178" fill="#cb3524"/><rect x="60" width="30" height="178" fill="#cb3524"/><rect x="120" width="30" height="178" fill="#cb3524"/><rect width="150" height="62" fill="#1b2f6b"/></g><path d="'+SH+'" fill="none" stroke="#e6bd79" stroke-width="6"/><text x="75" y="40" '+F+' font-size="17" letter-spacing="1" fill="#fff">ATLÉTICO</text><text x="75" y="118" '+F+' font-size="38" fill="#1b2f6b" stroke="#fff" stroke-width="4" paint-order="stroke">ATM</text></symbol>'+
 '</defs></svg>';
stage.insertBefore(defs.firstChild,stage.firstChild);

var PNG={rm:'assets/crests/real-madrid.png',sch:'assets/crests/schalke-04.png',bay:'assets/crests/bayern-munich.png',atm:'assets/crests/atletico-madrid.png'};
var NAME={rm:'REAL MADRID',sch:'SCHALKE 04',bay:'BAYERN MÜNCHEN',atm:'ATLÉTICO MADRID'};
var loaded={},inst=[];
/* شارة بارتفاع h (نسبة الشارة 150×178). لو PNG رسمي موجود بيحل محل الرسمة */
function crest(key,h){
 var w=Math.round(h*150/178),el=document.createElement('span');
 el.className='crst';el.style.cssText='display:inline-block;flex:none;width:'+w+'px;height:'+h+'px;vertical-align:middle;filter:drop-shadow(0 6px 14px rgba(0,0,0,.65))';
 var rec={el:el,key:key};inst.push(rec);paint(rec);return el;
}
function paint(rec){
 var el=rec.el;
 if(loaded[rec.key]){el.innerHTML='';var im=document.createElement('img');im.src=PNG[rec.key];im.style.cssText='display:block;width:100%;height:100%;object-fit:contain';el.appendChild(im)}
 else el.innerHTML='<svg viewBox="0 0 150 178" style="display:block;width:100%;height:100%"><use href="#cr_'+rec.key+'"/></svg>';
}
Object.keys(PNG).forEach(function(k){
 var im=new Image();
 im.onload=function(){if(im.naturalWidth>20){loaded[k]=1;inst.forEach(function(r){if(r.key===k)paint(r)})}};
 im.src=PNG[k];
});

/* ================= CSS ================= */
var css=document.createElement('style');
css.textContent=[
'.mcWrap{display:flex;gap:20px;justify-content:center;width:1040px;margin-top:30px;direction:ltr}',
'.mc{width:510px;opacity:0;border:1px solid rgba(247,223,169,.3);background:linear-gradient(150deg,rgba(18,24,38,.9),rgba(6,9,15,.9));padding:18px 22px 14px;box-shadow:0 18px 50px rgba(0,0,0,.55);will-change:transform,opacity}',
'.mc .mh{text-align:center}',
'.mc .mh .har{display:block;font:900 18px/1.3 Cairo,Tahoma,sans-serif;color:#f4efe6;direction:rtl}',
'.mc .mh .hen{display:block;margin-top:3px;font:700 14px/1.3 "Cormorant Garamond",Georgia,serif;letter-spacing:.2em;color:#e6bd79}',
'.mc .mt{display:flex;align-items:center;justify-content:space-between;margin:12px 0 10px}',
'.mc .tm2{display:flex;flex-direction:column;align-items:center;gap:7px;width:150px}',
'.mc .tm2 b{font:800 13px/1.2 Cairo,Tahoma,sans-serif;letter-spacing:.06em;color:#f4efe6;text-align:center}',
'.mc .sc{font:700 78px/1 "Cormorant Garamond",Georgia,serif;color:#f7dfa9;white-space:nowrap;text-shadow:0 0 30px rgba(230,189,121,.25)}',
'.mc .sc small{font-size:38px;color:rgba(247,223,169,.5);margin:0 10px}',
'.mc .ml{display:grid;grid-template-columns:58px 1fr 44px;gap:8px;align-items:center;padding:7px 8px;border-top:1px solid rgba(247,223,169,.13);opacity:0}',
'.mc .ml .m{font:700 22px/1 "Cormorant Garamond",Georgia,serif;color:#e6bd79}',
'.mc .ml .n{font:800 17px/1.25 Cairo,Tahoma,sans-serif;color:#f4efe6;text-align:right;direction:rtl}',
'.mc .ml .t{font:700 11px/1 "Cormorant Garamond",Georgia,serif;letter-spacing:.1em;color:#a99e8c;text-align:right}',
'.mc .ml.r9 .m,.mc .ml.r9 .n{color:#f7dfa9}',
'.mc .ml.r9{background:linear-gradient(90deg,rgba(230,189,121,.14),transparent)}',
'.mc .ml.op .m,.mc .ml.op .n{color:#ed8c82}',
'.mc .ml.op .t{color:#ed8c82}',
'.mc .ml.x{background:linear-gradient(90deg,rgba(207,91,80,.16),transparent)}',
'.mc .ml.x .m{color:#ed8c82}',
'.mc .ml.x .n{color:#ed8c82}',
'#bayernArt .huge{font-size:120px!important;margin:24px 0 10px!important}',
'#bayernArt .sub{font-size:28px!important}',
'#schalkeArt .sub{font-size:34px!important;margin-top:16px!important}',
'.cb5{position:absolute;z-index:6;width:150px;opacity:0;text-align:center;pointer-events:none;will-change:transform,opacity}',
'.cb5 .cbn{margin-top:8px;font:700 19px/1.2 "Cormorant Garamond",Georgia,serif;letter-spacing:.16em;color:#f7dfa9;text-shadow:0 3px 14px #000;white-space:nowrap}',
'#finalPanel .tflag{display:flex;justify-content:center;margin:0 auto 9px}',
'.finalLine{grid-template-columns:57px 1fr 138px!important}',
'.finalLine .club{display:flex;align-items:center;justify-content:flex-end;gap:6px}',
'.tm .crst{margin-right:2px}'
].join('');
document.head.appendChild(css);

/* ================= كروت نتيجة المباراة ================= */
/* خط الهدف: [الدقيقة, الاسم, الجانب h/a, رونالدو؟] — الجانب = صاحب الأرض (يسار) أو الضيف (يمين) */
function buildCard(o){
 var d=document.createElement('div');d.className='mc';
 d.innerHTML='<div class="mh"><span class="har">'+o.head[0]+'</span><span class="hen">'+o.head[1]+'</span></div><div class="mt"><div class="tm2"><span class="hc"></span><b>'+NAME[o.h]+'</b></div><div class="sc"><span class="s1">0</span><small>—</small><span class="s2">0</span></div><div class="tm2"><span class="ac"></span><b>'+NAME[o.a]+'</b></div></div><div class="mls"></div>';
 q1('.hc',d).appendChild(crest(o.h,84));q1('.ac',d).appendChild(crest(o.a,84));
 var ls=q1('.mls',d);o.rows=[];
 o.lines.forEach(function(L){
  var r=document.createElement('div'),own=L[2]==='x'?'':(L[2]==='h'?o.h:o.a);
  r.className='ml'+(L[3]?' r9':'')+(own&&own!=='rm'?' op':'')+(L[2]==='x'?' x':'');
  r.innerHTML='<span class="m">'+L[0]+'</span><span class="n">'+L[1]+'</span><span class="t">'+(own?({rm:'RMA',sch:'S04',bay:'FCB',atm:'ATM'})[own]:'')+'</span>';
  ls.appendChild(r);o.rows.push({el:r,side:L[2]});
 });
 o.el=d;o.s1=q1('.s1',d);o.s2=q1('.s2',d);return d;
}
var CARDS={
 sch:[
  {h:'sch',a:'rm',base:T.schalke+.45,step:.27,head:['ذهاب دور الـ16','26 FEB 2014 · GELSENKIRCHEN'],
   lines:[["13’",'بنزيما','a'],["21’",'بيل','a'],["52’",'رونالدو','a',1],["57’",'بنزيما','a'],["69’",'بيل','a'],["89’",'رونالدو','a',1],["90’",'هونتيلار','h']]},
  {h:'rm',a:'sch',base:T.schalkeMid+.3,step:.4,head:['إياب دور الـ16','18 MAR 2014 · BERNABÉU'],
   lines:[["21’",'رونالدو','h',1],["31’",'هوغلاند','a'],["74’",'رونالدو','h',1],["75’",'موراتا','h']]}
 ],
 bay:[
  {h:'rm',a:'bay',base:T.bayern+.9,step:.5,head:['ذهاب نصف النهائي','23 APR 2014 · BERNABÉU'],
   lines:[["19’",'بنزيما','h'],["—",'رونالدو: من غير هدف','x']]},
  {h:'bay',a:'rm',base:T.bayern+3.4,step:.4,head:['إياب نصف النهائي','29 APR 2014 · ALLIANZ ARENA'],
   lines:[["16’",'راموس','a'],["20’",'راموس','a'],["34’",'رونالدو','a',1],["90’",'رونالدو','a',1]]}
 ]
};
var allCards=[];
(function(){
 var sArt=$('schalkeArt'),bArt=$('bayernArt');
 /* نخبّي لوحات الأرقام القديمة (لسه بتتحدّث في الخلفية بدون ضرر) ونحط الكروت مكانها */
 var legs=q1('.legs',sArt);legs.style.display='none';
 var wrapS=document.createElement('div');wrapS.className='mcWrap';
 CARDS.sch.forEach(function(o){wrapS.appendChild(buildCard(o));allCards.push(o)});
 sArt.insertBefore(wrapS,legs);
 var mt=$('missTrack');mt.style.display='none';
 var wrapB=document.createElement('div');wrapB.className='mcWrap';
 CARDS.bay.forEach(function(o){wrapB.appendChild(buildCard(o));allCards.push(o)});
 bArt.insertBefore(wrapB,mt);
})();
function cardsAnim(t){
 allCards.forEach(function(o,ci){
  var lt=t-(o.base-.35),p=out(0,.55,lt);
  o.el.style.opacity=p.toFixed(3);
  o.el.style.transform='translateY('+((1-p)*36).toFixed(1)+'px)';
  var s1=0,s2=0;
  o.rows.forEach(function(r,i){
   var l=t-(o.base+i*o.step),q=out(0,.35,l);
   r.el.style.opacity=q.toFixed(3);
   r.el.style.transform=q>=1?'none':'translateX('+((1-q)*40).toFixed(1)+'px)';
   if(l>=0){if(r.side==='h')s1++;else if(r.side==='a')s2++}
  });
  setText(o.s1,String(s1));setText(o.s2,String(s2));
  /* نبضة عند كل هدف */
  var pu=0;o.rows.forEach(function(r,i){var l=t-(o.base+i*o.step);if(l>=0&&l<.4&&r.side!=='x')pu=Math.max(pu,Math.sin(l/.4*Math.PI))});
  q1('.sc',o.el).style.transform='scale('+(1+.16*pu).toFixed(3)+')';
 });
}

/* ================= شارات كبيرة فوق الصورة وقت النهائي (زي scene04) ================= */
var CB={oppX:1118,rmX:946,y:228};
var cb={};
['rm','atm'].forEach(function(k){
 var d=document.createElement('div');d.className='cb5';
 d.appendChild(crest(k,178));
 var n=document.createElement('div');n.className='cbn';n.textContent=k==='atm'?'ATLÉTICO':NAME[k];d.appendChild(n);
 stage.insertBefore(d,$('texts'));cb[k]=d;
});
var popS=function(a,t){var x=clamp((t-a)/.5);return x<1?1+(1-x)*(1-x)*.8*Math.cos(x*5):1};
function finalCrests(t){
 var a=T.lisbon,b=T.penalty-.1,o=span(a,b,t,.3,.35);
 ['rm','atm'].forEach(function(k){
  var d=cb[k],s=.76*popS(a,t),x=k==='rm'?CB.rmX:CB.oppX,gray=0,glow=10;
  if(k==='rm'){
   /* متأخر 0–1 من 36’ لحد هدف راموس: الشارة باهتة */
   var down=smooth(T.final+.9,T.final+1.4,t)*(1-smooth(T.ramos,T.ramos+.4,t));
   gray=down*.85;glow=down>0?0:12+7*Math.sin(t*3);
  }else{glow=14*(1-out(a,a+1.4,t))+6}
  d.style.opacity=clamp(o).toFixed(3);
  d.style.left=x+'px';d.style.top=CB.y+'px';
  d.style.transform='translate(-50%,-50%) scale('+s.toFixed(3)+')';
  d.style.filter=(gray?'grayscale('+gray.toFixed(2)+') brightness('+(1-.4*gray).toFixed(2)+') ':'')+(glow?'drop-shadow(0 0 '+glow.toFixed(0)+'px rgba(247,223,169,.95))':'');
 });
}

/* ================= شارات في لوحات اليمين ================= */
function swapTeam(tm,key,h){
 var host=q1('.tmf',tm);if(!host)return;
 host.innerHTML='';host.appendChild(crest(key,h));
}
(function(){
 /* شالكه / بايرن: صف VS */
 [['schalkePanel','sch'],['bayernPanel','bay']].forEach(function(x){
  var tms=qa('.vsRow .tm',$(x[0]));
  if(tms[0])swapTeam(tms[0],'rm',64);
  if(tms[1])swapTeam(tms[1],x[1],64);
 });
 /* المقدمة + الديسيما: ريال مدريد */
 qa('#introPanel .tm,#deciPanel .tm').forEach(function(tm){
  if(/REAL MADRID/.test(tm.textContent))swapTeam(tm,'rm',tm.parentNode.id==='deciPanel'?56:64);
 });
 /* النهائي: رأس النتيجة + سطور الهدافين */
 var fh=qa('#finalPanel .scoreTeam');
 [['rm',0],['atm',1]].forEach(function(x){
  var s=fh[x[1]];if(!s)return;
  var old=q1('.tflag',s);if(old)old.innerHTML='';
  else{old=document.createElement('span');old.className='tflag';s.insertBefore(old,s.firstChild)}
  old.appendChild(crest(x[0],66));
 });
 qa('#finalPanel .finalLine .club').forEach(function(c){
  var k=/ATL/.test(c.textContent)?'atm':'rm',txt=c.textContent;
  c.textContent='';var sp=document.createElement('span');sp.textContent=txt;
  c.appendChild(sp);c.appendChild(crest(k,26));
 });
})();

/* ================= الحلقة ================= */
function teams(t){cardsAnim(t);finalCrests(t)}
var prev=render;
render=function(t){prev(t);teams(clamp(t,0,Number.isFinite(voice.duration)?voice.duration:T.end))};
render(0);
})();
