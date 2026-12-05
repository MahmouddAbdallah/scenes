/* SCENE 06 — ميلانو… وكارديف | 2016–17 · الصوت (scene06.wav) هو الساعة الرئيسية
   كل شاشة = فكرة واحدة. الصور في photos.js، الخامات في scene06-lib.js، الشعارات في scene06-teams.js */
'use strict';
/* بدايات الجمل متقاسة من وقفات scene06.wav (64.70 ث) — راجعتها بقياس الصمت بـ ffmpeg */
const T={start:0,question:1.22,may:5.42,milano:7.32,rematch:8.32,second:11.50,shootout:14.38,eyes:16.66,chance:19.46,decisive:23.68,eleventh:25.70,notDone:29.32,oneYear:31.35,cardiff:32.36,challenge:34.26,juve:35.90,notOne:38.00,two:40.28,goal2:42.68,only:44.58,threeFinals:46.68,back:50.68,history:52.30,different:55.06,thisTime:58.02,rivals:58.96,applause:61.45,end:64.70};

/* ───── حركة مشتركة ───── */
const pop=(n,x,y,at,t,k=1,r=0)=>{const p=back(at,at+.5,t);around(n,x,y,clamp(p,.001,1.2)*k,r);n.style.opacity=clamp(p*2.5)};
const slide=(n,at,t,dx,dy=0)=>{const p=back(at,at+.55,t);tf(n,`translate(${((1-p)*dx).toFixed(1)} ${((1-p)*dy).toFixed(1)})`);n.style.opacity=clamp(out(at,at+.22,t))};
const label=(s,at,txt,x,y,size=28)=>text(s,at,'kicker',txt,x,y,`font-size:${size}px;letter-spacing:.34em`);
const bump=(t,at,d=.3)=>Math.max(0,1-Math.abs(t-at)/d);
const gt=(p,x,y,str,size,extra={})=>E(p,'text',Object.assign({x,y,'text-anchor':'middle',fill:'url(#goldG)',style:`${NUM};font-weight:700;font-size:${size}px`},extra),str);
const small=(p,x,y,str,size=26,sp=6)=>E(p,'text',{x,y,'text-anchor':'middle',fill:'#f3d9a4',style:`${SERIF};font-weight:600;font-size:${size}px;letter-spacing:${sp}px`},str);

/* ═════ الصور: برواز دهب، مقاس حسب نسبة الصورة، من غير قص أو مط ═════ */
const HBOX={cx:960,cy:520,w:1300,h:690};
function geo(key){
  const p=PHOTOS[key],nw=p.img?p.img.naturalWidth:16,nh=p.img?p.img.naturalHeight:9;
  const k=Math.min(HBOX.w/nw,HBOX.h/nh,p.img?2:99),w=Math.round(nw*k),h=Math.round(nh*k),l=HBOX.cx-w/2,t=HBOX.cy-h/2;
  return {w,h,l,t,r:l+w,b:t+h,real:!!p.img};
}
const EMB={pitch:['-13 -9 26 18','#pitch'],ball:['-11 -11 22 22','#ball'],cup:['-56 -50 112 100','#cup']};
function fallbackHTML(p){const e=EMB[p.emblem]||EMB.ball;return `<div class="fbin"><svg viewBox="${e[0]}" class="fbe"><use href="${e[1]}"/></svg><span class="fbt">${p.tag}</span></div>`}
function addCard(s,key,at,enter,until){
  const g=geo(key),p=PHOTOS[key],d=document.createElement('div');
  d.className='card'+(g.real?'':' fb');d.style.cssText=`width:${g.w}px;height:${g.h}px;left:${g.l}px;top:${g.t}px`;
  d.innerHTML='<div class="gf"></div>';
  if(g.real){const im=p.img.cloneNode();im.referrerPolicy='no-referrer';d.appendChild(im)}else d.insertAdjacentHTML('beforeend',fallbackHTML(p));
  d.insertAdjacentHTML('beforeend','<i></i><b></b><b></b><b></b><b></b>');
  s.d.insertBefore(d,s.svg);
  s.cards.push({key,at,enter,until,el:d});
  return g;
}
/* ختم دهب على ركن البرواز: رقم/نص معدني */
function sealAt(s,x,y,r,at,txt,sub,size){
  const g=G(s.svg);medallion(g,x,y,r);
  const n=txt?text(s,at+.15,'num',txt,x,y-(sub?r*.14:0),`font-size:${size||Math.round(r*1.0)}px`):null;if(n)n.pop=true;
  if(sub)text(s,at+.35,'kicker',sub,x,y+r*.56,`font-size:${Math.round(r*.15)}px;letter-spacing:.22em`);
  return {g,n,x,y,r,at};
}
/* لوحة العنوان المعدنية تحت الصورة */
function plateAt(s,g,at,txt,w,size=74){
  const y=g.b+46,h=118,pl=G(s.svg);slab(pl,960-w/2,y-h/2,w,h,30);
  const n=text(s,at+.12,'title',txt,960,y+2,`font-size:${size}px`);n.pop=true;
  return {g:pl,n,at};
}
/* شاشة صورة كاملة: خلفية أشعة + برواز + ختم + لوحة */
function heroScreen(o){
  const s=shot(o.a,o.b);
  const back_=ADD(s.d,'svg',{class:'layer',viewBox:'0 0 1920 1080'});s.d.insertBefore(back_,s.d.firstChild);
  rays(back_,960,508,300,1100,48);
  const g=addCard(s,o.key,o.a,o.enter,o.until);
  label(s,o.a+.1,o.kicker,960,92,26);
  const sl=o.seal?sealAt(s,g.r-4,g.t-2,o.seal.r||104,o.a+(o.seal.at||.5),o.seal.txt,o.seal.sub,o.seal.size):null;
  const pl=o.plate?plateAt(s,g,o.a+(o.plate.at||.4),o.plate.txt,o.plate.w||620,o.plate.size||74):null;
  const gl=glints(s,[[g.l+20,g.t+40,o.a+.9],[g.r-30,g.b-20,o.a+1.6],[960,g.t-8,o.a+2.4]]),bs=burst(s.svg,24);
  let extra=null;if(o.extra)extra=o.extra(s,g,sl,pl);
  s.draw=t=>{gl(t);
    if(sl)pop(sl.g,sl.x,sl.y,sl.at,t);
    if(pl)slide(pl.g,pl.at,t,0,70);
    if(sl&&o.seal.burst)bs(sl.x,sl.y,sl.at+.15,t,260,.9);
    if(extra)extra(t)};
  return {s,g,sl,pl};
}

/* ═════ 1 · عشر كاسات… والحادية عشرة فاضية ═════ */
function scCups(){ const s=shot(0,T.may);
  label(s,.2,'Ten European crowns',960,92);
  rays(s.svg,960,470,240,900,44);
  const top=640,k=1.7,cy=top-45*k,xs=Array.from({length:11},(_,i)=>960+(i-5)*150);
  /* طاولة رخام لامعة + حرف دهب */
  E(s.svg,'rect',{x:110,y:top,width:1700,height:200,rx:12,fill:'url(#onyx)'});
  E(s.svg,'rect',{x:110,y:top,width:1700,height:200,rx:12,fill:'url(#shadeY)'});
  E(s.svg,'rect',{x:98,y:top-9,width:1724,height:15,rx:7,fill:'url(#goldG)'});
  pool(s.svg,960,top+14,880);
  const m=ADD(s.svg,'mask',{id:'rfm',maskUnits:'userSpaceOnUse',x:0,y:top,width:1920,height:200}),lg=ADD(s.svg,'linearGradient',{id:'rfg',x1:0,y1:0,x2:0,y2:1});
  ADD(lg,'stop',{offset:0,'stop-color':'#fff','stop-opacity':.55});ADD(lg,'stop',{offset:1,'stop-color':'#fff','stop-opacity':0});
  ADD(m,'rect',{x:0,y:top,width:1920,height:200,fill:'url(#rfg)'});
  const cups=[];
  xs.forEach((x,i)=>{
    if(i<10){
      const rf=G(s.svg,{mask:'url(#rfm)'}),ru=use(rf,'cup');ru.setAttribute('transform',`translate(${x} ${2*top-cy}) scale(${k} ${-k})`);
      const g=G(s.svg),u=use(g,'cup');u.setAttribute('transform',`translate(${x} ${cy}) scale(${k})`);
      cups.push({g,rf,x,at:.3+i*.14});
    }
  });
  /* الكاس الحادية عشرة: ضلّ باهت على قاعدة منقّطة + علامة استفهام دهب */
  const x11=xs[10],ghost=G(s.svg,{opacity:0}),gu=use(ghost,'cup');gu.setAttribute('transform',`translate(${x11} ${cy}) scale(${k})`);ghost.style.mixBlendMode='screen';
  const ring=E(s.svg,'ellipse',{cx:x11,cy:top+6,rx:96,ry:17,fill:'none',stroke:'#e5b66a','stroke-width':3,'stroke-dasharray':'12 10',opacity:0});
  const halo=E(s.svg,'circle',{cx:x11,cy:cy-6,r:190,fill:'url(#flare)',opacity:0});
  const q=text(s,T.question,'num','?',x11,cy-8,'font-size:250px');q.pop=true;
  const gl=glints(s,[[xs[2],cy-80,1.6],[xs[7],cy-70,2.3],[x11,cy-130,T.question+.7]]),bs=burst(s.svg,22);
  s.draw=t=>{gl(t);
    cups.forEach(c=>{pop(c.g,c.x,cy,c.at,t);c.rf.style.opacity=out(c.at+.2,c.at+.7,t)});
    const p=out(T.question-.1,T.question+.5,t);ghost.style.opacity=.16*p;ring.style.opacity=p;halo.style.opacity=.55*p*(1-smooth(T.question+.9,T.question+2.2,t));
    bs(x11,cy,T.question,t,210,.9)};
}

/* ═════ 2 · ميلانو · سان سيرو ═════ */
function scSanSiro(){ heroScreen({a:T.may,b:T.rematch,key:'sanSiro',enter:'wipeL',kicker:'Champions League final',
  seal:{txt:'28',sub:'MAY 2016',at:.55,burst:true},plate:{txt:'MILANO',at:T.milano-T.may,w:600,size:80}}); }

/* ═════ 3 · ريال × أتلتيكو… للمرة التانية ═════ */
function scDerby(){ const s=shot(T.rematch,T.shootout),a=T.rematch;
  label(s,a+.1,'The Madrid derby',960,92);
  rays(s.svg,960,470,330,860,44);pool(s.svg,960,850,720);
  const c1=club(s.svg,'rm',560,470,215),c2=club(s.svg,'atm',1360,470,215);
  const lb=[['REAL MADRID',560],['ATLÉTICO MADRID',1360]].map(([n,x])=>{const g=G(s.svg);small(g,x,760,n,34,5);return g});
  const vs=G(s.svg);medallion(vs,960,470,92);gt(vs,960,500,'II',96);
  const chain=line(s.svg,'M790 470H830M1090 470H1130',5);
  const t1=G(s.svg),t2=G(s.svg);
  [[t1,760,'2014','LISBON'],[t2,1160,'2016','MILAN']].forEach(([g,x,y,c])=>{slab(g,x-140,840,280,150,26);gt(g,x,925,y,74);small(g,x,966,c,22,6)});
  const gl=glints(s,[[560,300,a+.8],[1360,280,a+1.3],[960,380,T.second+.3]]),bs=burst(s.svg,24);
  s.draw=t=>{gl(t);pop(c1,560,470,a+.15,t);pop(c2,1360,470,a+.35,t);lb[0].style.opacity=out(a+.4,a+.8,t);lb[1].style.opacity=out(a+.6,a+1,t);
    reveal(chain,out(a+.8,a+1.4,t));
    slide(t1,a+1.0,t,-90,40);pop(vs,960,470,T.second,t,1);slide(t2,T.second+.1,t,90,40);
    bs(960,470,T.second,t,280,.9)};
}

/* ═════ 4 · 1 – 1 بعد الوقت الإضافي ═════ */
function scDraw(){ const s=shot(T.shootout,T.eyes),a=T.shootout;
  label(s,a+.1,'After extra time',960,92);
  rays(s.svg,620,520,260,760,36);
  const g=goal(s.svg,180,250,1060,650),sp=G(s.svg);
  pool(s.svg,620,860,520);
  E(sp,'ellipse',{cx:620,cy:860,rx:46,ry:11,fill:'#000',opacity:.55});E(sp,'ellipse',{cx:620,cy:858,rx:32,ry:7,fill:'url(#goldG)'});
  const ball=use(s.svg,'ball');
  const n=text(s,a+.5,'num','1 – 1',RX+60,520,'font-size:230px');n.pop=true;
  const sl=G(s.svg);E(sl,'rect',{x:RX-190,y:690,width:500,height:3,fill:'url(#goldG)'});
  const gl=glints(s,[[190,260,a+.5],[1050,260,a+.9],[RX-60,380,a+1.2]]);
  s.draw=t=>{gl(t);g.posts.forEach(q=>reveal(q,out(a,a+.6,t)));reveal(g.ground,out(a,a+.6,t));g.net.style.opacity=.3;
    const p=clamp((t-(a+.35))/.5);place(ball,620,lerp(1130,832,out(0,1,p))-Math.sin(p*Math.PI)*70,lerp(6,6.2,p),p*320,t>=a+.3?1:0);
    sl.style.opacity=out(a+.8,a+1.2,t)};
}

/* ═════ 5 · ركلات الترجيح — صورة رونالدو وهو بيجري للكورة ═════ */
function scShootout(){ heroScreen({a:T.eyes,b:T.chance,key:'penaltyWalk',enter:'iris',kicker:'The shoot-out',
  seal:{at:.5,burst:true},plate:{txt:'PENALTIES',at:.6,w:640,size:74},
  extra:(s,g,sl)=>{const b=use(sl.g,'ball');b.setAttribute('transform',`translate(${sl.x} ${sl.y}) scale(${sl.r*.064})`);return null}}); }

/* ═════ 6 · سلّم الركلات ═════ */
function slotMark(p,x,y,r){const g=G(p);
  E(g,'circle',{cx:x+3,cy:y+8,r:r+7,fill:'#000',opacity:.5});
  E(g,'circle',{cx:x,cy:y,r:r+7,fill:'url(#goldD)'});
  E(g,'circle',{cx:x,cy:y,r:r-2,fill:'url(#onyx)',stroke:'#3b2708','stroke-width':2});
  const ok=G(g,{opacity:0}),no=G(g,{opacity:0}),wait=G(g,{opacity:0});
  const b=use(ok,'ball');b.setAttribute('transform',`translate(${x} ${y}) scale(${(r-8)/10})`);
  E(ok,'circle',{cx:x,cy:y,r:r-4,fill:'none',stroke:'url(#goldG)','stroke-width':4});
  E(no,'circle',{cx:x,cy:y,r:r-6,fill:'url(#satin)',stroke:'#3d0105','stroke-width':2});
  E(no,'path',{d:`M${x-18} ${y-18}L${x+18} ${y+18}M${x+18} ${y-18}L${x-18} ${y+18}`,stroke:'#fff3dc','stroke-width':10,'stroke-linecap':'round'});
  E(wait,'circle',{cx:x,cy:y,r:r+18,fill:'none',stroke:'#fff0c6','stroke-width':3});
  return {g,ok,no,wait,x,y,r}}
function scLadder(){ const s=shot(T.chance,T.decisive),a=T.chance;
  label(s,a+.1,'Penalties',960,92);
  rays(s.svg,960,540,380,1100,40);
  slab(s.svg,150,190,1620,700,44);
  const X=i=>740+i*224,Y={rm:470,atm:720},sl={};
  for(let i=0;i<5;i++)E(s.svg,'text',{x:X(i),y:314,'text-anchor':'middle',fill:'#e5b66a',style:`${NUM};font-weight:600;font-size:42px;letter-spacing:2px`},String(i+1));
  [['rm','REAL MADRID'],['atm','ATLÉTICO']].forEach(([k,n])=>{club(s.svg,k,385,Y[k],90);small(s.svg,385,Y[k]+136,n,22,5);sl[k]=Array.from({length:5},(_,i)=>slotMark(s.svg,X(i),Y[k],58))});
  /* الترتيب الفعلي (UEFA/ESPN): فاسكيز · جريزمان · مارسيلو · جابي · بيل · ساؤول · راموس · خوانفران (القائم) */
  const seq=[['rm',0,'ok',a+.30],['atm',0,'ok',a+.62],['rm',1,'ok',a+.94],['atm',1,'ok',a+1.26],['rm',2,'ok',a+1.58],['atm',2,'ok',a+1.90],['rm',3,'ok',a+2.22],['atm',3,'no',a+2.62]];
  const fifth=sl.rm[4],wt=a+3.2;
  const gl=glints(s,[[260,240,a+1],[1700,860,a+2.4]]);
  s.draw=t=>{gl(t);
    seq.forEach(([k,i,st,at])=>{const m=sl[k][i],p=back(at,at+.45,t);m[st].style.opacity=clamp(p*3);around(m[st],m.x,m.y,clamp(p,.001,1.15))});
    const wv=t>=wt?(.5+.5*Math.sin((t-wt)*7)):0;fifth.wait.style.opacity=smooth(wt,wt+.3,t)*(.35+.65*wv)};
}

/* ═════ 7 · 5 – 3: ركلة الحسم ═════ */
function scFinalScore(){ const s=shot(T.decisive,T.eleventh),a=T.decisive;
  label(s,a+.1,'The final kick',960,92);
  rays(s.svg,960,520,260,900,44);pool(s.svg,960,880,720);
  club(s.svg,'rm',330,520,120);club(s.svg,'atm',1590,520,120);
  small(s.svg,330,700,'REAL MADRID',26,5);small(s.svg,1590,700,'ATLÉTICO',26,5);
  const d1=drum(s.svg,800,520,260,390,310),d2=drum(s.svg,1120,520,260,390,310);
  E(s.svg,'rect',{x:934,y:508,width:52,height:14,rx:7,fill:'url(#goldG)'});
  const tt=text(s,a+1.0,'title','RONALDO',960,860,'font-size:80px');tt.pop=true;
  text(s,a+1.2,'kicker','THE DECISIVE PENALTY',960,935,'font-size:26px;letter-spacing:.4em');
  const gl=glints(s,[[690,330,a+.5],[1230,700,a+.9],[960,250,a+1.4]]),bs=burst(s.svg,30);
  s.draw=t=>{gl(t);d1(4+out(a+.25,a+.7,t),v=>String(((v%10)+10)%10));d2(3,v=>String(((v%10)+10)%10));bs(800,520,a+.25,t,320,1)};
}

/* ═════ 8 · اللقب الحادي عشر — صورة رفع الكأس ═════ */
function scTrophy(){ heroScreen({a:T.eleventh,b:T.notDone,key:'trophyLift',enter:'drop',kicker:'Real Madrid · European Cup',
  seal:{txt:'10',sub:'EUROPEAN CUP',at:.45,burst:true,r:112},plate:{txt:'LA UNDÉCIMA',at:.55,w:760,size:74},
  extra:(s,g,sl)=>{const a=T.eleventh;return t=>{sl.n.d.textContent=t>=a+.6?'11':'10';sl.n.k=1+.24*bump(t,a+.62,.35)}}}); }

/* ═════ 9 · بعد سنة: 2016 ← 2017 ═════ */
function scYear1(){ const s=shot(T.notDone,T.cardiff),a=T.notDone;
  rays(s.svg,960,520,300,900,48);pool(s.svg,960,860,700);
  const d=drum(s.svg,960,520,780,390,310);
  const hands=line(s.svg,'M300 520H560M1360 520H1620',5);
  const gl=glints(s,[[560,330,a+.6],[1380,700,a+1.3],[960,300,T.oneYear+.9]]);
  s.draw=t=>{gl(t);d(2016+smooth(T.oneYear+.1,T.oneYear+.85,t),v=>String(v));reveal(hands,out(a+.2,a+.9,t))};
}

/* ═════ 10 · كارديف ═════ */
function scCardiff(){ heroScreen({a:T.cardiff,b:T.challenge,key:'cardiff',enter:'flip',kicker:'Champions League final · 3 June 2017',
  seal:{txt:'2017',at:.5,size:68,burst:true},plate:{txt:'CARDIFF',at:.45,w:640,size:80}}); }

/* ═════ 11 · يوفنتوس × ريال ═════ */
function scJuve(){ const s=shot(T.challenge,T.notOne),a=T.challenge;
  label(s,a+.1,'The 2017 final',960,92);
  rays(s.svg,960,470,330,860,44);pool(s.svg,960,850,720);
  const c1=club(s.svg,'juv',560,470,215),c2=club(s.svg,'rm',1360,470,215);
  const lb=[['JUVENTUS',560],['REAL MADRID',1360]].map(([n,x])=>{const g=G(s.svg);small(g,x,760,n,34,5);return g});
  const vs=G(s.svg);medallion(vs,960,470,92);gt(vs,960,500,'VS',72);
  const gl=glints(s,[[560,300,a+.8],[1360,280,T.juve+.6],[960,380,T.juve+1]]),bs=burst(s.svg,24);
  s.draw=t=>{gl(t);pop(c1,560,470,a+.1,t);pop(c2,1360,470,T.juve,t);lb[0].style.opacity=out(a+.35,a+.75,t);lb[1].style.opacity=out(T.juve+.25,T.juve+.65,t);pop(vs,960,470,T.juve+.5,t);bs(1360,470,T.juve,t,300,.9)};
}

/* ═════ 12 · مش هدف واحد: اتنين ═════ */
function scTwo(){ const s=shot(T.notOne,T.two),a=T.notOne;
  rays(s.svg,700,480,260,760,36);pool(s.svg,700,870,520);
  const g=goal(s.svg,260,230,1140,650);
  const balls=[[640,.5],[820,1.25]].map(([x,at])=>({x,at:a+at,b:use(s.svg,'ball'),fl:flare(s.svg,60),bs:burst(s.svg,14)}));
  const n=text(s,a+1.3,'num','2',RX+60,500,'font-size:420px');n.pop=true;
  const gl=glints(s,[[270,240,a+.4],[1130,240,a+.9],[RX-20,300,a+1.4]]);
  s.draw=t=>{gl(t);g.posts.forEach(q=>reveal(q,out(a,a+.5,t)));reveal(g.ground,out(a,a+.5,t));g.net.style.opacity=.3;
    balls.forEach(q=>{const p=clamp((t-(q.at-.38))/.38),d=t>=q.at,fall=d?clamp((t-q.at)/.55):0;
      place(q.b,lerp(q.x-380,q.x,p),lerp(1040,420,p)-Math.sin(p*Math.PI)*110+fall*fall*(280),lerp(7,3.4,p),p*900+fall*180,t>=q.at-.38?1:0);
      const v=d&&t<q.at+.4?1-(t-q.at)/.4:0;place(q.fl,q.x,420,.4+(1-v)*1.1,t*200,v);q.bs(q.x,420,q.at,t,190,.7)})};
}

/* ═════ 13 · رونالدو في كارديف — صورتين ═════ */
function scGoalA(){ heroScreen({a:T.two,b:T.goal2,key:'cardiffCelebration',enter:'diag',kicker:'Cardiff · 3 June 2017',
  seal:{txt:'2',sub:'GOALS',at:.45,size:130,burst:true},plate:{txt:'RONALDO',at:.5,w:600,size:80}}); }
function scGoalB(){ heroScreen({a:T.goal2,b:T.only,key:'cardiffAerial',enter:'rise',kicker:'Cardiff · 3 June 2017',
  seal:{txt:'4–1',sub:'FULL TIME',at:.4,size:84,burst:true},plate:{txt:'REAL MADRID  4 — 1  JUVENTUS',at:.9,w:1180,size:60}}); }

/* ═════ 14 · الوحيد في التاريخ: 3 نهائيات ═════ */
function scThree(){ const s=shot(T.only,T.back),a=T.only;
  label(s,a+.1,'Goals in Champions League finals',960,92,26);
  rays(s.svg,960,330,190,640,40);pool(s.svg,960,520,300);
  const m=medallion(s.svg,960,330,175);
  const star=G(s.svg),pts5=Array.from({length:10},(_,i)=>{const r=i%2?46:110,an=-Math.PI/2+i*Math.PI/5;return [960+Math.cos(an)*r,335+Math.sin(an)*r]});
  E(star,'polygon',{points:pts5.map(p=>p.join(',')).join(' '),fill:'url(#goldG)',stroke:'#3b2708','stroke-width':3,'stroke-linejoin':'round'});
  const n=text(s,T.threeFinals,'num','3',960,325,'font-size:240px');n.pop=true;
  const plates=[[480,'2008','MOSCOW',T.threeFinals+.75],[960,'2014','LISBON',T.threeFinals+1.95],[1440,'2017','CARDIFF',T.threeFinals+3.15]].map(([x,y,c,at])=>{
    const g=G(s.svg);slab(g,x-215,590,430,300,34);gt(g,x,745,y,134);small(g,x,815,c,30,8);
    const b=use(g,'ball');b.setAttribute('transform',`translate(${x} 632) scale(2.1)`);
    return {g,x,at,bs:burst(s.svg,18)}});
  const gl=glints(s,[[800,230,a+.8],[1120,430,a+1.6],[1440,610,T.threeFinals+3.4]]);
  s.draw=t=>{gl(t);pop(m,960,330,a,t);
    const k=clamp(back(a+.15,a+.75,t),.001,1.2),f=1-smooth(T.threeFinals-.1,T.threeFinals+.25,t);
    around(star,960,335,k*f);star.style.opacity=clamp(back(a+.15,a+.75,t)*2)*f;
    plates.forEach(q=>{slide(q.g,q.at,t,0,150);q.bs(q.x,600,q.at,t,200,.8)})};
}

/* ═════ 15 · لقب ورا لقب ═════ */
function scBack(){ const s=shot(T.back,T.history),a=T.back;
  label(s,a+.1,'Back to back',960,92);
  rays(s.svg,960,520,300,900,48);pool(s.svg,960,850,760);
  const cs=[[620,'2016','ELEVENTH',a+.1],[1300,'2017','TWELFTH',a+.55]].map(([x,y,l,at])=>{const g=G(s.svg);pool(g,x,740,150);
    const u=use(g,'cup');u.setAttribute('transform',`translate(${x} 520) scale(4.2)`);
    const pl=G(g);slab(pl,x-150,790,300,170,26);gt(pl,x,880,y,76);small(pl,x,930,l,20,6);return {g,x,at}});
  const rings=G(s.svg);E(rings,'circle',{cx:925,cy:520,r:44,fill:'none',stroke:'url(#goldD)','stroke-width':14});E(rings,'circle',{cx:995,cy:520,r:44,fill:'none',stroke:'url(#goldD)','stroke-width':14});
  const gl=glints(s,[[620,330,a+.5],[1300,330,a+.9]]),bs=burst(s.svg,22);
  s.draw=t=>{gl(t);cs.forEach(c=>pop(c.g,c.x,520,c.at,t));
    rings.style.opacity=out(a+.7,a+1.1,t);around(rings,960,520,lerp(.5,1,out(a+.7,a+1.1,t)));bs(960,520,a+.7,t,260,.8)};
}

/* ═════ 16 · عدّاد الأهداف: 67 ← 105 ═════ */
function scGoals(){ const s=shot(T.history,T.different),a=T.history;
  label(s,a+.05,'Champions League career goals',960,92);
  const r=rays(s.svg,960,520,260,740,40);pool(s.svg,960,860,520);
  const m=medallion(s.svg,960,520,235);
  const n=text(s,a+.05,'num','67',960,510,'font-size:225px');
  const ring=Array.from({length:38},(_,i)=>{const an=-Math.PI/2+i*Math.PI*2/38,x=960+Math.cos(an)*330,y=520+Math.sin(an)*330,g=G(s.svg),b=use(g,'ball');b.setAttribute('transform',`translate(${x} ${y}) scale(1.35)`);return {g,x,y}});
  const bs=burst(s.svg,34),gl=glints(s,[[780,330,a+.9],[1150,700,a+1.7]]);
  s.draw=t=>{gl(t);around(r,960,520,1,t*8);pop(m,960,520,a,t);
    const k=clamp((t-a-.25)/1.9),c=Math.round(67+38*(1-Math.pow(1-k,2)));n.d.textContent=c;n.k=1+.14*bump(t,a+2.15,.35);
    ring.forEach((q,i)=>{q.g.style.opacity=c>=68+i?1:.16});
    bs(960,520,a+2.15,t,360,.9)};
}

/* ═════ 17 · المرة الجاية: 2017 ← 2018 ═════ */
function scYear2(){ const s=shot(T.different,T.rivals),a=T.different;
  rays(s.svg,960,520,300,900,48);pool(s.svg,960,860,700);
  const d=drum(s.svg,960,520,780,390,310);
  text(s,T.thisTime,'kicker','APRIL',960,820,'font-size:40px;letter-spacing:.5em');
  const gl=glints(s,[[560,330,a+.6],[1380,700,a+1.3],[960,300,T.thisTime+.4]]);
  s.draw=t=>{gl(t);d(2017+smooth(a+.7,a+1.7,t),v=>String(v))};
}

/* ═════ 18 · تورينو: جمهور الخصم ═════ */
function scTurin(){ heroScreen({a:T.rivals,b:T.end,key:'turin',enter:'blinds',kicker:'3 April 2018',
  seal:{txt:'2018',sub:'APRIL',at:.5,size:68,burst:true},plate:{txt:'TURIN',at:.6,w:560,size:80},
  extra:(s,g,sl,pl)=>{
    flag(s,'it',190,250,200,T.rivals+.6,1.5);
    const rg=Array.from({length:4},()=>E(s.svg,'circle',{cx:sl.x,cy:sl.y,r:10,fill:'none',stroke:'#e5b66a','stroke-width':5}));
    return t=>{rg.forEach((c,i)=>{const k=((t-T.applause)/3.2-i*.25),f=k<0?0:k%1,rr=sl.r+f*520;c.setAttribute('r',rr.toFixed(1));c.setAttribute('stroke-width',(6-f*5).toFixed(1));c.style.opacity=k<0?0:(1-f)*.7})}
  }}); }

const SCREENS=[scCups,scSanSiro,scDerby,scDraw,scShootout,scLadder,scFinalScore,scTrophy,scYear1,scCardiff,scJuve,scTwo,scGoalA,scGoalB,scThree,scBack,scGoals,scYear2,scTurin];

/* ───────── دخول الصور: كل صورة بحركة مختلفة ───────── */
const ENTER={
  wipeL:(p)=>({clip:p<.999?`inset(-60px ${(1-p)*100}% -90px -60px)`:'none',tr:`translateX(${((1-p)*-90).toFixed(1)}px)`}),
  iris:(p)=>({clip:p<.999?`circle(${(p*78).toFixed(1)}% at 50% 50%)`:'none',tr:`scale(${lerp(1.14,1,p).toFixed(4)})`}),
  drop:(p)=>{const q=back(0,1,p);return {clip:'none',tr:`translateY(${((1-q)*-760).toFixed(1)}px) rotate(${((1-q)*-9).toFixed(2)}deg)`}},
  rise:(p)=>({clip:p<.999?`inset(${((1-p)*100).toFixed(1)}% -60px -90px -60px)`:'none',tr:`translateY(${((1-p)*170).toFixed(1)}px) scale(${lerp(.94,1,p).toFixed(4)})`}),
  flip:(p)=>({clip:'none',tr:`perspective(1900px) rotateY(${((1-p)*-84).toFixed(2)}deg) translateX(${((1-p)*-120).toFixed(1)}px)`}),
  diag:(p)=>{const x=lerp(-40,150,p);return {clip:p<.999?`polygon(-100px -100px,${x}% -100px,${x-34}% 120%,-100px 120%)`:'none',tr:`translateX(${((1-p)*-50).toFixed(1)}px)`}},
  blinds:(p)=>({clip:'none',mask:p<.999?`repeating-linear-gradient(90deg,#000 0,#000 ${(p*70).toFixed(1)}px,transparent ${(p*70).toFixed(1)}px,transparent 70px)`:'none',tr:`scale(${lerp(1.06,1,p).toFixed(4)})`})
};

/* غبار دافي */
const dust=$('dust').getContext('2d');
const motes=Array.from({length:130},(_,i)=>{const r=k=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};return{x:r(1)*1920,y:r(2)*1080,r:1+r(3)*r(3)*6,v:8+r(4)*26,f:r(5)*6.28}});
function drawDust(t){dust.clearRect(0,0,1920,1080);motes.forEach(m=>{const y=((m.y-m.v*t)%1100+1100)%1100,x=m.x+Math.sin(t*.4+m.f)*30;dust.fillStyle=`rgba(255,214,150,${(.12+.2*(.5+.5*Math.sin(t*1.3+m.f))).toFixed(3)})`;dust.beginPath();dust.arc(x,y,m.r,0,6.29);dust.fill()})}

const FLASH=[T.question,T.decisive+.25,T.eleventh+.6,T.threeFinals,T.history+2.15];
function render(t){
  let credit='';
  shots.forEach((s,i)=>{
    const o=(s.a?smooth(s.a-.02,s.a+.16,t):1)*(1-smooth(s.b-.16,s.b-.02,t));
    s.d.style.visibility=o>0?'visible':'hidden';s.d.style.opacity=o;if(!o)return;
    const dir=i%2?1:-1,inP=s.a?out(s.a,s.a+.4,t):1,outP=smooth(s.b-.2,s.b,t);
    s.d.style.transform=`translateX(${(dir*((1-inP)*110-outP*110)).toFixed(1)}px) scale(${(1+clamp(t-s.a,0,9)*.003-outP*.025).toFixed(4)})`;
    s.cards.forEach(c=>{const p=out(c.at,c.at+.7,t),gone=c.until?smooth(c.until-.2,c.until,t):0,e=ENTER[c.enter](p),drift=1+clamp(t-c.at-.7,0,9)*.0035;
      c.el.style.opacity=clamp(p*2)*(1-gone);
      c.el.style.clipPath=e.clip;c.el.style.webkitMaskImage=c.el.style.maskImage=e.mask||'none';
      c.el.style.setProperty('--sheen',(-60+smooth(c.at+.7,c.at+2.1,t)*200)+'%');
      c.el.style.transform=`${e.tr} scale(${drift.toFixed(4)})`;
      if(t>=c.at&&!gone&&PHOTOS[c.key].img&&PHOTOS[c.key].credit)credit=PHOTOS[c.key].credit});
    s.items.forEach(it=>{const p=smooth(it.at,it.at+(it.pop?.22:.4),t),v=p*(1-smooth(it.until-.2,it.until,t));
      it.d.style.opacity=v;
      it.d.style.filter=(it.metal?'drop-shadow(0 3px 0 #4a3011) drop-shadow(0 14px 22px rgba(0,0,0,.75)) drop-shadow(0 0 34px rgba(229,182,106,.3)) ':'')+(p<1?`blur(${((1-p)*12).toFixed(1)}px)`:'');
      if(it.metal)it.d.style.backgroundPosition=`${(140-((Math.max(0,t-it.at)+2.4)%3.4)/1.5*180).toFixed(1)}% 0,0 0`;
      const sc=(it.pop?lerp(1.5,1,out(it.at,it.at+.35,t)):1)*(it.k||1);
      it.d.style.transform=`translate(-50%,-50%) translateY(${((1-p)*26).toFixed(1)}px) scale(${sc.toFixed(3)})`});
    if(s.draw)s.draw(t);
    if(s.flags)s.flags.forEach(f=>f(t));
  });
  $('credit').textContent=credit?'Photo: '+credit:'';
  let fl=0;FLASH.forEach(at=>{const a=t-at;if(a>=0&&a<.45)fl=.18*(1-a/.45)});$('flash').style.opacity=fl;
  {const p=smooth(T.cardiff-.35,T.cardiff+.35,t);$('sweep').style.opacity=p>0&&p<1?1:0;$('sweep').style.left=lerp(-420,1920,p)+'px'}
  drawDust(t);
}

/* بناء كل الشاشات (بيتعاد لو صورة وصلت متأخر) */
function build(){$('world').innerHTML='';shots.length=0;SCREENS.forEach(f=>f())}

/* ───────── التشغيل (ملف الصوت هو الساعة، ومفيش أي صوت تاني) ───────── */
let playing=false,starting=false,mute=false,raf=0,startTimer=null,endTimer=null,remoteAudio=false,ready=false;
const REMOTE_AUDIO='https://raw.githubusercontent.com/MahmouddAbdallah/scenes/main/cr7_champions_league/full_scenes/scene06/scene06.wav';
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
voice.addEventListener('ended',()=>{playing=false;starting=false;cancelAnimationFrame(raf);render(T.end);endTimer=setTimeout(()=>{if(window.parent!==window)window.parent.postMessage({type:'CR7_SCENE_ENDED',scene:'06'},'*')},1050)});
voice.addEventListener('error',()=>{if(!remoteAudio){remoteAudio=true;voice.src=REMOTE_AUDIO;voice.load()}else{reset();$('status').textContent='ملف الصوت ما اتحمّلش'}});
addEventListener('message',e=>{const d=e.data||{};if(d.type==='CR7_START')start();if(d.type==='CR7_MUTE'){mute=!!d.muted;voice.volume=mute?0:1}});
addEventListener('keydown',e=>{
  if(e.code==='Enter'||e.code==='NumpadEnter'){e.preventDefault();if(!e.repeat){$('gate').classList.contains('hide')?reset():start()}}
  else if(e.code==='KeyR'){e.preventDefault();reset()}
  else if(e.code==='KeyM'){mute=!mute;voice.volume=mute?0:1;if(window.parent!==window)window.parent.postMessage({type:'CR7_MUTE',muted:mute},'*')}
  else if(e.code==='KeyF')document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})
});
function fit(){const k=Math.min(innerWidth/1920,innerHeight/1080);stage.style.transform=`translate(${(innerWidth-1920*k)/2}px,${(innerHeight-1080*k)/2}px) scale(${k})`}
addEventListener('resize',fit);fit();

const KEYS=Object.keys(PHOTOS);
const whenLoaded=Promise.all(KEYS.map(loadPhoto));
const countText=()=>{const n=KEYS.filter(k=>PHOTOS[k].img).length;return n===KEYS.length?'كل الصور جاهزة':n?`اتحمّل ${n} من ${KEYS.length} صورة — الباقي بيتعرض ببرواز دهب كامل`:'الصور مش موجودة — الشاشات شغالة ببراويز دهب (راجع IMAGE_CREDITS.md)'};
/* زرار البداية ما يتعلقش على صورة بطيئة، وصورة بتوصل متأخر بتتبني من جديد قبل التشغيل بس */
function rebuild(){if(playing||starting)return;build();render(0);$('status').textContent=countText()}
build();render(0);
Promise.race([whenLoaded,new Promise(r=>setTimeout(r,12000))]).then(()=>{rebuild();ready=true;schedule()});
whenLoaded.then(rebuild);
document.fonts&&document.fonts.ready.then(()=>render(playing?voice.currentTime:0));
voice.src='scene06.wav';voice.load();
