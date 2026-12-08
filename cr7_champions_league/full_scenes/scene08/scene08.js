/* SCENE 08 — بعد ريال مدريد: يوفنتوس · الخروجات · العودة ليونايتد · الـ 140 | الصوت (scene08.wav) هو الساعة الرئيسية
   كل شاشة = فكرة واحدة. الصور في photos.js، الخامات من ../scene07/scene07-lib.js، الشعارات والألواح من ../scene07/scene07-teams.js.
   ⚠️ التوقيتات التقديرية: الـ JSON كاتب 38.6 ث والـ wav فعليًا 77.23 ث (3,707,084 بايت ÷ 48,000). مقدرتش أشغّل silencedetect على الملف،
   فالبدايات دي متوزّعة على نص التعليق (الأحرف + الوقفات) على مدة الملف الحقيقية. راجعها بالسمع (اضغط D لعرض الوقت) وعدّل الأرقام اللي تحت بس. */
'use strict';
const T={start:0,
  farewell:0, present:7.4, juv14:9.2, hat:12.6, hatTrick:22.4,
  away:27.6, ajax:30.7, lyon:32.2, porto:33.3,
  united:35.0, first:41.0, record:47.2, five:57.3, tl:61.6, stadium:68.1, end:77.23};

/* ───── حركة مشتركة (نفس مشهد 7) ───── */
const pop=(n,x,y,at,t,k=1,r=0)=>{const p=back(at,at+.5,t);around(n,x,y,clamp(p,.001,1.2)*k,r);n.style.opacity=clamp(p*2.5)};
const slide=(n,at,t,dx,dy=0)=>{const p=back(at,at+.55,t);tf(n,`translate(${((1-p)*dx).toFixed(1)} ${((1-p)*dy).toFixed(1)})`);n.style.opacity=clamp(out(at,at+.22,t))};
const label=(s,at,txt,x,y,size=26)=>text(s,at,'kicker',txt,x,y,`font-size:${size}px;letter-spacing:.34em`);
const bump=(t,at,d=.3)=>Math.max(0,1-Math.abs(t-at)/d);
const gt=(p,x,y,str,size,extra={})=>E(p,'text',Object.assign({x,y,'text-anchor':'middle',fill:'url(#goldG)',style:`${NUM};font-weight:700;font-size:${size}px`},extra),str);
const small=(p,x,y,str,size=26,sp=6)=>E(p,'text',{x,y,'text-anchor':'middle',fill:'#f3d9a4',style:`${SERIF};font-weight:600;font-size:${size}px;letter-spacing:${sp}px`},str);
const mix=(...f)=>t=>f.forEach(g=>g&&g(t));

/* ═════ الصور: برواز دهب، المقاس من نسبة الصورة الأصلية، من غير قص أو مط ═════ */
const BOX={cx:960,cy:520,w:1300,h:620};
function geo(key,box,cap){
  const p=PHOTOS[key],nw=p.img?p.img.naturalWidth:p.dim[0],nh=p.img?p.img.naturalHeight:p.dim[1];
  const k=Math.min(box.w/nw,box.h/nh,cap||p.cap||1.6),w=Math.round(nw*k),h=Math.round(nh*k),l=Math.round(box.cx-w/2),t=Math.round(box.cy-h/2);
  return {w,h,l,t,r:l+w,b:t+h,cx:box.cx,cy:box.cy,real:!!p.img};
}
const EMB={pitch:['-13 -9 26 18','#pitch'],ball:['-11 -11 22 22','#ball'],cup:['-56 -50 112 100','#cup']};
function fallbackHTML(p){const e=EMB[p.emblem]||EMB.ball;return `<div class="fbin"><svg viewBox="${e[0]}" class="fbe"><use href="${e[1]}"/></svg><span class="fbt">${p.tag}</span></div>`}
function addCard(s,key,at,o){
  const g=geo(key,o.box||BOX,o.cap),p=PHOTOS[key],d=document.createElement('div');
  d.className='card'+(g.real?'':' fb');d.style.cssText=`width:${g.w}px;height:${g.h}px;left:${g.l}px;top:${g.t}px`;
  d.innerHTML='<div class="gf"></div>';
  if(g.real){const im=p.img.cloneNode();im.referrerPolicy='no-referrer';d.appendChild(im)}else d.insertAdjacentHTML('beforeend',fallbackHTML(p));
  d.insertAdjacentHTML('beforeend','<i></i><b></b><b></b><b></b><b></b>');
  s.d.insertBefore(d,s.svg);
  s.cards.push({key,at,enter:o.enter,until:o.until,dur:o.dur||.7,zoom:o.zoom==null?.0035:o.zoom,fx:o.fx,el:d});
  return g;
}
function photoScreen(o){
  const s=shot(o.a,o.b),bg=ADD(s.d,'svg',{class:'layer',viewBox:'0 0 1920 1080'});s.d.insertBefore(bg,s.d.firstChild);
  const rc=o.rays||[960,520];rays(bg,rc[0],rc[1],300,1100,48);
  const g=addCard(s,o.key,o.a+(o.delay||0),{enter:o.enter,until:o.b,box:o.box,cap:o.cap,dur:o.dur,zoom:o.zoom,fx:o.fx});
  if(o.kicker)label(s,o.a+.1,o.kicker,o.kx||960,92,26);
  const gl=glints(s,[[g.l+24,g.t+40,o.a+.9],[g.r-30,g.b-24,o.a+1.9],[g.cx,g.t-8,o.a+2.9]]);
  return {s,g,gl};
}
/* ختم دهب (ميدالية + رقم معدني) */
function seal(s,x,y,r,at,txt,sub,size){
  const g=G(s.svg);medallion(g,x,y,r);
  const n=text(s,at+.15,'num',txt||'',x,y-(sub?r*.12:0),`font-size:${size||Math.round(r*1.0)}px`);n.pop=true;
  if(sub)text(s,at+.35,'kicker',sub,x,y+r*.55,`font-size:${Math.round(r*.15)}px;letter-spacing:.22em`);
  return {g,n,x,y,r,at};
}
/* لوحة معدنية بعنوان */
function plate(s,x,y,w,at,txt,size=62,h=118){
  const g=G(s.svg);slab(g,x-w/2,y-h/2,w,h,30);
  const n=text(s,at+.12,'title',txt,x,y+2,`font-size:${size}px`);n.pop=true;
  return {g,n,x,y,at};
}
/* شريط الخروجات: أياكس · ليون · بورتو (idx = الخروج الحالي، -1 = لسه) */
function tracker(s,at,idx){
  const names=['AJAX 2019','LYON 2020','PORTO 2021'],xs=[660,960,1260],y=925,items=names.map((nm,i)=>{
    const g=G(s.svg);slab(g,xs[i]-135,y,270,84,22);small(g,xs[i],y+53,nm,26,5);
    const x=line(g,`M${xs[i]-112} ${y+14}L${xs[i]+112} ${y+70}`,7,{stroke:'#a50d18'});return {g,x,i}});
  return t=>items.forEach(o=>{const base=o.i<idx?.55:o.i===idx?1:.3;o.g.style.opacity=base*out(at,at+.3,t);
    reveal(o.x,o.i<idx?1:o.i===idx?out(at+.35,at+.75,t):0)});
}

/* ═════ 1 · نهاية حقبة: ريال مدريد + علامة استفهام (العدّاد قرب يقف؟) ═════ */
function scFarewell(){
  const a=T.farewell,qAt=a+3.0;
  const {s,g,gl}=photoScreen({a,b:T.present,key:'farewell',enter:'dissolve',dur:1.2,zoom:.004,box:{cx:600,cy:540,w:780,h:720},rays:[1400,500],kicker:'Real Madrid · Kyiv 2018',kx:600});
  const cx=1400,q=G(s.svg);pool(q,cx,740,230);medallion(q,cx,470,200);
  const n=text(s,qAt,'num','?',cx,458,'font-size:260px');n.pop=true;
  const t1=text(s,a+1.2,'title','THE END OF AN ERA',cx,840,'font-size:62px;letter-spacing:.1em');
  s.draw=mix(gl,t=>{pop(q,cx,470,qAt-.05,t)});
}

/* ═════ 2 · يوفنتوس: صفحة جديدة (قصير) ═════ */
function scPresent(){
  const a=T.present;
  const {s,g,gl}=photoScreen({a,b:T.juv14,key:'present',enter:'rise',dur:.55,zoom:.004,box:{cx:620,cy:530,w:1000,h:660},rays:[1470,470],kicker:'New chapter · Juventus',kx:620});
  const cx=1470,c=club(s.svg,'juv',cx,420,190);
  const pl=plate(s,cx,760,600,a+.45,'JULY 2018',58,116);
  s.draw=mix(gl,t=>{pop(c,cx,420,a+.2,t);slide(pl.g,pl.at,t,0,60)});
}

/* ═════ 3 · 14 هدف مع يوفنتوس: عدّاد ═════ */
function scJuv14(){
  const a=T.juv14;
  const {s,g,gl}=photoScreen({a,b:T.hat,key:'action',enter:'wipeL',dur:.6,zoom:.004,box:{cx:620,cy:530,w:1000,h:660},rays:[1480,450],kicker:'Champions League · Juventus',kx:620});
  const cx=1480,m=seal(s,cx,430,190,a+.2,'0','UCL GOALS',150);
  const pl=plate(s,cx,790,600,a+.6,'2018 – 2021',58,116);
  s.draw=mix(gl,t=>{pop(m.g,cx,430,m.at,t);slide(pl.g,pl.at,t,0,60);
    const c=Math.round(14*out(a+.4,a+1.9,t));m.n.d.textContent=c;m.n.k=1+.1*bump(t,a+1.9,.3)});
}

/* ═════ 4 · هاتريك أتلتيكو: الصورة + لوحة الذهاب 0–2 ═════ */
function scHat(){
  const a=T.hat,at=a+6.2;
  const {s,g,gl}=photoScreen({a,b:T.hatTrick,key:'hat',enter:'split',dur:.95,zoom:.006,box:{cx:640,cy:530,w:1000,h:660},rays:[1530,450],kicker:'Turin · 12 March 2019',kx:640});
  const cx=1530,p1=plate(s,cx,330,560,a+2.5,'ATLÉTICO · 2019',44,116);
  label(s,at-.2,'Juventus · first leg',cx,520,24);
  const en=enamel(s.svg,cx,690,460,170,'0 – 2',104);
  s.draw=mix(gl,t=>{slide(p1.g,p1.at,t,0,60);pop(en,cx,690,at,t)});
}

/* ═════ 5 · الهاتريك: 3 كور في المرمى + 3–0 + المجموع 3–2 ═════ */
function scHatTrick(){ const s=shot(T.hatTrick,T.away),a=T.hatTrick;
  rays(s.svg,960,520,300,1000,44);pool(s.svg,960,900,700);
  label(s,a+.1,'Hat-trick · Juventus 3–0 Atlético',960,92);
  const sl=seal(s,430,520,215,a+.1,'0','HAT-TRICK',190);
  const gg=goal(s.svg,830,330,1700,760),balls=[0,1,2].map(()=>use(s.svg,'ball'));
  const land=[[1010,560],[1270,520],[1530,570]],tt=[a+.6,a+1.1,a+1.6];
  const en=enamel(s.svg,1265,215,440,128,'3 – 0',86);
  const pl=plate(s,1265,880,640,a+2.5,'AGG 3 – 2',58,116);
  label(s,a+3.4,'Juventus through to the quarter-finals',1265,985,24);
  const gl=glints(s,[[840,340,a+1.2],[1690,750,a+2.2]]),bs=burst(s.svg,22);
  s.draw=t=>{gl(t);
    gg.posts.forEach(q=>reveal(q,out(a+.1,a+.7,t)));reveal(gg.ground,out(a+.1,a+.7,t));
    let c=0;balls.forEach((b,i)=>{const p=clamp((t-tt[i])/.45);if(p>=1)c++;
      place(b,lerp(960,land[i][0],out(0,1,p)),lerp(1090,land[i][1],out(0,1,p))-Math.sin(p*Math.PI)*70,lerp(6,4.4,p),p*500,t>=tt[i]?1:0)});
    pop(sl.g,430,520,sl.at,t);sl.n.d.textContent=c;sl.n.k=1+.1*bump(t,tt[Math.max(0,c-1)]+.45,.25);
    pop(en,1265,215,a+2.0,t);slide(pl.g,pl.at,t,0,60);
    bs(1530,570,tt[2]+.45,t,220,.8)};
}

/* ═════ 6 · الكاس بعيدة: كاس دهب بتبعد + 3 خانات للخروجات ═════ */
function scAway(){ const s=shot(T.away,T.ajax),a=T.away;
  rays(s.svg,960,470,300,1000,48);
  label(s,a+.1,'The cup stayed out of reach',960,92);
  plinth(s.svg,960,800,300);
  const cg=G(s.svg),cu=use(cg,'cup');cu.setAttribute('transform','translate(960 540) scale(5.6)');
  const tr=tracker(s,a+1.2,-1),gl=glints(s,[[900,300,a+.6],[1030,380,a+1.4]]);
  s.draw=t=>{gl(t);tr(t);
    const dr=smooth(a+.4,a+3.0,t);tf(cg,`translate(${(dr*70).toFixed(1)} ${(-dr*10).toFixed(1)})`);cg.style.opacity=lerp(1,.62,dr)*out(a,a+.5,t)};
}

/* ═════ 7–9 · الخروجات: أياكس · ليون · بورتو (قطع سريع) ═════ */
function exitScreen(o){
  const {s,g,gl}=photoScreen({a:o.a,b:o.b,key:o.key,enter:o.enter,dur:o.dur,zoom:.004,box:{cx:960,cy:490,w:1100,h:620},rays:[960,490],kicker:o.kicker});
  const tr=tracker(s,o.a+.05,o.idx);s.draw=mix(gl,tr);return s;
}
const scAjax=()=>exitScreen({a:T.ajax,b:T.lyon,key:'ajax',enter:'whip',dur:.32,kicker:'Eliminated by Ajax',idx:0});
const scLyon=()=>exitScreen({a:T.lyon,b:T.porto,key:'lyon',enter:'diag',dur:.32,kicker:'Out · Lyon',idx:1});
const scPorto=()=>exitScreen({a:T.porto,b:T.united,key:'porto',enter:'blinds',dur:.36,kicker:'Out · Porto',idx:2});

/* ═════ 10 · العودة لأولد ترافورد: WELCOME BACK ═════ */
function scUnited(){
  const a=T.united;
  const {s,g,gl}=photoScreen({a,b:T.first,key:'united',enter:'iris',dur:.95,zoom:.004,box:{cx:600,cy:530,w:900,h:660},rays:[1480,500],kicker:'Manchester United · 2021',kx:600});
  const cx=1480,en=enamel(s.svg,cx,500,700,200,'WELCOME BACK',58);
  label(s,a+1.6,'Old Trafford',cx,680,26);
  s.draw=mix(gl,t=>{pop(en,cx,500,a+.5,t)});
}

/* ═════ 11 · أول هدف في العودة: ساعة إيقاف 45+2′ (مش 13!) ═════ */
function scFirst(){
  const a=T.first;
  const {s,g,gl}=photoScreen({a,b:T.record,key:'first',enter:'swing',dur:.85,zoom:.004,box:{cx:590,cy:530,w:880,h:620},rays:[1470,470],kicker:'The return · first goal'});
  const cx=1470,cy=450,R=190,sw=G(s.svg);pool(sw,cx,cy+R+34,R*.95);
  E(sw,'rect',{x:cx-24,y:cy-R-52,width:48,height:40,rx:9,fill:'url(#goldG)',stroke:'#3b2708','stroke-width':3});
  medallion(sw,cx,cy,R);
  const tk=G(sw);for(let i=0;i<60;i++){const an=i*6-90,r1=R*.7,r2=i%5?R*.76:R*.82,[x1,y1]=polar(r1,an),[x2,y2]=polar(r2,an);
    E(tk,'path',{d:`M${cx+x1} ${cy+y1}L${cx+x2} ${cy+y2}`,stroke:i%5?'#8a6528':'#f3d9a4','stroke-width':i%5?2:5,'stroke-linecap':'round'})}
  gt(sw,cx,cy+R*.36,'45+2′',72);
  const hand=G(sw);E(hand,'path',{d:`M${cx} ${cy+22}L${cx} ${cy-R*.62}`,stroke:'#f3d9a4','stroke-width':9,'stroke-linecap':'round'});
  E(sw,'circle',{cx,cy,r:14,fill:'url(#goldG)',stroke:'#3b2708','stroke-width':2});
  label(s,a+2.4,'Newcastle United',cx,732,24);
  const pl=plate(s,cx,830,720,a+2.8,'11 SEP 2021',56,116),bs=burst(s.svg,22);
  s.draw=mix(gl,t=>{pop(sw,cx,cy,a+.35,t);around(hand,cx,cy,1,282*out(a+.8,a+3.2,t));slide(pl.g,pl.at,t,0,60);bs(cx,cy,a+3.2,t,240,.8)});
}

/* ═════ 12 · 140 هدف: صورة تكريم UEFA + عدّاد دهب ═════ */
function scRecord(){
  const a=T.record,done=a+6.6;
  const {s,g,gl}=photoScreen({a,b:T.five,key:'record',enter:'flip',dur:.85,zoom:.004,box:{cx:600,cy:530,w:960,h:640},rays:[1530,450],kicker:'UEFA Champions League',kx:600});
  const cx=1530,m=G(s.svg);pool(m,cx,690,240);medallion(m,cx,430,205);
  const n=text(s,a+.4,'num','0',cx,420,'font-size:190px');n.pop=false;
  const pl=plate(s,cx,790,600,a+.9,'ALL-TIME TOP SCORER',40,118),bs=burst(s.svg,28);
  s.draw=mix(gl,t=>{pop(m,cx,430,a+.3,t);slide(pl.g,pl.at,t,0,60);
    const c=Math.round(140*out(a+.7,done,t));n.d.textContent=c;n.k=1+.1*bump(t,done,.3);bs(cx,430,done,t,280,.8)});
}

/* ═════ 13 · 5 بطولات: صورة + 5 كاسات دهب بسنينها ═════ */
function scFive(){
  const a=T.five;
  const {s,g,gl}=photoScreen({a,b:T.tl,key:'five',enter:'pop',dur:.6,zoom:.004,box:{cx:600,cy:520,w:940,h:640},rays:[1530,440],kicker:'5 Champions League titles',kx:600});
  const yrs=['2008','2014','2016','2017','2018'],cups=yrs.map((y,i)=>{const x=1530+(i-2)*134,g2=G(s.svg);
    pool(g2,x,480,60);const u=use(g2,'cup');u.setAttribute('transform',`translate(${x} 420) scale(1.25)`);small(g2,x,530,y,22,2);return {g:g2,x,at:a+.45+i*.28}});
  const pl=plate(s,1530,760,560,a+.4,'FIVE TITLES',58,116);
  s.draw=mix(gl,t=>{slide(pl.g,pl.at,t,0,60);cups.forEach(c=>pop(c.g,c.x,450,c.at,t))});
}

/* ═════ 14 · من غير صورة: عدّادات دهب 140 / 5 / 183 + خط زمني سريع لمسيرته ═════ */
function scTimeline(){ const s=shot(T.tl,T.stadium),a=T.tl;
  rays(s.svg,960,400,300,1000,44);
  label(s,a+.05,'Since 2003',960,92);
  const ms=[[420,'140','GOALS',0],[960,'5','TITLES',.2],[1500,'183','MATCHES',.4]].map(([x,v,sub,d])=>({v,m:seal(s,x,370,175,a+.15+d,'0',sub,150),x,d}));
  const X=y=>240+(y-2003)/18*1440,Y=845;
  const lineP=line(s.svg,`M240 ${Y}H1760`,6),pts=[[2003,'MAN UNITED 2003',-1],[2009,'REAL MADRID 2009',1],[2018,'JUVENTUS 2018',-1],[2021,'MAN UNITED 2021',1]].map(([yr,nm,up])=>{
    const g=G(s.svg),x=X(yr);E(g,'circle',{cx:x,cy:Y,r:24,fill:'url(#goldD)'});E(g,'circle',{cx:x,cy:Y,r:14,fill:'url(#onyx)'});
    small(g,x,up<0?Y-46:Y+66,nm,24,4);return {g,x}});
  const ball=use(s.svg,'ball'),gl=glints(s,[[300,300,a+.8],[1620,330,a+1.6]]),bs=burst(s.svg,20);
  const tA=a+1.3,tB=a+5.0;
  s.draw=t=>{gl(t);
    ms.forEach(o=>{pop(o.m.g,o.x,370,o.m.at,t);const tgt=+o.v,c=Math.round(tgt*out(a+.5+o.d,a+2.1+o.d,t));o.m.n.d.textContent=c;o.m.n.k=1+.1*bump(t,a+2.1+o.d,.3)});
    reveal(lineP,out(tA-.2,tA+.5,t));
    const p=clamp((t-tA)/(tB-tA)),bx=lerp(240,X(2021),out(0,1,p));
    place(ball,bx,Y,2.6,(t-tA)*300,t>=tA?1:0);
    pts.forEach(q=>{const k=smooth(q.x-30,q.x+10,bx);q.g.style.opacity=lerp(.28,1,k)*out(a+.3,a+.9,t)});
    bs(X(2021),Y,tB,t,160,.7)};
}

/* ═════ 15 · الملعب الخالي: 140 ثابتة والإضاءة بتنزل ═════ */
function scStadium(){
  const a=T.stadium;
  const {s,g,gl}=photoScreen({a,b:T.end+1.4,key:'stadium',enter:'dissolve',dur:1.6,zoom:.004,box:{cx:960,cy:450,w:1180,h:600},rays:[960,450],kicker:'WILL ANYONE REACH 140?',delay:0});
  const n=text(s,a+.5,'num','140',960,890,'font-size:170px');n.pop=true;
  pool(s.svg,960,975,420);
  s.draw=gl;
}

const SCREENS=[scFarewell,scPresent,scJuv14,scHat,scHatTrick,scAway,scAjax,scLyon,scPorto,scUnited,scFirst,scRecord,scFive,scTimeline,scStadium];

/* ───────── دخول الصور: كل صورة بحركة مختلفة (p من 0 لـ 1) ───────── */
const ENTER={
  wipeL:p=>({clip:p<.999?`inset(-60px ${(1-p)*100}% -90px -60px)`:'none',tr:`translateX(${((1-p)*-90).toFixed(1)}px)`}),
  iris:p=>({clip:p<.999?`circle(${(p*78).toFixed(1)}% at 50% 50%)`:'none',tr:`scale(${lerp(1.14,1,p).toFixed(4)})`}),
  rise:p=>({clip:p<.999?`inset(${((1-p)*100).toFixed(1)}% -60px -90px -60px)`:'none',tr:`translateY(${((1-p)*170).toFixed(1)}px) scale(${lerp(.94,1,p).toFixed(4)})`}),
  flip:p=>({clip:'none',tr:`perspective(1900px) rotateY(${((1-p)*-84).toFixed(2)}deg) translateX(${((1-p)*-120).toFixed(1)}px)`}),
  diag:p=>{const x=lerp(-40,150,p);return {clip:p<.999?`polygon(-100px -100px,${x}% -100px,${x-34}% 120%,-100px 120%)`:'none',tr:`translateX(${((1-p)*-50).toFixed(1)}px)`}},
  blinds:p=>({clip:'none',mask:p<.999?`repeating-linear-gradient(90deg,#000 0,#000 ${(p*70).toFixed(1)}px,transparent ${(p*70).toFixed(1)}px,transparent 70px)`:'none',tr:`scale(${lerp(1.06,1,p).toFixed(4)})`}),
  split:p=>({clip:p<.999?`inset(-60px ${((1-p)*50).toFixed(1)}% -90px ${((1-p)*50).toFixed(1)}%)`:'none',tr:`scale(${lerp(1.07,1,p).toFixed(4)})`}),
  whip:p=>({clip:'none',tr:`translateX(${((1-p)*1500).toFixed(1)}px) skewX(${((1-p)*-9).toFixed(2)}deg)`}),
  swing:p=>({clip:'none',tr:`translateX(${((1-p)*-520).toFixed(1)}px) rotate(${((1-p)*-8).toFixed(2)}deg)`}),
  dissolve:p=>({clip:'none',tr:`scale(${lerp(1.16,1,p).toFixed(4)})`}),
  pop:p=>{const q=back(0,1,p);return {clip:'none',tr:`scale(${clamp(lerp(.55,1,q),.3,1.08).toFixed(4)}) rotate(${((1-q)*-5).toFixed(2)}deg)`}}
};

/* غبار دافي */
const dust=$('dust').getContext('2d');
const motes=Array.from({length:110},(_,i)=>{const r=k=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};return{x:r(1)*1920,y:r(2)*1080,r:1+r(3)*r(3)*6,v:6+r(4)*20,f:r(5)*6.28}});
function drawDust(t){dust.clearRect(0,0,1920,1080);motes.forEach(m=>{const y=((m.y-m.v*t)%1100+1100)%1100,x=m.x+Math.sin(t*.4+m.f)*30;dust.fillStyle=`rgba(255,214,150,${(.1+.17*(.5+.5*Math.sin(t*1.3+m.f))).toFixed(3)})`;dust.beginPath();dust.arc(x,y,m.r,0,6.29);dust.fill()})}

/* مزاج أهدى: وميض واحد خفيف عند وصول 140 + ضوء بيعدّي مرتين بس */
const FLASH=[T.record+6.6];
const SWEEPS=[T.present,T.united];
let dbgOn=false;
function render(t){
  let credit='';
  shots.forEach((s,i)=>{
    const o=(s.a?smooth(s.a-.02,s.a+.16,t):1)*(1-smooth(s.b-.16,s.b-.02,t));
    s.d.style.visibility=o>0?'visible':'hidden';s.d.style.opacity=o;if(!o)return;
    const dir=i%2?1:-1,inP=s.a?out(s.a,s.a+.4,t):1,outP=smooth(s.b-.2,s.b,t);
    s.d.style.transform=`translateX(${(dir*((1-inP)*70-outP*70)).toFixed(1)}px) scale(${(1+clamp(t-s.a,0,12)*.002-outP*.02).toFixed(4)})`;
    s.cards.forEach(c=>{const p=out(c.at,c.at+c.dur,t),gone=c.until?smooth(c.until-.2,c.until,t):0,e=ENTER[c.enter](p),z=1+clamp(t-c.at,0,14)*c.zoom;
      c.el.style.opacity=clamp(p*2)*(1-gone);
      c.el.style.clipPath=e.clip;c.el.style.webkitMaskImage=c.el.style.maskImage=e.mask||'none';
      c.el.style.setProperty('--sheen',(-60+smooth(c.at+c.dur,c.at+c.dur+1.4,t)*200)+'%');
      c.el.style.transform=`${e.tr} scale(${z.toFixed(4)})`;
      if(c.fx)c.fx(t,c.el);
      if(t>=c.at&&!gone&&PHOTOS[c.key].img&&PHOTOS[c.key].credit)credit=PHOTOS[c.key].credit});
    s.items.forEach(it=>{const p=smooth(it.at,it.at+(it.pop?.22:.4),t),v=p*(1-smooth(it.until-.2,it.until,t));
      it.d.style.opacity=v;
      it.d.style.filter=(it.metal?'drop-shadow(0 3px 0 #4a3011) drop-shadow(0 14px 22px rgba(0,0,0,.75)) drop-shadow(0 0 34px rgba(229,182,106,.3)) ':'')+(p<1?`blur(${((1-p)*12).toFixed(1)}px)`:'');
      if(it.metal)it.d.style.backgroundPosition=`${(140-((Math.max(0,t-it.at)+2.4)%3.4)/1.5*180).toFixed(1)}% 0,0 0`;
      const sc=(it.pop?lerp(1.5,1,out(it.at,it.at+.35,t)):1)*(it.k||1);
      it.d.style.transform=`translate(-50%,-50%) translateY(${((1-p)*26).toFixed(1)}px) scale(${sc.toFixed(3)})`});
    if(s.draw)s.draw(t)});
  $('credit').textContent=credit?'Photo: '+credit:'';
  let fl=0;FLASH.forEach(at=>{const a=t-at;if(a>=0&&a<.5)fl=Math.max(fl,.12*(1-a/.5))});$('flash').style.opacity=fl;
  let sw=0,sp=0;SWEEPS.forEach(at=>{const p=smooth(at-.35,at+.45,t);if(p>0&&p<1){sw=1;sp=p}});
  $('sweep').style.opacity=sw;$('sweep').style.left=lerp(-420,1920,sp)+'px';
  /* النهاية الهادية: الإضاءة بتنزل ببطء والـ 140 ثابتة */
  $('dim').style.opacity=(.58*smooth(T.stadium+2.6,T.end,t)).toFixed(3);
  drawDust(t);
  if(dbgOn)$('dbg').textContent='t = '+t.toFixed(2)+' / '+(voice.duration||0).toFixed(2);
}

function build(){$('world').innerHTML='';shots.length=0;SCREENS.forEach(f=>f())}

/* ───────── التشغيل (ملف الصوت هو الساعة، ومفيش أي صوت تاني) ───────── */
let playing=false,starting=false,mute=false,raf=0,startTimer=null,endTimer=null,remoteAudio=false,ready=false;
const REMOTE_AUDIO='https://raw.githubusercontent.com/MahmouddAbdallah/scenes/main/cr7_champions_league/full_scenes/scene08/scene08.wav';
function loop(){if(!playing)return;render(voice.currentTime);if(!voice.paused&&!voice.ended)raf=requestAnimationFrame(loop)}
function schedule(){
  if(!starting||startTimer||!ready||voice.readyState<2)return;
  startTimer=setTimeout(async()=>{startTimer=null;if(!starting)return;
    try{voice.currentTime=0;voice.volume=mute?0:1;playing=true;await voice.play();starting=false;cancelAnimationFrame(raf);loop()}
    catch(e){reset();$('status').textContent='المتصفح منع الصوت — اضغط ابدأ تاني'}},300);
}
function start(){
  if(playing||starting){reset();return}
  $('gate').classList.add('hide');clearTimeout(endTimer);starting=true;schedule();
}
function reset(){starting=false;playing=false;clearTimeout(startTimer);clearTimeout(endTimer);startTimer=null;cancelAnimationFrame(raf);voice.pause();try{voice.currentTime=0}catch(e){}render(0);$('gate').classList.remove('hide')}
$('start').addEventListener('click',start);
voice.addEventListener('canplay',schedule);
voice.addEventListener('ended',()=>{playing=false;starting=false;cancelAnimationFrame(raf);render(T.end);endTimer=setTimeout(()=>{if(window.parent!==window)window.parent.postMessage({type:'CR7_SCENE_ENDED',scene:'08'},'*')},1050)});
voice.addEventListener('error',()=>{if(!remoteAudio){remoteAudio=true;voice.src=REMOTE_AUDIO;voice.load()}else{reset();$('status').textContent='ملف الصوت ما اتحمّلش'}});
addEventListener('message',e=>{const d=e.data||{};if(d.type==='CR7_START')start();if(d.type==='CR7_MUTE'){mute=!!d.muted;voice.volume=mute?0:1}});
addEventListener('keydown',e=>{
  if(e.code==='Enter'||e.code==='NumpadEnter'){e.preventDefault();if(!e.repeat){$('gate').classList.contains('hide')?reset():start()}}
  else if(e.code==='KeyR'){e.preventDefault();reset()}
  else if(e.code==='KeyM'){mute=!mute;voice.volume=mute?0:1;if(window.parent!==window)window.parent.postMessage({type:'CR7_MUTE',muted:mute},'*')}
  else if(e.code==='KeyF')document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})
  else if(e.code==='KeyD'){dbgOn=!dbgOn;$('dbg').style.display=dbgOn?'block':'none'}
});
function fit(){const k=Math.min(innerWidth/1920,innerHeight/1080);stage.style.transform=`translate(${(innerWidth-1920*k)/2}px,${(innerHeight-1080*k)/2}px) scale(${k})`}
addEventListener('resize',fit);fit();

const KEYS=Object.keys(PHOTOS);
const whenLoaded=Promise.all(KEYS.map(loadPhoto));
const countText=()=>{const n=KEYS.filter(k=>PHOTOS[k].img).length;return n===KEYS.length?'كل الصور جاهزة':n?`اتحمّل ${n} من ${KEYS.length} صورة — الباقي بيتعرض ببرواز دهب كامل`:'الصور مش موجودة — الشاشات شغالة ببراويز دهب (راجع IMAGE_CREDITS.md)'};
function rebuild(){if(playing||starting)return;build();render(0);$('status').textContent=countText()}
build();render(0);
Promise.race([whenLoaded,new Promise(r=>setTimeout(r,12000))]).then(()=>{rebuild();ready=true;schedule()});
whenLoaded.then(rebuild);
document.fonts&&document.fonts.ready.then(()=>render(playing?voice.currentTime:0));
voice.src='scene08.wav';voice.load();
