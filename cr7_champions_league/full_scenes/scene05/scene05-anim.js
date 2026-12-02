/* scene05-anim.js — أنيميشنز إضافية للمشهد 5 (لشبونة… الديسيما)
   أعلام بتتموّج · عدّادات أرقام · ظهور متتابع للإحصائيات · شريط الطريق للنهائي · شريط دقائق النهائي
   شارة هدف بتنزل على الصورة · غبار + موجات صدمة + شرارات + كونفيتي · كلمات الترجمة بتدخل كلمة كلمة.
   كل حاجة متحكَّم فيها من وقت الصوت (render(t))، فبتتزامن مع الكلام وبترجع صح لو عملت Reset.
   الصوت والتوقيتات (كائن T) ما اتلمسوش. الملف ده بيشتغل فوق scene05.html. */
(function(){
'use strict';

var stage=$('stage'),stats=$('stats');
var durNow=function(){return Number.isFinite(voice.duration)?voice.duration:T.end};
var back=function(p){p=clamp(p);return 1+2.70158*Math.pow(p-1,3)+1.70158*Math.pow(p-1,2)};
var rnd=function(i,k){var x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
var mix=function(a,b,p){return a+(b-a)*p};
var q1=function(s,r){return (r||document).querySelector(s)};
var qa=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var setText=function(el,s){if(el&&el._t!==s){el._t=s;el.textContent=s}};
var pulse=function(t,t0,d,a){var l=t-t0;return (l<0||l>d)?0:a*Math.sin(l/d*Math.PI)};
var RED='237,140,130',GOLD='247,223,169';

/* ================= CSS ================= */
var css=document.createElement('style');
css.textContent=[
'#dust,#topfx{position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none}',
'#dust{z-index:0}#topfx{z-index:9}',
/* أعلام */
'.wflag{position:relative;display:block;filter:drop-shadow(0 6px 10px rgba(0,0,0,.65))}',
'.wflag i{position:absolute;top:0;display:block;overflow:hidden}',
'.wflag i b{position:absolute;left:0;top:0;right:0;bottom:0;display:block}',
'.tm{display:flex;align-items:center;gap:14px;direction:ltr}',
'.tmf{display:block;flex:none}',
'.tmn{font:900 15px/1.2 Cairo,Tahoma,sans-serif;color:#f4efe6;letter-spacing:.04em}',
'.vsRow{display:flex;align-items:center;justify-content:space-between;margin:20px 0 4px;direction:ltr}',
'.vsRow .vs{font:700 15px/1 "Cormorant Garamond",Georgia,serif;letter-spacing:.3em;color:rgba(247,223,169,.55)}',
'.tflag{display:block;margin:0 auto 9px}',
'.scoreCaption{display:flex;justify-content:center;align-items:center;gap:12px}',
/* لوحة المقدمة */
'#introPanel .introYear{font:700 128px/.85 "Cormorant Garamond",Georgia,serif;color:#f7dfa9;letter-spacing:-.03em;text-shadow:0 10px 55px rgba(230,189,121,.25);direction:ltr}',
'#introPanel .duo{display:flex;gap:26px;margin-top:38px;direction:ltr}',
'#introPanel .atk{display:block;margin-top:34px;width:545px;height:110px;overflow:visible}',
/* عدّاد الأهداف / المباريات */
'.splitStat span{font-size:11px;letter-spacing:.1em}',
/* لوحة شالكه */
'.schStatRow .legGoals{display:block;transform-origin:50% 55%}',
/* شريط دقائق النهائي */
'.mbar{position:relative;margin-top:18px;height:92px;direction:ltr}',
'.mbarHead{display:flex;justify-content:space-between;align-items:baseline}',
'.mbarHead small{font:700 12px/1 "Cormorant Garamond",Georgia,serif;letter-spacing:.26em;color:#a99e8c}',
'.mbarHead b{font:700 36px/1 "Cormorant Garamond",Georgia,serif;color:#f7dfa9;min-width:80px;text-align:right}',
'.mtrack{position:absolute;left:0;right:0;top:54px;height:3px;background:rgba(247,223,169,.16)}',
'.mfill{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#9c7137,#f7dfa9);box-shadow:0 0 10px rgba(230,189,121,.75)}',
'.mtick{position:absolute;top:-5px;width:1px;height:13px;background:rgba(247,223,169,.38)}',
'.mtick span{position:absolute;top:20px;left:-14px;width:28px;text-align:center;font:700 11px/1 "Cormorant Garamond",Georgia,serif;color:#756f64}',
'.mgoal{position:absolute;top:-6px;width:10px;height:10px;margin-left:-5px;border-radius:50%;border:2px solid #f7dfa9;background:#f7dfa9;opacity:0;box-shadow:0 0 12px rgba(247,223,169,.8)}',
'.mgoal.r{border-color:#ed8c82;background:#ed8c82;box-shadow:0 0 12px rgba(237,140,130,.8)}',
'.mball{position:absolute;top:-11px;width:24px;height:24px;margin-left:-12px;filter:drop-shadow(0 0 7px rgba(247,223,169,.6))}',
'.mball svg{display:block;width:100%;height:100%}',
/* شارة الهدف فوق الصورة */
'#goalBadge{position:absolute;left:104px;top:140px;z-index:8;display:flex;align-items:center;gap:14px;padding:10px 18px 10px 12px;background:rgba(5,6,8,.93);border:1px solid rgba(230,189,121,.8);box-shadow:0 12px 40px rgba(0,0,0,.6),0 0 30px rgba(230,189,121,.18);opacity:0;direction:ltr;pointer-events:none;will-change:transform,opacity}',
'#goalBadge .gm{font:700 44px/1 "Cormorant Garamond",Georgia,serif;color:#f7dfa9;min-width:78px;text-align:center;border-right:1px solid rgba(247,223,169,.35);padding-right:14px}',
'#goalBadge b{display:block;font:700 19px/1.15 "Cormorant Garamond",Georgia,serif;letter-spacing:.14em;color:#f4efe6}',
'#goalBadge small{display:block;margin-top:5px;font:700 13px/1 "Cormorant Garamond",Georgia,serif;letter-spacing:.18em;color:#e6bd79}',
'#goalBadge.red{border-color:rgba(237,140,130,.85);box-shadow:0 12px 40px rgba(0,0,0,.6),0 0 30px rgba(237,140,130,.2)}',
'#goalBadge.red .gm{color:#ed8c82}#goalBadge.red small{color:#ed8c82}',
'#ptStamp{position:absolute;left:774px;top:154px;z-index:9;opacity:0;pointer-events:none}',
/* لمعة القطع بين الصور */
'#sweepBox{position:absolute;left:78px;top:120px;width:1160px;height:850px;overflow:hidden;z-index:3;pointer-events:none}',
'#sweepBox i{position:absolute;top:-10%;bottom:-10%;left:0;width:240px;opacity:0;background:linear-gradient(100deg,transparent,rgba(247,223,169,.22) 45%,rgba(255,255,255,.34) 50%,rgba(247,223,169,.22) 55%,transparent);mix-blend-mode:screen}',
/* لوحة بايرن */
'.missTrack i{will-change:transform,opacity}',
/* الكاس والأشعة */
'#trophyOverlay .rays{position:absolute;left:50%;top:44%;width:980px;height:980px;margin:-490px 0 0 -490px;border-radius:50%;opacity:0;pointer-events:none;background:repeating-conic-gradient(from 0deg,rgba(247,223,169,.2) 0deg 6deg,transparent 6deg 18deg);-webkit-mask-image:radial-gradient(circle,#000 8%,transparent 62%);mask-image:radial-gradient(circle,#000 8%,transparent 62%)}',
'#trophyOverlay svg{position:relative}',
'.cupRow{display:flex;justify-content:space-between;margin-top:20px;direction:ltr}',
'.cupRow svg{display:block;width:40px;height:56px;opacity:.14;transform:scale(.7);transform-origin:50% 100%}',
'.cupYears{margin-top:12px;font:700 12px/1 "Cormorant Garamond",Georgia,serif;letter-spacing:.24em;color:#a99e8c;direction:ltr}',
/* لوحة الـ67 */
'.cbar{position:relative;display:flex;height:16px;margin-top:30px;border:1px solid rgba(247,223,169,.3);direction:ltr;background:rgba(247,223,169,.05)}',
'.cbar i{display:block;height:100%;width:0}',
'.cbar .c1{background:linear-gradient(90deg,#6e5632,#a98650)}',
'.cbar .c2{background:linear-gradient(90deg,#f7dfa9,#fff2c9);box-shadow:0 0 16px rgba(247,223,169,.85)}',
'.cblab{display:flex;justify-content:space-between;margin-top:9px;font:700 11px/1 "Cormorant Garamond",Georgia,serif;letter-spacing:.18em;color:#a99e8c;direction:ltr}',
'.cblab span:last-child{color:#f7dfa9}',
'.ptRow5{margin-top:26px}',
/* شريط الطريق للنهائي */
'#road{position:absolute;left:1290px;top:930px;width:545px;height:104px;z-index:9;pointer-events:none;direction:ltr;opacity:0}',
'.rdLine{position:absolute;left:46px;width:454px;top:41px;height:2px;background:rgba(247,223,169,.18)}',
'.rdFill{position:absolute;left:0;top:0;height:100%;width:0;background:linear-gradient(90deg,#9c7137,#f7dfa9);box-shadow:0 0 12px rgba(230,189,121,.75)}',
'.rd{position:absolute;top:0;width:110px;margin-left:-55px;text-align:center}',
'.rdf{height:24px;width:36px;margin:0 auto}',
'.rdf svg{display:block;width:22px;height:30px;margin:-3px auto 0}',
'.rdd{position:relative;width:14px;height:14px;margin:10px auto 0;border-radius:50%;border:2px solid rgba(247,223,169,.4);background:#07090d}',
'.rdd u{position:absolute;left:-2px;top:-2px;width:14px;height:14px;border-radius:50%;border:2px solid #f7dfa9;opacity:0}',
'.rdy{margin-top:7px;font:700 20px/1 "Cormorant Garamond",Georgia,serif;color:#766f63;letter-spacing:.1em}',
'.rds{margin-top:4px;font:700 10px/1 "Cormorant Garamond",Georgia,serif;letter-spacing:.18em;color:#5d574d}',
'.rd.on .rdy{color:#f4efe6}.rd.on .rds{color:#a99e8c}',
'.rd.on .rdd{background:#f7dfa9;border-color:#f7dfa9;box-shadow:0 0 16px rgba(247,223,169,.95)}',
/* كلمات الترجمة */
'.cue .ar .w{display:inline-block;margin:0 .13em;will-change:transform,opacity}',
'.cue .ar .w.hl{color:#f7dfa9;text-shadow:0 0 30px rgba(247,223,169,.6),0 5px 28px #000}',
'.cue.red .ar .w.hl{color:#ed8c82;text-shadow:0 0 30px rgba(237,140,130,.55),0 5px 28px #000}'
].join('');
document.head.appendChild(css);

/* ================= الأعلام ================= */
var FLAGS={
 es:'<rect width="90" height="60" fill="#AA151B"/><rect y="15" width="90" height="30" fill="#F1BF00"/>',
 de:'<rect width="90" height="20" fill="#000"/><rect y="20" width="90" height="20" fill="#DD0000"/><rect y="40" width="90" height="20" fill="#FFCE00"/>',
 pt:'<rect width="36" height="60" fill="#006600"/><rect x="36" width="54" height="60" fill="#FF0000"/><circle cx="36" cy="30" r="11" fill="none" stroke="#FFCC00" stroke-width="2.4"/><path d="M30.5 23.5h11v7.5q0 5.5-5.5 8q-5.5-2.5-5.5-8z" fill="#fff" stroke="#D61F26" stroke-width="2"/><rect x="33.5" y="27" width="5" height="5" fill="#003399"/>'
};
function flagURI(code){
 return 'url("data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 60" preserveAspectRatio="none">'+FLAGS[code]+'</svg>')+'")';
}
/* العلم مقسوم شرايح رأسية، وكل شريحة بتتحرك لفوق وتحت = تموّج حقيقي */
function makeFlag(code,w,h,n){
 var el=document.createElement('div'),uri=flagURI(code),sw=w/n,S=[];
 el.className='wflag';el.style.width=w+'px';el.style.height=h+'px';
 for(var i=0;i<n;i++){
  var s=document.createElement('i'),b=document.createElement('b');
  s.style.left=(i*sw).toFixed(2)+'px';s.style.width=(sw+.7).toFixed(2)+'px';s.style.height=h+'px';
  s.style.backgroundImage=uri;s.style.backgroundSize=w+'px '+h+'px';s.style.backgroundPosition=(-i*sw).toFixed(2)+'px 0';
  s.appendChild(b);el.appendChild(s);S.push([s,b]);
 }
 return {el:el,S:S,n:n,amp:h*.08};
}
function wave(f,t,k,ph){
 k=k==null?1:k;ph=ph||0;
 for(var i=0;i<f.n;i++){
  var p=i/(f.n-1),a=t*4.6-p*3.6+ph;
  var y=Math.sin(a)*f.amp*(.2+.8*p)*k,sh=Math.cos(a)*(f.n>20?.13:.22)*(.25+.75*p)*k,st=f.S[i];
  st[0].style.transform='translateY('+y.toFixed(2)+'px)';
  st[1].style.background=sh>=0?'rgba(255,255,255,'+sh.toFixed(3)+')':'rgba(0,0,0,'+(-sh).toFixed(3)+')';
 }
}
/* كل علم بيتسجّل مع الفترة اللي بيبان فيها علشان نموّجه وقتها بس */
var FL=[];
function reg(f,a,b){FL.push({f:f,a:a,b:b,ph:FL.length*.7});return f}
function team(code,name,w,h,a,b){
 var d=document.createElement('div'),host=document.createElement('span'),s=document.createElement('span');
 d.className='tm';host.className='tmf';s.className='tmn';s.textContent=name;
 host.appendChild(reg(makeFlag(code,w,h,Math.max(8,Math.round(w/4.5))),a,b).el);
 d.appendChild(host);d.appendChild(s);return d;
}
function vsRow(c1,n1,c2,n2,a,b){
 var r=document.createElement('div');r.className='vsRow';
 var m=document.createElement('span');m.className='vs';m.textContent='VS';
 r.appendChild(team(c1,n1,54,36,a,b));r.appendChild(m);r.appendChild(team(c2,n2,54,36,a,b));return r;
}
function svgBall(){return '<svg viewBox="-10 -10 20 20"><use href="#ball"/></svg>'}

/* رمز الكاس الصغير (بيستخدم نفس تدرّج الذهب بتاع الكاس الكبير) */
var symHost=document.createElement('div');
symHost.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="cupGold2" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff4cb"/><stop offset=".33" stop-color="#d9ad65"/><stop offset=".58" stop-color="#fff0b8"/><stop offset="1" stop-color="#8d6331"/></linearGradient><symbol id="cupS" viewBox="0 0 240 340"><path d="M62 22H178L168 126Q163 184 120 198Q77 184 72 126Z" fill="url(#cupGold2)" stroke="#fff1c6" stroke-width="4"/><path d="M62 35H25Q20 111 83 128M178 35H215Q220 111 157 128" fill="none" stroke="url(#cupGold2)" stroke-width="19"/><path d="M105 195H135L145 250H95Z" fill="url(#cupGold2)"/><path d="M79 250H161V274H79Z" fill="url(#cupGold2)"/><path d="M62 277H178V301H62Z" fill="url(#cupGold2)"/></symbol></defs></svg>';
stage.insertBefore(symHost.firstChild,stage.firstChild);

/* ================= لوحة المقدمة (قبل الـ17 هدف) ================= */
var intro=document.createElement('div');intro.className='panel';intro.id='introPanel';
intro.innerHTML='<div class="introYear">2013/14</div><div class="statLabel">موسم رونالدو… كان هجوم</div><div class="statSub">UEFA CHAMPIONS LEAGUE · THE ATTACK BEGINS</div><div class="duo"></div>'+
 '<svg class="atk" viewBox="0 0 545 110"><path d="M0 100L52 86L92 94L148 62L196 76L252 38L304 56L372 20L424 34L545 6" fill="none" stroke="rgba(247,223,169,.15)" stroke-width="2"/><path id="atkPath" d="M0 100L52 86L92 94L148 62L196 76L252 38L304 56L372 20L424 34L545 6" fill="none" stroke="#f7dfa9" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" style="filter:drop-shadow(0 0 8px rgba(247,223,169,.7))"/><circle id="atkDot" r="7" fill="#fff" style="filter:drop-shadow(0 0 10px #f7dfa9)"/></svg>';
stats.appendChild(intro);
var duo=q1('.duo',intro);
duo.appendChild(team('pt','CRISTIANO RONALDO',84,56,0,T.record));
duo.appendChild(team('es','REAL MADRID',84,56,0,T.record));
var atkPath=$('atkPath'),atkDot=$('atkDot'),atkLen=atkPath.getTotalLength();
atkPath.style.strokeDasharray=atkLen;

/* ================= لوحة الـ17: عدّادات إضافية ================= */
var R=$('recordPanel'),split=q1('.splitStat',R),splitStr=null;
(function(){
 var mid=document.createElement('div');mid.style.textAlign='center';
 mid.innerHTML='<strong>0.00</strong><span> GOALS PER MATCH</span>';
 split.insertBefore(mid,split.children[1]);
 splitStr=qa('strong',split);
})();
var dotsA=qa('#mainGoalTiles i'),dotsB=qa('#rightGoalDots i'),pits=qa('#matchPitches i');
var hugeRec=q1('.huge',$('recordArt')),recNum=$('recordNumber');

/* ================= لوحة شالكه ================= */
var SC=$('schalkePanel');
SC.insertBefore(vsRow('es','REAL MADRID','de','SCHALKE 04',T.schalke,T.bayern),q1('.statLabel',SC));
var scRows=qa('.schStatRow',SC),scGoals=qa('.legGoals',SC);
var sArt=$('schalkeArt'),sLegs=qa('.leg',sArt),sLegNum=qa('.leg strong',sArt),sLegBalls=sLegs.map(function(l){return qa('.legBalls svg',l)});
var LEG=[[T.schalke+1.0,T.schalke+1.7],[T.schalkeMid+.5,T.schalkeMid+1.2]];

/* ================= لوحة بايرن ================= */
var BY=$('bayernPanel');
BY.insertBefore(vsRow('es','REAL MADRID','de','BAYERN MÜNCHEN',T.bayern,T.lisbon),$('bayernNoGoal'));
var byNum=q1('strong',$('bayernNoGoal')),bArt=$('bayernArt'),bHuge=q1('.huge',bArt),missI=qa('#missTrack i');

/* ================= لوحة النهائي: أعلام + شريط الدقائق ================= */
var F=$('finalPanel');
qa('.scoreTeam',F).forEach(function(s,i){
 var host=document.createElement('span');host.className='tflag';host.appendChild(reg(makeFlag('es',54,36,12),T.lisbon,T.decima).el);
 s.insertBefore(host,s.firstChild);
});
(function(){
 var cap=q1('.scoreCaption',F),txt=cap.textContent,host=document.createElement('span'),sp=document.createElement('span');
 cap.textContent='';host.appendChild(reg(makeFlag('pt',42,28,10),T.lisbon,T.decima).el);sp.textContent=txt;cap.appendChild(host);cap.appendChild(sp);
})();
var GM=[{m:36,at:T.final,red:1},{m:93,at:T.ramos},{m:110,at:T.bale},{m:118,at:T.marcelo},{m:120,at:T.penalty}];
var mbar=document.createElement('div');mbar.className='mbar';
mbar.innerHTML='<div class="mbarHead"><small>MATCH CLOCK</small><b>0’</b></div><div class="mtrack"><div class="mfill"></div></div>';
var mTrack=q1('.mtrack',mbar),mFill=q1('.mfill',mbar),mClock=q1('b',mbar);
[0,45,90,120].forEach(function(m){var k=document.createElement('div');k.className='mtick';k.style.left=(m/120*100)+'%';k.innerHTML='<span>'+m+'’</span>';mTrack.appendChild(k)});
GM.forEach(function(g){var d=document.createElement('div');d.className='mgoal'+(g.red?' r':'');d.style.left=(g.m/120*100)+'%';mTrack.appendChild(d);g.el=d});
var mBall=document.createElement('div');mBall.className='mball';mBall.innerHTML=svgBall();mTrack.appendChild(mBall);
F.insertBefore(mbar,q1('.finalList',F));
/* كل سطر هدف يتلف في غلاف علشان حركة الدخول ما تتخانقش مع كلاس .active */
var finalLines=qa('.finalLine',F).map(function(r){var w=document.createElement('div');w.className='rw';r.parentNode.insertBefore(w,r);w.appendChild(r);return w});
var scoreEl=q1('.score',F);
var KN=[[T.lisbon,0],[T.final,36],[T.ramos,93],[T.bale,110],[T.marcelo,118],[T.penalty,120]];
function minuteAt(t){
 if(t<=KN[0][0])return 0;
 for(var i=1;i<KN.length;i++)if(t<=KN[i][0]){var a=KN[i-1],b=KN[i];return mix(a[1],b[1],(t-a[0])/(b[0]-a[0]))}
 return 120;
}
/* شارة الهدف على الصورة */
var EV=[
 {at:T.final,dur:3.4,min:'36’',who:'DIEGO GODÍN',sub:'ATLÉTICO 1 — 0 REAL MADRID',red:1},
 {at:T.ramos,dur:2.3,min:'93’',who:'SERGIO RAMOS',sub:'1 — 1 · THE EQUALIZER'},
 {at:T.bale,dur:1.95,min:'110’',who:'GARETH BALE',sub:'2 — 1 · EXTRA TIME'},
 {at:T.marcelo,dur:2.2,min:'118’',who:'MARCELO',sub:'3 — 1'},
 {at:T.penalty,dur:3.6,min:'120’',who:'CRISTIANO RONALDO · PENALTY',sub:'4 — 1 · THE FINAL GOAL'}
];
var badge=document.createElement('div');badge.id='goalBadge';badge.innerHTML='<span class="gm"></span><span class="gt"><b></b><small></small></span>';
stage.insertBefore(badge,$('texts'));
var bgM=q1('.gm',badge),bgB=q1('b',badge),bgS=q1('small',badge),bgEv=-1;
/* علم البرتغال جنب «LISBON · 2014» */
var ptStamp=document.createElement('div');ptStamp.id='ptStamp';ptStamp.appendChild(reg(makeFlag('pt',54,36,12),T.lisbon,9999).el);
stage.insertBefore(ptStamp,$('texts'));

/* ================= لوحة الديسيما ================= */
var D=$('deciPanel'),big10=q1('.bigNumber',D),word10=$('decimaWord');
var cupRow=document.createElement('div');cupRow.className='cupRow';
for(var ci=0;ci<10;ci++)cupRow.insertAdjacentHTML('beforeend','<svg viewBox="0 0 240 340"><use href="#cupS"/></svg>');
var cupYears=document.createElement('div');cupYears.className='cupYears';cupYears.textContent='1956 → 2014 · THE TENTH';
D.insertBefore(cupRow,q1('.statLabel',D));D.insertBefore(cupYears,q1('.statLabel',D));
D.insertBefore(team('es','REAL MADRID · SPAIN',60,40,T.decima,T.career),q1('.note',D));
q1('.tm',D).style.marginTop='20px';
var cups=qa('svg',cupRow);
var rays=document.createElement('div');rays.className='rays';$('trophyOverlay').insertBefore(rays,$('trophyOverlay').firstChild);

/* ================= لوحة الـ67 ================= */
var C=$('careerPanel'),big67=q1('.bigNumber',C);
(function(){
 var bar=document.createElement('div');bar.className='cbar';bar.innerHTML='<i class="c1"></i><i class="c2"></i>';
 var lab=document.createElement('div');lab.className='cblab';lab.innerHTML='<span>50 BEFORE 2013/14</span><span>+17 THIS SEASON</span>';
 var pt=team('pt','CRISTIANO RONALDO · PORTUGAL',60,40,T.career,9999);pt.classList.add('ptRow5');
 var sub=q1('.statSub',C);
 C.insertBefore(pt,q1('.smallBadge',C));C.insertBefore(bar,q1('.smallBadge',C));C.insertBefore(lab,q1('.smallBadge',C));
 C._bar1=q1('.c1',bar);C._bar2=q1('.c2',bar);C._pt=pt;C._lab=lab;C._barEl=bar;
})();
var badge17=q1('.smallBadge',C);

/* ================= شريط الطريق للنهائي (تحت يمين) ================= */
var NODES=[
 {yr:'R16',sub:'SCHALKE',fl:'de',at:T.schalke},
 {yr:'SF',sub:'BAYERN',fl:'de',at:T.bayern},
 {yr:'FINAL',sub:'ATLÉTICO',fl:'es',at:T.lisbon},
 {yr:'WON',sub:'LA DÉCIMA',fl:null,at:T.decima}
];
var road=document.createElement('div');road.id='road';
road.innerHTML='<div class="rdLine"><div class="rdFill"></div></div>';
NODES.forEach(function(n,i){
 var d=document.createElement('div');d.className='rd';d.style.left=(46+i*151.33)+'px';
 d.innerHTML='<div class="rdf"></div><div class="rdd"><u></u></div><div class="rdy">'+n.yr+'</div><div class="rds">'+n.sub+'</div>';
 var host=q1('.rdf',d);
 if(n.fl){n.f=reg(makeFlag(n.fl,36,24,9),T.schalke-1,9999);host.appendChild(n.f.el)}
 else host.innerHTML='<svg viewBox="0 0 240 340"><use href="#cupS"/></svg>';
 n.el=d;n.dot=q1('.rdd',d);n.ring=q1('u',d);road.appendChild(d);
});
stage.appendChild(road);
var rdFill=q1('.rdFill',road);

/* ================= غبار (ورا الصور) ================= */
var dust=document.createElement('canvas');dust.id='dust';dust.width=1920;dust.height=1080;
stage.insertBefore(dust,$('photoFrame'));
var dctx=dust.getContext('2d'),DP=[];
for(var di=0;di<100;di++)DP.push({x:rnd(di,1)*1920,y:rnd(di,2)*1120,s:12+rnd(di,3)*32,r:.8+rnd(di,4)*2.5,a:.16+rnd(di,5)*.5,ph:rnd(di,6)*6.283,sw:12+rnd(di,7)*28});
function drawDust(t){
 dctx.clearRect(0,0,1920,1080);
 var by=span(T.bayern,T.lisbon,t,.8,.9)*.6,lis=smooth(T.lisbon,T.lisbon+1.2,t),n=Math.round(mix(60,100,lis));
 var tt=t+1.2*Math.max(0,t-T.lisbon),vis=smooth(.2,1.5,t);
 var Rr=Math.round(mix(230,237,by)),G=Math.round(mix(189,120,by)),B=Math.round(mix(121,110,by));
 for(var i=0;i<n;i++){
  var p=DP[i],y=(((p.y-p.s*tt)%1120)+1120)%1120-20,x=p.x+Math.sin(t*.7+p.ph)*p.sw;
  var a=p.a*(.6+.4*Math.sin(t*2+p.ph))*vis*(1+.5*lis);
  dctx.fillStyle='rgba('+Rr+','+G+','+B+','+a.toFixed(3)+')';
  dctx.beginPath();dctx.arc(x,y,p.r,0,6.2832);dctx.fill();
 }
}

/* ================= موجات صدمة + شرارات + كونفيتي (فوق كل حاجة) ================= */
var topc=document.createElement('canvas');topc.id='topfx';topc.width=1920;topc.height=1080;
stage.insertBefore(topc,$('flash'));
var tctx=topc.getContext('2d');
function loc(el,dx,dy){
 var x=0,y=0,n=el;
 while(n&&n!==stage){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent}
 return {x:x+(dx==null?el.offsetWidth/2:dx),y:y+(dy==null?el.offsetHeight/2:dy)};
}
var CENTER=function(){return {x:660,y:545}};
var SHOCK=[
 {at:T.season,pt:function(){return loc(q1('.introYear',intro),180,60)},c:GOLD,r:300},
 {at:T.record,pt:function(){return loc(recNum,100,70)},c:GOLD,r:340},
 {at:T.schalke,pt:CENTER,c:GOLD,r:520},
 {at:T.schalkeMid,pt:CENTER,c:GOLD,r:520},
 {at:T.bayern,pt:CENTER,c:RED,r:560},
 {at:T.lisbon,pt:CENTER,c:GOLD,r:760},
 {at:T.final,pt:CENTER,c:RED,r:560},
 {at:T.ramos,pt:CENTER,c:GOLD,r:640},
 {at:T.bale,pt:CENTER,c:GOLD,r:640},
 {at:T.marcelo,pt:CENTER,c:GOLD,r:640},
 {at:T.penalty,pt:CENTER,c:GOLD,r:700},
 {at:T.decima,pt:CENTER,c:GOLD,r:820},
 {at:T.career,pt:function(){return loc(big67,120,70)},c:GOLD,r:340}
];
var BURST=[
 {at:T.record+1.85,pt:SHOCK[1].pt,n:30,pow:1.1},
 {at:T.ramos,pt:CENTER,n:34,pow:1.2},
 {at:T.bale,pt:CENTER,n:30,pow:1.1},
 {at:T.marcelo,pt:CENTER,n:30,pow:1.1},
 {at:T.penalty,pt:CENTER,n:46,pow:1.5},
 {at:T.decima,pt:CENTER,n:56,pow:1.7},
 {at:T.decima+2.0,pt:function(){return loc(cups[9],20,28)},n:30,pow:.9},
 {at:T.career+1.9,pt:function(){return loc(big67,150,70)},n:34,pow:1.1}
];
var CONF=['247,223,169','230,189,121','255,255,255'];
var WAVES=[[T.decima,70],[T.dream,44]];
function drawTop(t){
 tctx.clearRect(0,0,1920,1080);
 SHOCK.forEach(function(s){
  var lt=t-s.at;if(lt<0||lt>1.5)return;
  var pt=s.pt();
  for(var k=0;k<2;k++){
   var l=lt-k*.18;if(l<0)continue;
   var p=clamp(l/1.2),e=1-Math.pow(1-p,3);
   tctx.strokeStyle='rgba('+s.c+','+(.7*(1-p)).toFixed(3)+')';
   tctx.lineWidth=Math.max(.5,7*(1-p)+1);
   tctx.beginPath();tctx.arc(pt.x,pt.y,18+e*s.r*(1-k*.35),0,6.2832);tctx.stroke();
  }
 });
 BURST.forEach(function(b){
  var dt=t-b.at;if(dt<0||dt>1.8)return;
  var pt=b.pt();
  for(var i=0;i<b.n;i++){
   var life=.8+rnd(i,13)*.9;if(dt>life)continue;
   var ang=rnd(i,11)*6.2832,sp=(140+rnd(i,12)*480)*b.pow,dist=sp*(1-Math.exp(-dt*2.2))/2.2;
   var x=pt.x+Math.cos(ang)*dist,y=pt.y+Math.sin(ang)*dist+.5*420*dt*dt,a=1-dt/life;
   tctx.fillStyle='rgba('+(i%4?GOLD:'255,255,255')+','+a.toFixed(3)+')';
   tctx.beginPath();tctx.arc(x,y,1.6+rnd(i,14)*3.2*a,0,6.2832);tctx.fill();
  }
 });
 /* كونفيتي دهبي: موجة مع «الديسيما» وموجة تانية مع «الحلم اتحقق» */
 WAVES.forEach(function(w,wi){
  if(t<w[0])return;
  for(var i=0;i<w[1];i++){
   var dt=t-(w[0]+.1+rnd(i,21+wi)*1.6);if(dt<0)continue;
   var y=-30+dt*(170+rnd(i,23)*240);if(y>1110)continue;
   var x=rnd(i,22+wi)*1920+Math.sin(dt*3+i)*26;
   tctx.save();tctx.translate(x,y);tctx.rotate(dt*(3+rnd(i,24)*6));
   tctx.fillStyle='rgba('+CONF[i%3]+',.85)';
   tctx.fillRect(-4,-7,8,14*Math.abs(Math.cos(dt*4+i))+2);tctx.restore();
  }
 });
}

/* ================= الظهور المتتابع ================= */
var ENT=[];
function E(el,a,d,kind){if(!el)return;ENT.push({el:el,a:a+d,k:kind});if(kind==='pop'||kind==='rule')el.style.transformOrigin='0 50%'}
/* المقدمة */
E(q1('.introYear',intro),T.start,.25,'wipe');E(q1('.statLabel',intro),T.start,1.0,'up');E(q1('.statSub',intro),T.start,1.4,'up');
E(duo,T.start,1.9,'up');E(q1('.atk',intro),T.start,2.5,'up');
/* 17 هدف */
E(recNum,T.record,.05,'pop');E(q1('.statLabel',R),T.record,.7,'up');E(q1('.statSub',R),T.record,1.0,'up');
E(split,T.record,1.3,'center');E($('matchPitches'),T.record,1.6,'up');
/* شالكه */
E(q1('.eyebrow',SC),T.schalke,.05,'left');E(q1('.vsRow',SC),T.schalke,.25,'center');E(q1('.statLabel',SC),T.schalke,.7,'up');
E(scRows[0],T.schalke,1.0,'right');E(scRows[1],T.schalkeMid,.1,'right');
E(q1('.note',SC),T.schalkeMid,1.8,'up');E(q1('.statSub',SC),T.schalkeMid,2.2,'up');
E(sLegs[0],T.schalke,.5,'left');E(sLegs[1],T.schalkeMid,.1,'right');
E(q1('.micro',sArt),T.schalke,.2,'up');E(q1('.sub',sArt),T.schalke,.4,'up');E(q1('.subEn',sArt),T.schalkeMid,1.8,'up');
/* بايرن */
E(q1('.eyebrow',BY),T.bayern,.05,'left');E(q1('.vsRow',BY),T.bayern,.25,'center');E($('bayernNoGoal'),T.bayern,.8,'right');
E(q1('.statLabel',BY),T.bayern,1.6,'up');E(q1('.statSub',BY),T.bayern,2.0,'up');E(q1('.note',BY),T.bayern,3.4,'up');
E(q1('.micro',bArt),T.bayern,.1,'up');E(bHuge,T.bayern,.2,'pop');E(q1('.sub',bArt),T.bayern,.9,'up');E(q1('.subEn',bArt),T.bayern,2.4,'up');
/* النهائي */
E(q1('.eyebrow',F),T.lisbon,.05,'left');E(q1('.scoreline',F),T.lisbon,.25,'center');E(q1('.scoreCaption',F),T.lisbon,.7,'up');E(mbar,T.lisbon,1.0,'up');
[T.final,T.ramos,T.bale,T.marcelo,T.penalty].forEach(function(a,i){E(finalLines[i],a,0,'right')});
/* الديسيما */
E(q1('.eyebrow',D),T.decima,.05,'left');E(big10,T.decima,.1,'pop');E(word10,T.decima,.7,'up');E(cupRow,T.decima,.2,'up');E(cupYears,T.decima,.5,'up');
E(q1('.statLabel',D),T.decima,1.0,'up');E(q1('.tm',D),T.decima,1.4,'up');E(q1('.note',D),T.decima,2.0,'up');E(q1('.statSub',D),T.decima,2.5,'up');
/* 67 */
E(q1('.eyebrow',C),T.career,.05,'left');E(big67,T.career,.1,'pop');E(C._barEl,T.career,.2,'up');E(C._lab,T.career,.3,'up');
E(q1('.statLabel',C),T.career,1.9,'up');E(q1('.statSub',C),T.career,2.2,'up');E(C._pt,T.career,2.5,'up');E(badge17,T.career,3.0,'pop');

function applyEnt(t){
 ENT.forEach(function(e){
  var el=e.el,s=el.style,lt=t-e.a,p=out(0,.75,lt),ps=el._ps||1,tr='',cp='none';
  switch(e.k){
   case 'up':tr='translateY('+((1-p)*34).toFixed(1)+'px)';break;
   case 'left':tr='translateX('+(-(1-p)*70).toFixed(1)+'px)';break;
   case 'right':tr='translateX('+((1-p)*70).toFixed(1)+'px)';break;
   case 'wipe':tr='translateX('+(-(1-p)*40).toFixed(1)+'px)';if(p<1)cp='inset(-20% '+((1-p)*100).toFixed(1)+'% -20% 0)';break;
   case 'center':tr='scaleX('+(.85+.15*p).toFixed(3)+')';if(p<1)cp='inset(0 '+((1-p)*50).toFixed(1)+'% 0 '+((1-p)*50).toFixed(1)+'%)';break;
   case 'rule':tr='scaleX('+p.toFixed(3)+')';break;
   case 'pop':tr='scale('+((.4+.6*back(lt/.7))*ps).toFixed(3)+')';break;
  }
  s.opacity=(e.k==='pop'?clamp(lt/.25):p).toFixed(3);
  s.transform=(p>=1&&e.k!=='pop'&&e.k!=='rule')?'none':tr;
  s.clipPath=cp;
 });
}

/* ================= الأرقام والعدّادات ================= */
function popScale(el,s){el.style.transform='scale('+s.toFixed(3)+')'}
function dotPop(list,n,t0,dur,base,t){
 list.forEach(function(d,i){
  var lt=t-(t0+(i+.5)/n*dur);
  d.style.transform='scale('+(lt<0?base:1+.5*Math.sin(clamp(lt/.4)*Math.PI)*(1-clamp(lt/.4)*.3)).toFixed(3)+')';
 });
}
function counts(t){
 /* ----- 17 هدف في 11 ماتش ----- */
 var p=clamp((t-T.record)/1.85);
 setText(splitStr[0],String(Math.round(p*11)));
 setText(splitStr[1],(1.55*p).toFixed(2));
 setText(splitStr[2],String(Math.round(p*17)));
 splitStr[2].style.color=p>=1?'#fff2c9':'';
 setText(hugeRec,recNum.textContent);
 var l17=t-(T.record+1.85);
 recNum._ps=1+pulse(t,T.record+1.8,.7,.22);
 hugeRec.style.transform='scale('+(1+pulse(t,T.record+1.8,.7,.1)).toFixed(3)+')';
 dotPop(dotsA,17,T.record,1.85,.68,t);dotPop(dotsB,17,T.record,1.85,.78,t);dotPop(pits,11,T.record,1.85,.82,t);

 /* ----- شالكه: هدفين + هدفين ----- */
 LEG.forEach(function(L,i){
  var v=t>=L[1]?2:t>=L[0]?1:0,s=1+pulse(t,L[0],.45,.3)+pulse(t,L[1],.45,.4);
  setText(scGoals[i],'0'+v);popScale(scGoals[i],s);
  setText(sLegNum[i],'0'+v);popScale(sLegNum[i],s);
  sLegBalls[i].forEach(function(b,j){var lt=t-L[j];b.style.transform='scale('+(lt<0?0:.4+.6*back(lt/.45)).toFixed(3)+')';b.style.opacity=clamp(lt/.15).toFixed(3)});
 });

 /* ----- بايرن: صفر + الكور بتتعدّ + علامة × ----- */
 var bx=T.bayern+2.0,nb=t>=bx?'01':'00';
 setText(byNum,nb);setText(bHuge,nb);
 var bp=pulse(t,bx,.5,.3);byNum.style.transform='scale('+(1+bp).toFixed(3)+')';bHuge._ps=1+bp*.6;
 missI.forEach(function(el,i){
  if(i<10){
   var lt=t-(T.bayern+.4+i*.13);
   el.style.opacity=(.92*clamp(lt/.15)).toFixed(3);
   el.style.transform='translateY('+(-(1-back(lt/.4))*24).toFixed(1)+'px) scale('+(lt<0?.3:.3+.7*back(lt/.4)).toFixed(3)+')';
  }else{
   var l2=t-bx,sh=(l2>=0&&l2<.5)?Math.sin(l2*70)*(1-l2/.5)*7:0;
   el.style.opacity=clamp(l2/.15).toFixed(3);
   el.style.transform='translateX('+sh.toFixed(1)+'px) scale('+(l2<0?.3:.3+.7*back(l2/.4)).toFixed(3)+')';
  }
 });

 /* ----- النهائي: النتيجة + شريط الدقائق ----- */
 var sp=0;GM.forEach(function(g){sp=Math.max(sp,pulse(t,g.at,.5,.34))});
 scoreEl.style.transform='scale('+(1+sp).toFixed(3)+')';
 scoreEl.style.textShadow=sp>.02?'0 0 '+(14+sp*60).toFixed(0)+'px rgba(247,223,169,'+Math.min(.9,sp*2.2).toFixed(2)+')':'none';
 var m=minuteAt(t);
 mFill.style.width=(m/120*100).toFixed(2)+'%';mBall.style.left=(m/120*100).toFixed(2)+'%';
 mBall.style.transform='rotate('+(m*18).toFixed(0)+'deg)';
 setText(mClock,Math.floor(m)+'’');
 GM.forEach(function(g){
  var lt=t-g.at;g.el.style.opacity=clamp(lt/.15).toFixed(3);
  g.el.style.transform='scale('+(lt<0?0:.5+.5*back(lt/.4)+pulse(t,g.at,.5,.9)).toFixed(3)+')';
 });
 /* شارة الهدف */
 var ev=-1;EV.forEach(function(e,i){if(t>=e.at&&t<e.at+e.dur)ev=i});
 if(ev!==bgEv){
  bgEv=ev;
  if(ev>=0){var e=EV[ev];setText(bgM,e.min);setText(bgB,'GOAL · '+e.who);setText(bgS,e.sub);badge.classList.toggle('red',!!e.red)}
 }
 if(ev>=0){
  var e2=EV[ev],lt2=t-e2.at,o=span(e2.at,e2.at+e2.dur,t,.25,.3);
  badge.style.opacity=o.toFixed(3);
  badge.style.transform='translate('+(-(1-back(lt2/.55))*60).toFixed(1)+'px,'+(-(1-o)*18).toFixed(1)+'px) scale('+(.85+.15*back(lt2/.55)).toFixed(3)+')';
 }else badge.style.opacity=0;

 /* ----- 10 كاسات + رقم 10 ----- */
 var ct=out(T.decima+.3,T.decima+1.9,t),n10=Math.round(10*ct);
 setText(big10,String(n10));
 big10._ps=1+pulse(t,T.decima+1.9,.7,.22);
 cups.forEach(function(c,i){
  var on=i<n10,lt=t-(T.decima+.3+(i+.5)/10*1.6),last=i===9;
  c.style.opacity=on?'1':'.14';
  var s=on?1+.45*Math.sin(clamp(lt/.4)*Math.PI)*(1-clamp(lt/.4)*.3):.7;
  if(last&&on)s*=1.22+.06*Math.sin(t*5);
  c.style.transform='scale('+s.toFixed(3)+')';
  c.style.filter=on?(last?'drop-shadow(0 0 14px rgba(247,223,169,.95))':'drop-shadow(0 0 5px rgba(247,223,169,.35))'):'none';
 });
 word10.style.letterSpacing=(.17+.35*(1-out(T.decima+.5,T.decima+2.2,t))).toFixed(3)+'em';

 /* ----- 67 هدف: عدّاد + شريط 50 + 17 ----- */
 var cf=out(T.career+.3,T.career+1.9,t),n67=Math.round(67*cf);
 setText(big67,String(n67));
 big67._ps=1+pulse(t,T.career+1.9,.7,.2);
 var w1=Math.min(cf*67,50)/67*100,w2=Math.max(0,cf*67-50)/67*100;
 C._bar1.style.width=w1.toFixed(2)+'%';C._bar2.style.width=w2.toFixed(2)+'%';
 badge17.style.letterSpacing=(.19+.08*pulse(t,T.career+3.0,.8,1)).toFixed(3)+'em';
}

/* ================= الكاس: أشعة + ظهور ================= */
function trophy(t){
 var w=span(T.decima,T.end+.2,t,.3,.3);
 rays.style.opacity=(w*.55).toFixed(3);
 rays.style.transform='rotate('+(t*7).toFixed(2)+'deg) scale('+(.7+.3*out(T.decima,T.decima+1.4,t)).toFixed(3)+')';
 var svg=q1('svg',$('trophyOverlay'));
 var fl=Math.sin(t*1.6)*7*w;
 svg.style.transform='translateY('+(40*(1-w)+fl).toFixed(1)+'px) scale('+(.8+.2*w).toFixed(3)+')';
}

/* ================= لمعة بتعدّي مع كل قطعة صورة ================= */
var sweepBox=document.createElement('div');sweepBox.id='sweepBox';sweepBox.innerHTML='<i></i>';
stage.insertBefore(sweepBox,$('texts'));
var sweepI=q1('i',sweepBox);
function sweep(t){
 var cur=null;SHOTS.forEach(function(s,i){if(i>0&&t>=s.at)cur=s});
 if(!cur){sweepI.style.opacity=0;return}
 var p=clamp((t-cur.at)/.75);
 if(p>=1){sweepI.style.opacity=0;return}
 var dir=cur.dir||1;
 sweepI.style.opacity=(.9*Math.sin(p*Math.PI)).toFixed(3);
 sweepI.style.transform='translateX('+(dir>0?lerp(-300,1260,p):lerp(1260,-300,p)).toFixed(1)+'px) skewX(-16deg)';
}

/* ================= عنوان اللوحة الصغير + الخط ================= */
var kick=$('statEyebrow'),rule0=q1('.rule',stats),KT=[0,T.record,T.schalke,T.bayern,T.lisbon,T.decima,T.career];
rule0.style.transformOrigin='0 50%';
function kicker(t){
 var th=0;KT.forEach(function(x){if(t>=x)th=x});
 var lt=t-th,p=out(0,.55,lt);
 kick.style.opacity=(.25+.75*p).toFixed(3);
 kick.style.transform='translateX('+(-(1-p)*26).toFixed(1)+'px)';
 rule0.style.transform='scaleX('+(.25+.75*out(0,.9,lt)).toFixed(3)+')';
}

/* ================= المقدمة: خط الهجوم بيطلع ================= */
function introAnim(t){
 var v=span(0.05,T.record,t,.5,.4);
 intro.style.opacity=v.toFixed(3);intro.style.transform='translateY('+(15*(1-v)).toFixed(1)+'px)';
 var y=q1('.introYear',intro);y._ps=1;
 y.style.transform=y.style.transform;
 var k=out(T.start+2.2,T.record-.6,t);
 atkPath.style.strokeDashoffset=(atkLen*(1-k)).toFixed(1);
 var pt=atkPath.getPointAtLength(atkLen*k);
 atkDot.setAttribute('cx',pt.x.toFixed(1));atkDot.setAttribute('cy',pt.y.toFixed(1));
 atkDot.style.opacity=(k>0&&v>0)?1:0;
 intro.style.filter=pulse(t,T.season,.7,1)>.02?'brightness('+(1+pulse(t,T.season,.7,.35)).toFixed(3)+')':'none';
}

/* ================= شريط الطريق ================= */
function roadAnim(t){
 var vis=smooth(T.schalke-.5,T.schalke+.3,t);road.style.opacity=vis.toFixed(3);
 road.style.transform='translateY('+((1-vis)*24).toFixed(1)+'px)';
 if(vis<=0)return;
 var u=0;[T.bayern,T.lisbon,T.decima].forEach(function(a){u+=smooth(a-.1,a+.7,t)});
 rdFill.style.width=(454*u/3).toFixed(1)+'px';
 NODES.forEach(function(n,i){
  var lt=t-n.at,on=lt>=0;
  if(n._on!==on){n._on=on;n.el.classList.toggle('on',on)}
  var p=clamp(lt/.9);
  n.dot.style.transform='scale('+(on?.6+.4*back(lt/.45)+.25*Math.max(0,1-lt/.5):1).toFixed(3)+')';
  n.ring.style.opacity=(on&&p<1)?(.9*(1-p)).toFixed(3):0;
  n.ring.style.transform='scale('+(1+p*2.6).toFixed(3)+')';
  n.el.style.opacity=(.4+.6*smooth(-.1,.4,lt)).toFixed(3);
 });
}

/* ================= الأعلام ================= */
function flags(t){
 FL.forEach(function(x){if(t>=x.a-.4&&t<=x.b+.6)wave(x.f,t,1,x.ph)});
 var v=smooth(T.lisbon,T.lisbon+.6,t),lt=t-T.lisbon,b=back(lt/.7);
 ptStamp.style.opacity=v.toFixed(3);
 ptStamp.style.transform='scale('+(.5+.5*b).toFixed(3)+')';
}

/* ================= الترجمة: كلمة كلمة ================= */
var HL=/\d|هجوم|الديسيما|لشبونة|اتحقق|المعجزة|متأخر|بايرن|مرة|العاشر|رونالدو/;
CUES.forEach(function(c){
 var ar=c.node.querySelector('.ar'),words=c.ar.split(/\s+/).filter(Boolean);
 ar.textContent='';c.words=[];
 words.forEach(function(w,i){
  var s=document.createElement('span');s.className='w'+(HL.test(w)?' hl':'');s.textContent=w;
  ar.appendChild(s);c.words.push(s);
 });
});
function cueWords(t){
 CUES.forEach(function(c){
  if(t<c.a-.05||t>c.b+.4)return;
  c.words.forEach(function(s,i){
   var lt=t-c.a-i*.075,p=out(0,.42,lt);
   s.style.opacity=p.toFixed(3);
   s.style.transform=(p>=1)?'none':'translateY('+((1-p)*20).toFixed(1)+'px) scale('+(.9+.1*p).toFixed(3)+')';
  });
 });
}

/* ================= الحلقة الرئيسية ================= */
function anim(t){
 t=clamp(t,0,durNow());
 kicker(t);introAnim(t);counts(t);applyEnt(t);trophy(t);sweep(t);roadAnim(t);flags(t);cueWords(t);drawDust(t);drawTop(t);
}
var prevRender=render;
render=function(t){prevRender(t);anim(t)};
render(0);
})();
