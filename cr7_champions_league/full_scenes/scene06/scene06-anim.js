/* SCENE 06 — ميلانو… وكارديف | 2016–17 · الصوت (scene06.wav) هو الساعة الرئيسية */
'use strict';
/* بدايات الجمل متقاسة من وقفات scene06.wav (64.70 ث) */
const T={start:0,question:1.22,may:5.42,milano:7.32,rematch:8.32,second:11.50,shootout:14.38,eyes:16.66,chance:19.46,decisive:23.68,eleventh:25.70,notDone:29.32,oneYear:31.34,cardiff:32.36,challenge:34.26,juve:35.90,notOne:38.00,two:40.28,only:44.58,threeFinals:46.68,back:50.68,history:52.30,different:55.06,thisTime:58.02,rivals:58.96,end:64.70};

/* ───── الدخول والحركة المشتركة ───── */
const pop=(n,x,y,at,t,k=1,r=0)=>{const p=back(at,at+.5,t);around(n,x,y,clamp(p,.001,1.2)*k,r);n.style.opacity=clamp(p*2.5)};
const slide=(n,at,t,dx,dy=0)=>{const p=back(at,at+.55,t);tf(n,`translate(${((1-p)*dx).toFixed(1)} ${((1-p)*dy).toFixed(1)})`);n.style.opacity=clamp(out(at,at+.22,t))};
const label=(s,at,txt,x,y,size=30)=>text(s,at,'kicker',txt,x,y,`font-size:${size}px;letter-spacing:.34em`);
const bump=(t,at,d=.3)=>Math.max(0,1-Math.abs(t-at)/d);
const gt=(p,x,y,str,size,extra={})=>E(p,'text',Object.assign({x,y,'text-anchor':'middle',fill:'url(#goldG)',style:`${NUM};font-weight:700;font-size:${size}px`},extra),str);

/* ───── الصور: الملف المحلي في assets/photos/ بس (مفيش مصدر بديل) ─────
   tag = السطر اللي تحت البرواز · need = اللقطة المطلوبة (بتظهر في الإطار البديل لو الصورة مش موجودة) */
const CRED=(window.PHOTO_CREDITS||{});
const P=(file,tag,need)=>({file,tag,need,credit:CRED[file]||'',srcs:['assets/photos/'+file]});
const PHOTOS={
  sanSiro:P('san-siro-milan.jpg','SAN SIRO · MILAN','Stadio Giuseppe Meazza'),
  penaltyWalk:P('final-2016-ronaldo-penalty-walk.jpg','MILAN · 28 MAY 2016','Ronaldo before the decisive kick'),
  penaltyScore:P('final-2016-ronaldo-penalty-goal.jpg','THE DECISIVE PENALTY','Ronaldo scores the 5th penalty'),
  trophy2016:P('final-2016-real-madrid-trophy.jpg','LA UNDÉCIMA · 2016','Real Madrid lift the cup'),
  cardiff:P('cardiff-national-stadium-2017.jpg','CARDIFF · 3 JUNE 2017','National Stadium of Wales'),
  goal2017:P('final-2017-ronaldo-goal.jpg','CARDIFF · RONALDO','Ronaldo scores against Juventus'),
  turin:P('turin-juventus-stadium.jpg','TURIN · JUVENTUS STADIUM','Juventus Stadium, Turin')
};
function loadPhoto(key){const p=PHOTOS[key];return new Promise(res=>{let i=0,done=false,timer;const img=new Image();img.referrerPolicy='no-referrer';
  const next=()=>{clearTimeout(timer);if(done)return;if(i>=p.srcs.length){done=true;res();return}img.src=p.srcs[i++];timer=setTimeout(next,6000)};
  img.onload=()=>{clearTimeout(timer);done=true;p.img=img;res()};img.onerror=next;next()})}
let ready=false;

const PB={cx:500,cy:515,w:760,h:690};   /* صورة على الشمال */
const photoAt=(s,key,at,enter,box=PB)=>s.cards.push({key,at,box,enter,el:null});

/* ═════ 1 · عشر كاسات… والحادية عشرة فاضية ═════ */
{ const s=shot(0,T.may);
  label(s,.2,'Ten European crowns',960,96);
  rays(s.svg,960,520,260,860,44);pool(s.svg,960,860,820);
  const xs=Array.from({length:11},(_,i)=>960+(i-5)*158),cups=[];
  xs.forEach((x,i)=>{const g=G(s.svg);
    if(i<10){pool(g,x,750,62);const u=use(g,'cup');u.setAttribute('transform',`translate(${x} 610) scale(2.0)`);cups.push({g,x,y:610,at:.3+i*.14})}
    else{E(g,'ellipse',{cx:x,cy:792,rx:80,ry:16,fill:'none',stroke:'#e5b66a','stroke-width':3,'stroke-dasharray':'12 10'});
      E(g,'ellipse',{cx:x,cy:792,rx:80,ry:16,fill:'url(#bounce)',opacity:.55});cups.push({g,x,y:610,at:T.question,empty:true})}});
  const q=text(s,T.question,'num','?',xs[10],590,'font-size:250px');q.pop=true;
  const gl=glints(s,[[xs[2],420,1.6],[xs[7],470,2.3],[xs[10],430,T.question+.6]]),bs=burst(s.svg,22);
  s.draw=t=>{gl(t);cups.forEach(c=>{if(c.empty){const p=back(c.at,c.at+.6,t);c.g.style.opacity=clamp(p*2.5)}else pop(c.g,c.x,c.y,c.at,t,1)});
    bs(xs[10],590,T.question,t,200,.9)};
}

/* ═════ 2 · مايو 2016 · ميلانو ═════ */
{ const s=shot(T.may,T.rematch);const a=T.may;
  photoAt(s,'sanSiro',a,'wipeL');
  label(s,a+.1,'Champions League final',960,96,26);
  rays(s.svg,RX,420,200,520,32);pool(s.svg,RX,760,380);
  const d=drum(s.svg,RX,380,520,270,220);
  const mt=text(s,a+.5,'kicker','28 MAY',RX,600,'font-size:34px;letter-spacing:.4em');
  flag(s,'it',RX-95,660,190,T.milano,1.5);
  const ti=text(s,T.milano,'title','MILANO',RX,930,'font-size:100px');ti.pop=true;
  const gl=glints(s,[[RX-270,260,a+.6],[RX+270,500,a+1.1]]);
  s.draw=t=>{gl(t);d(2015+out(a+.2,a+1.3,t),v=>String(v))};
}

/* ═════ 3 · ريال × أتلتيكو… للمرة التانية ═════ */
{ const s=shot(T.rematch,T.shootout);const a=T.rematch;
  label(s,a+.1,'The Madrid derby',960,96);
  rays(s.svg,960,470,330,860,44);pool(s.svg,960,850,720);
  const c1=club(s.svg,'rm',560,470,215),c2=club(s.svg,'atm',1360,470,215);
  const lb=[['REAL MADRID',560],['ATLÉTICO MADRID',1360]].map(([n,x])=>{const g=G(s.svg);E(g,'text',{x,y:760,'text-anchor':'middle',fill:'#f3d9a4',style:`${SERIF};font-weight:600;font-size:34px;letter-spacing:5px`},n);return g});
  const vs=G(s.svg);medallion(vs,960,470,92);gt(vs,960,500,'II',96);
  const chain=line(s.svg,'M790 470H830M1090 470H1130',5);
  /* شريطين تاريخ تحت: لشبونة 2014 … ميلانو 2016 */
  const t1=G(s.svg),t2=G(s.svg);
  [[t1,760,'2014','LISBON'],[t2,1160,'2016','MILANO']].forEach(([g,x,y,c])=>{slab(g,x-140,840,280,150,26);gt(g,x,925,y,74);E(g,'text',{x,y:966,'text-anchor':'middle',fill:'#f3d9a4',style:`${SERIF};font-weight:600;font-size:22px;letter-spacing:6px`},c)});
  const gl=glints(s,[[560,300,a+.8],[1360,280,a+1.3],[960,380,T.second+.3]]),bs=burst(s.svg,24);
  s.draw=t=>{gl(t);pop(c1,560,470,a+.15,t);pop(c2,1360,470,a+.35,t);lb[0].style.opacity=out(a+.4,a+.8,t);lb[1].style.opacity=out(a+.6,a+1,t);
    reveal(chain,out(a+.8,a+1.4,t));
    slide(t1,a+1.0,t,-90,40);pop(vs,960,470,T.second,t,1);slide(t2,T.second+.1,t,90,40);
    bs(960,470,T.second,t,280,.9)};
}

/* ═════ 4 · ركلات الترجيح ═════ */
{ const s=shot(T.shootout,T.eyes);const a=T.shootout;
  label(s,a+.1,'After extra time',960,96);
  rays(s.svg,700,520,260,760,36);
  const g=goal(s.svg,260,250,1140,650),sp=G(s.svg);
  pool(s.svg,700,860,520);
  E(sp,'ellipse',{cx:700,cy:860,rx:46,ry:11,fill:'#000',opacity:.55});E(sp,'ellipse',{cx:700,cy:858,rx:32,ry:7,fill:'url(#goldG)'});
  const ball=use(s.svg,'ball');
  const n=text(s,a+.5,'num','1 – 1',RX+30,520,'font-size:230px');n.pop=true;
  const sl=G(s.svg);E(sl,'rect',{x:RX-250,y:690,width:560,height:3,fill:'url(#goldG)'});
  label(s,a+.9,'Penalties',RX+30,760,34);
  const gl=glints(s,[[270,260,a+.5],[1130,260,a+.9],[RX-110,380,a+1.2]]);
  s.draw=t=>{gl(t);g.posts.forEach(q=>reveal(q,out(a,a+.6,t)));reveal(g.ground,out(a,a+.6,t));g.net.style.opacity=.3;
    const p=clamp((t-(a+.35))/.5);place(ball,700,lerp(1130,832,out(0,1,p))-Math.sin(p*Math.PI)*70,lerp(6,6.2,p),p*320,t>=a+.3?1:0);
    sl.style.opacity=out(a+.8,a+1.2,t)};
}

/* ═════ 5 · الأنظار على اللحظة الحاسمة — سلّم الركلات ═════ */
function slotMark(p,x,y,r){const g=G(p);
  E(g,'circle',{cx:x+3,cy:y+8,r:r+7,fill:'#000',opacity:.5});
  E(g,'circle',{cx:x,cy:y,r:r+7,fill:'url(#goldD)'});
  E(g,'circle',{cx:x,cy:y,r:r-2,fill:'url(#onyx)',stroke:'#3b2708','stroke-width':2});
  const ok=G(g,{opacity:0}),no=G(g,{opacity:0}),wait=G(g,{opacity:0});
  const b=use(ok,'ball');b.setAttribute('transform',`translate(${x} ${y}) scale(${(r-8)/10})`);
  E(ok,'circle',{cx:x,cy:y,r:r-4,fill:'none',stroke:'url(#goldG)','stroke-width':4});
  E(no,'circle',{cx:x,cy:y,r:r-6,fill:'url(#satin)',stroke:'#3d0105','stroke-width':2});
  E(no,'path',{d:`M${x-16} ${y-16}L${x+16} ${y+16}M${x+16} ${y-16}L${x-16} ${y+16}`,stroke:'#fff3dc','stroke-width':9,'stroke-linecap':'round'});
  E(wait,'circle',{cx:x,cy:y,r:r+16,fill:'none',stroke:'#fff0c6','stroke-width':3});
  return {g,ok,no,wait,x,y,r}}
let SHOOT=null;   /* بيتشارك مع الشاشة 6 */
{ const s=shot(T.eyes,T.decisive);const a=T.eyes;
  photoAt(s,'penaltyWalk',a,'iris');
  label(s,a+.1,'The shoot-out',RX+10,96,28);
  slab(s.svg,975,215,880,650,40);
  const X=i=>1235+i*128;
  for(let i=0;i<5;i++)E(s.svg,'text',{x:X(i),y:330,'text-anchor':'middle',fill:'#e5b66a',style:`${NUM};font-weight:600;font-size:34px;letter-spacing:2px`},String(i+1));
  const rows=[['rm',470],['atm',700]],sl={};
  rows.forEach(([k,y])=>{club(s.svg,k,1075,y,66);sl[k]=Array.from({length:5},(_,i)=>slotMark(s.svg,X(i),y,48))});
  E(s.svg,'rect',{x:1020,y:582,width:790,height:2,fill:'url(#goldG)',opacity:.55});
  SHOOT=sl;
  /* الترتيب الفعلي: ريال ✓✓✓✓ — أتلتيكو ✓✓✓ والرابعة في القائم */
  const seq=[['rm',0,'ok',17.30],['atm',0,'ok',17.95],['rm',1,'ok',18.60],['atm',1,'ok',19.25],['rm',2,'ok',19.90],['atm',2,'ok',20.55],['rm',3,'ok',21.20],['atm',3,'no',21.85]];
  const fifth=sl.rm[4];
  const gl=glints(s,[[1100,260,a+1],[1790,830,a+2.4]]);
  s.draw=t=>{gl(t);
    seq.forEach(([k,i,st,at])=>{const m=sl[k][i],p=back(at,at+.45,t);m[st].style.opacity=clamp(p*3);around(m[st],m.x,m.y,clamp(p,.001,1.15))});
    const wv=t>=22.5?(.5+.5*Math.sin((t-22.5)*7)):0;fifth.wait.style.opacity=smooth(22.5,22.8,t)*(.35+.65*wv)};
}

/* ═════ 6 · ركلة الحسم دخلت 5–3 ═════ */
{ const s=shot(T.decisive,T.eleventh);const a=T.decisive;
  photoAt(s,'penaltyScore',a,'drop');
  label(s,a+.1,'Penalties',RX,96,28);
  rays(s.svg,RX,500,220,560,34);pool(s.svg,RX,840,420);
  const d1=drum(s.svg,RX-165,500,200,290,240),d2=drum(s.svg,RX+165,500,200,290,240);
  E(s.svg,'rect',{x:RX-26,y:492,width:52,height:12,rx:6,fill:'url(#goldG)'});
  [['REAL MADRID',RX-165],['ATLÉTICO',RX+165]].forEach(([n,x])=>E(s.svg,'text',{x,y:770,'text-anchor':'middle',fill:'#f3d9a4',style:`${SERIF};font-weight:600;font-size:28px;letter-spacing:5px`},n));
  const gl=glints(s,[[RX-240,360,a+.5],[RX+240,640,a+.9]]),bs=burst(s.svg,30);
  s.draw=t=>{gl(t);d1(4+out(a+.25,a+.7,t),v=>String(((v%10)+10)%10));d2(3,v=>String(((v%10)+10)%10));bs(RX-165,500,a+.25,t,300,1)};
}

/* ═════ 7 · اللقب الحادي عشر ═════ */
{ const s=shot(T.eleventh,T.notDone);const a=T.eleventh;
  photoAt(s,'trophy2016',a,'rise');
  label(s,a+.1,'Real Madrid · European Cup',RX,96,26);
  rays(s.svg,RX,440,235,640,40);pool(s.svg,RX,930,480);
  const m=medallion(s.svg,RX,440,235);
  const n=text(s,a+.2,'num','10',RX,435,'font-size:270px');
  const bs=burst(s.svg,34),gl=glints(s,[[RX-190,320,a+.8],[RX+180,660,a+1.4],[RX,780,a+2.2]]);
  const cg=G(s.svg),cup=use(cg,'cup');
  s.draw=t=>{gl(t);pop(m,RX,440,a,t);const c=t>=a+.55?11:10;n.d.textContent=c;n.k=1+.22*bump(t,a+.6,.35);
    place(cup,RX,850,2.3,0);cg.style.opacity=out(a+.5,a+1,t);
    bs(RX,440,a+.55,t,340,1)};
}

/* ═════ 8 · بعد سنة: 2016 ← 2017 ═════ */
{ const s=shot(T.notDone,T.cardiff);const a=T.notDone;
  rays(s.svg,960,520,300,900,48);pool(s.svg,960,860,700);
  const d=drum(s.svg,960,520,780,390,310);
  const hands=line(s.svg,'M300 520H560M1360 520H1620',5);
  const gl=glints(s,[[560,330,a+.6],[1380,700,a+1.3],[960,300,T.oneYear+.9]]);
  s.draw=t=>{gl(t);d(2016+smooth(T.oneYear+.1,T.oneYear+.85,t),v=>String(v));
    reveal(hands,out(a+.2,a+.9,t))};
}

/* ═════ 9 · كارديف ═════ */
{ const s=shot(T.cardiff,T.challenge);const a=T.cardiff;
  photoAt(s,'cardiff',a,'flip');
  label(s,a+.1,'Champions League final',960,96,26);
  rays(s.svg,RX,500,230,560,32);pool(s.svg,RX,860,420);
  slab(s.svg,RX-360,300,720,430,40);
  const ti=text(s,a+.3,'title','CARDIFF',RX,470,'font-size:110px');ti.pop=true;
  E(s.svg,'rect',{x:RX-250,y:560,width:500,height:3,fill:'url(#goldG)'});
  text(s,a+.7,'kicker','3 JUNE 2017',RX,640,'font-size:40px;letter-spacing:.34em');
  const gl=glints(s,[[RX-340,310,a+.5],[RX+340,720,a+1]]);
  s.draw=t=>{gl(t)};
}

/* ═════ 10 · التحدي: يوفنتوس ثم ريال ═════ */
{ const s=shot(T.challenge,T.notOne);const a=T.challenge;
  label(s,a+.1,'2017 · The final',960,96);
  rays(s.svg,960,470,330,860,44);pool(s.svg,960,850,720);
  const c1=club(s.svg,'juv',560,470,215),c2=club(s.svg,'rm',1360,470,215);
  const lb=[['JUVENTUS',560],['REAL MADRID',1360]].map(([n,x])=>{const g=G(s.svg);E(g,'text',{x,y:760,'text-anchor':'middle',fill:'#f3d9a4',style:`${SERIF};font-weight:600;font-size:34px;letter-spacing:5px`},n);return g});
  const vs=G(s.svg);medallion(vs,960,470,92);gt(vs,960,500,'VS',72);
  const gl=glints(s,[[560,300,a+.8],[1360,280,T.juve+.6],[960,380,T.juve+1]]),bs=burst(s.svg,24);
  s.draw=t=>{gl(t);pop(c1,560,470,a+.1,t);pop(c2,1360,470,T.juve,t);lb[0].style.opacity=out(a+.35,a+.75,t);lb[1].style.opacity=out(T.juve+.25,T.juve+.65,t);pop(vs,960,470,T.juve+.5,t);bs(1360,470,T.juve,t,300,.9)};
}

/* ═════ 11 · مش هدف واحد ═════ */
{ const s=shot(T.notOne,T.two);const a=T.notOne;
  rays(s.svg,700,480,260,760,36);pool(s.svg,700,870,520);
  const g=goal(s.svg,260,230,1140,650);
  const balls=[[640,.5],[820,1.25]].map(([x,at],i)=>({x,at:a+at,b:use(s.svg,'ball'),fl:flare(s.svg,60),bs:burst(s.svg,14)}));
  const n=text(s,a+1.3,'num','2',RX+60,500,'font-size:420px');n.pop=true;
  const gl=glints(s,[[270,240,a+.4],[1130,240,a+.9],[RX-20,300,a+1.4]]);
  s.draw=t=>{gl(t);g.posts.forEach(q=>reveal(q,out(a,a+.5,t)));reveal(g.ground,out(a,a+.5,t));g.net.style.opacity=.3;
    balls.forEach(q=>{const p=clamp((t-(q.at-.38))/.38),d=t>=q.at,fall=d?clamp((t-q.at)/.55):0;
      place(q.b,lerp(q.x-380,q.x,p),lerp(1040,420,p)-Math.sin(p*Math.PI)*110+fall*fall*(280),lerp(7,3.4,p),p*900+fall*180,t>=q.at-.38?1:0);
      const v=d&&t<q.at+.4?1-(t-q.at)/.4:0;place(q.fl,q.x,420,.4+(1-v)*1.1,t*200,v);q.bs(q.x,420,q.at,t,190,.7)})};
}

/* ═════ 12 · 4–1 وهدفين لرونالدو ═════ */
{ const s=shot(T.two,T.only);const a=T.two;
  photoAt(s,'goal2017',a,'diag');
  s.upd=matchCard(s,{cx:1400,y:175,home:'juv',away:'rm',at:a,w:860,goals:[
    [a+.75,'20′','RONALDO',1],[a+1.55,'27′','MANDŽUKIĆ',0],[a+2.2,'61′','CASEMIRO',1],[a+2.75,'64′','RONALDO',1],[a+3.55,'90′','ASENSIO',1]]});
  const gl=glints(s,[[1000,230,a+.9],[1800,820,a+2.8]]);
  s.draw=t=>{gl(t);s.upd(t)};
}

/* ═════ 13 · الوحيد في التاريخ: 3 نهائيات ═════ */
{ const s=shot(T.only,T.back);const a=T.only;
  label(s,a+.1,'Goals in Champions League finals',960,96,26);
  rays(s.svg,960,330,190,640,40);pool(s.svg,960,520,300);
  const m=medallion(s.svg,960,330,175);
  const star=G(s.svg),pts5=Array.from({length:10},(_,i)=>{const r=i%2?46:110,an=-Math.PI/2+i*Math.PI/5;return [960+Math.cos(an)*r,335+Math.sin(an)*r]});
  E(star,'polygon',{points:pts5.map(p=>p.join(',')).join(' '),fill:'url(#goldG)',stroke:'#3b2708','stroke-width':3,'stroke-linejoin':'round'});
  const n=text(s,T.threeFinals,'num','3',960,325,'font-size:240px');n.pop=true;
  const plates=[[480,'2008','MOSCOW',T.threeFinals+.75],[960,'2014','LISBON',T.threeFinals+1.95],[1440,'2017','CARDIFF',T.threeFinals+3.15]].map(([x,y,c,at])=>{
    const g=G(s.svg);slab(g,x-215,590,430,300,34);gt(g,x,745,y,134);
    E(g,'text',{x,y:815,'text-anchor':'middle',fill:'#f3d9a4',style:`${SERIF};font-weight:600;font-size:30px;letter-spacing:8px`},c);
    const b=use(g,'ball');b.setAttribute('transform',`translate(${x} 650) scale(2.3)`);
    return {g,x,at,bs:burst(s.svg,18)}});
  const gl=glints(s,[[800,230,a+.8],[1120,430,a+1.6],[1440,610,T.threeFinals+3.4]]);
  s.draw=t=>{gl(t);pop(m,960,330,a,t);
    around(star,960,335,clamp(back(a+.15,a+.75,t),.001,1.2)*(1-smooth(T.threeFinals-.1,T.threeFinals+.25,t)));star.style.opacity=clamp(back(a+.15,a+.75,t)*2)*(1-smooth(T.threeFinals-.1,T.threeFinals+.25,t));
    plates.forEach(q=>{slide(q.g,q.at,t,0,150);q.bs(q.x,640,q.at,t,200,.8)})};
}

/* ═════ 14 · لقب ورا لقب ═════ */
{ const s=shot(T.back,T.history);const a=T.back;
  rays(s.svg,960,520,300,900,48);pool(s.svg,960,850,760);
  const cs=[[620,'2016',a+.1],[1300,'2017',a+.55]].map(([x,y,at])=>{const g=G(s.svg);pool(g,x,760,150);
    const u=use(g,'cup');u.setAttribute('transform',`translate(${x} 540) scale(4.4)`);
    const pl=G(g);slab(pl,x-135,810,270,130,24);gt(pl,x,905,y,76);return {g,x,at}});
  /* حلقتين متشابكتين بين الكاسين */
  const rings=G(s.svg);E(rings,'circle',{cx:925,cy:520,r:44,fill:'none',stroke:'url(#goldD)','stroke-width':14});E(rings,'circle',{cx:995,cy:520,r:44,fill:'none',stroke:'url(#goldD)','stroke-width':14});
  const gl=glints(s,[[620,330,a+.5],[1300,330,a+.9]]),bs=burst(s.svg,22);
  s.draw=t=>{gl(t);cs.forEach(c=>pop(c.g,c.x,540,c.at,t));
    rings.style.opacity=out(a+.7,a+1.1,t);around(rings,960,520,lerp(.5,1,out(a+.7,a+1.1,t)));bs(960,520,a+.7,t,260,.8)};
}

/* ═════ 15 · عدّاد الأهداف: 67 ← 105 ═════ */
{ const s=shot(T.history,T.different);const a=T.history;
  label(s,a+.05,'Champions League career goals',960,96,28);
  const r=rays(s.svg,960,520,260,740,40);pool(s.svg,960,860,520);
  const m=medallion(s.svg,960,520,235);
  const n=text(s,a+.05,'num','67',960,510,'font-size:270px');
  const ring=Array.from({length:38},(_,i)=>{const an=-Math.PI/2+i*Math.PI*2/38,x=960+Math.cos(an)*330,y=520+Math.sin(an)*330,g=G(s.svg),b=use(g,'ball');b.setAttribute('transform',`translate(${x} ${y}) scale(1.35)`);return {g,x,y}});
  const bs=burst(s.svg,34),gl=glints(s,[[780,330,a+.9],[1150,700,a+1.7]]);
  s.draw=t=>{gl(t);around(r,960,520,1,t*8);pop(m,960,520,a,t);
    const k=clamp((t-a-.25)/1.9),c=Math.round(67+38*(1-Math.pow(1-k,2)));n.d.textContent=c;n.k=1+.14*bump(t,a+2.15,.35);
    ring.forEach((q,i)=>{const on=c>=68+i;q.g.style.opacity=on?1:.16});
    bs(960,520,a+2.15,t,360,.9)};
}

/* ═════ 16 · المرة الجاية: 2017 ← 2018 ═════ */
{ const s=shot(T.different,T.rivals);const a=T.different;
  rays(s.svg,960,520,300,900,48);pool(s.svg,960,860,700);
  const d=drum(s.svg,960,520,780,390,310);
  text(s,a+1.1,'kicker','APRIL',960,820,'font-size:40px;letter-spacing:.5em');
  const gl=glints(s,[[560,330,a+.6],[1380,700,a+1.3],[960,300,a+2.3]]);
  s.draw=t=>{gl(t);d(2017+smooth(a+.7,a+1.7,t),v=>String(v))};
}

/* ═════ 17 · تورينو: جمهور الخصم ═════ */
{ const s=shot(T.rivals,T.end);const a=T.rivals;
  photoAt(s,'turin',a,'blinds');
  label(s,a+.1,'3 April 2018',RX,96,28);
  const rg=Array.from({length:4},()=>E(s.svg,'circle',{cx:RX,cy:470,r:10,fill:'none',stroke:'#e5b66a','stroke-width':5}));
  rays(s.svg,RX,470,170,540,32);pool(s.svg,RX,760,400);
  flag(s,'it',RX-95,400,190,a+.5,1.45);
  const ti=text(s,a+.6,'title','TURIN',RX,860,'font-size:118px');ti.pop=true;
  const gl=glints(s,[[RX-260,250,a+1],[RX+260,720,a+1.8]]);
  s.draw=t=>{gl(t);rg.forEach((c,i)=>{const k=((t-a-.9)/3.4-i*.25),f=k<0?0:k%1,rr=60+f*470;c.setAttribute('r',rr.toFixed(1));c.setAttribute('stroke-width',(6-f*5).toFixed(1));c.style.opacity=k<0?0:(1-f)*.85})};
}

/* ───────── الصور: كارت مبروز لكل صورة بحركة دخول مختلفة ───────── */
const ENTER={
  wipeL:(p)=>({clip:p<.999?`inset(-60px ${(1-p)*100}% -90px -60px)`:'none',tr:`translateX(${((1-p)*-90).toFixed(1)}px)`}),
  iris:(p)=>({clip:p<.999?`circle(${(p*78).toFixed(1)}% at 50% 50%)`:'none',tr:`scale(${lerp(1.14,1,p).toFixed(4)})`}),
  drop:(p)=>{const q=back(0,1,p);return {clip:'none',tr:`translateY(${((1-q)*-760).toFixed(1)}px) rotate(${((1-q)*-9).toFixed(2)}deg)`}},
  rise:(p)=>({clip:p<.999?`inset(${((1-p)*100).toFixed(1)}% -60px -90px -60px)`:'none',tr:`translateY(${((1-p)*170).toFixed(1)}px) scale(${lerp(.94,1,p).toFixed(4)})`}),
  flip:(p)=>({clip:'none',tr:`perspective(1900px) rotateY(${((1-p)*-84).toFixed(2)}deg) translateX(${((1-p)*-120).toFixed(1)}px)`}),
  diag:(p)=>{const x=lerp(-40,150,p);return {clip:p<.999?`polygon(-100px -100px,${x}% -100px,${x-34}% 120%,-100px 120%)`:'none',tr:`translateX(${((1-p)*-50).toFixed(1)}px)`}},
  blinds:(p)=>({clip:'none',mask:p<.999?`repeating-linear-gradient(90deg,#000 0,#000 ${(p*70).toFixed(1)}px,transparent ${(p*70).toFixed(1)}px,transparent 70px)`:'none',tr:`scale(${lerp(1.06,1,p).toFixed(4)})`})
};
/* إطار بديل لو الصورة مش موجودة: لوح دهب كامل بدل شاشة فاضية */
function plateHTML(p){return `<svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid meet" style="position:absolute;inset:0;width:100%;height:100%">`+
  `<defs><radialGradient id="plG" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#3a2512"/><stop offset=".6" stop-color="#1b1008"/><stop offset="1" stop-color="#0c0703"/></radialGradient></defs>`+
  `<rect width="600" height="400" fill="url(#plG)"/><rect x="26" y="26" width="548" height="348" fill="none" stroke="#e5b66a" stroke-opacity=".45" stroke-width="2"/>`+
  `<rect x="40" y="40" width="520" height="320" fill="none" stroke="#e5b66a" stroke-opacity=".2" stroke-width="1"/>`+
  `<g transform="translate(300 170)"><circle r="78" fill="#120b06" stroke="#e5b66a" stroke-width="3"/><circle r="64" fill="none" stroke="#e5b66a" stroke-opacity=".5" stroke-width="1.5" stroke-dasharray="4 7"/><use href="#ball" transform="scale(4.6)"/></g>`+
  `<text x="300" y="300" text-anchor="middle" fill="#f3d9a4" font-family="Cormorant Garamond,Georgia,serif" font-weight="600" font-size="20" letter-spacing="4">${p.need.toUpperCase()}</text>`+
  `<text x="300" y="332" text-anchor="middle" fill="#b9ab92" font-family="Cormorant Garamond,Georgia,serif" font-weight="500" font-size="15" letter-spacing="6">${p.file}</text></svg>`}
function buildPhotos(){
  shots.forEach(s=>s.cards.forEach(c=>{
    if(c.el){c.el.remove();c.el=null}
    const p=PHOTOS[c.key],nw=p.img?p.img.naturalWidth:600,nh=p.img?p.img.naturalHeight:400;
    const k=Math.min(c.box.w/nw,c.box.h/nh,2.2),w=Math.round(nw*k),h=Math.round(nh*k);
    const d=document.createElement('div');d.className='card'+(p.img?'':' empty');d.style.cssText=`width:${w}px;height:${h}px;left:${c.box.cx-w/2}px;top:${c.box.cy-h/2}px`;
    if(p.img){const im=p.img.cloneNode();im.referrerPolicy='no-referrer';d.appendChild(im)}else d.insertAdjacentHTML('beforeend',plateHTML(p));
    d.insertAdjacentHTML('beforeend','<i></i><b></b><b></b><b></b><b></b>');
    const tag=document.createElement('span');tag.textContent=p.tag;d.appendChild(tag);
    s.d.insertBefore(d,s.svg);c.el=d}));
}

/* غبار دافي */
const dust=$('dust').getContext('2d');
const motes=Array.from({length:130},(_,i)=>{const r=k=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};return{x:r(1)*1920,y:r(2)*1080,r:1+r(3)*r(3)*6,v:8+r(4)*26,f:r(5)*6.28}});
function drawDust(t){dust.clearRect(0,0,1920,1080);motes.forEach(m=>{const y=((m.y-m.v*t)%1100+1100)%1100,x=m.x+Math.sin(t*.4+m.f)*30;dust.fillStyle=`rgba(255,214,150,${(.12+.2*(.5+.5*Math.sin(t*1.3+m.f))).toFixed(3)})`;dust.beginPath();dust.arc(x,y,m.r,0,6.29);dust.fill()})}

const FLASH=[T.question,T.decisive+.25,T.eleventh+.55,T.two+.75,T.two+2.75,T.threeFinals,T.history+2.15];
function render(t){
  let credit='';
  shots.forEach((s,i)=>{
    const o=(s.a?smooth(s.a-.02,s.a+.16,t):1)*(1-smooth(s.b-.16,s.b-.02,t));
    s.d.style.visibility=o>0?'visible':'hidden';s.d.style.opacity=o;if(!o)return;
    const dir=i%2?1:-1,inP=s.a?out(s.a,s.a+.4,t):1,outP=smooth(s.b-.2,s.b,t);
    s.d.style.transform=`translateX(${(dir*((1-inP)*110-outP*110)).toFixed(1)}px) scale(${(1+clamp(t-s.a,0,9)*.003-outP*.025).toFixed(4)})`;
    s.cards.forEach(c=>{if(!c.el)return;const p=out(c.at,c.at+.7,t),gone=c.until?smooth(c.until-.2,c.until,t):0,e=ENTER[c.enter](p),drift=1+clamp(t-c.at-.7,0,9)*.0035;
      c.el.style.opacity=clamp(p*2)*(1-gone);
      c.el.style.clipPath=e.clip;c.el.style.webkitMaskImage=c.el.style.maskImage=e.mask||'none';
      c.el.style.setProperty('--sheen',(-60+smooth(c.at+.7,c.at+2.1,t)*200)+'%');
      c.el.style.transform=`${e.tr} scale(${drift.toFixed(4)})`;
      if(t>=c.at&&!gone&&PHOTOS[c.key].credit)credit=PHOTOS[c.key].credit});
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
const USED=[...new Set(shots.flatMap(s=>s.cards.map(c=>c.key)))];

/* ───────── التشغيل (ملف الصوت هو الساعة) ───────── */
let AC=null,playing=false,starting=false,mute=false,raf=0,lastT=0,startTimer=null,endTimer=null,remoteAudio=false;
const REMOTE_AUDIO='https://raw.githubusercontent.com/MahmouddAbdallah/scenes/main/cr7_champions_league/full_scenes/scene06/scene06.wav';
/* مؤثرات الصوت الخفيفة (بتتولّد في المتصفح، ملف الصوت نفسه ما اتلمسش) */
function graph(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C()}return AC}
function playHit(kind='goal'){if(mute)return;try{if(!graph())return;if(AC.state==='suspended')AC.resume();const now=AC.currentTime;const o=AC.createOscillator(),g=AC.createGain();o.type=kind==='title'?'triangle':'sine';o.frequency.setValueAtTime(kind==='title'?660:kind==='record'?110:74,now);o.frequency.exponentialRampToValueAtTime(kind==='title'?990:kind==='record'?55:32,now+.32);g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(kind==='title'?.11:.12,now+.025);g.gain.exponentialRampToValueAtTime(.0001,now+.36);o.connect(g).connect(AC.destination);o.start(now);o.stop(now+.4)}catch(e){}}
const HITS=[[T.question,'title'],[T.decisive+.25,'goal'],[T.eleventh+.55,'record'],[T.two+.75,'goal'],[T.two+2.75,'goal'],[T.threeFinals,'title'],[T.history+2.15,'record']];
function loop(){if(!playing)return;const t=voice.currentTime;render(t);HITS.forEach(([h,k])=>{if(lastT<h&&t>=h&&t-h<.45)playHit(k)});lastT=t;if(!voice.paused&&!voice.ended)raf=requestAnimationFrame(loop)}
function schedule(){
  if(!starting||startTimer||!ready||voice.readyState<2)return;
  startTimer=setTimeout(async()=>{startTimer=null;if(!starting)return;
    try{lastT=0;voice.currentTime=0;voice.volume=mute?0:1;playing=true;await voice.play();starting=false;cancelAnimationFrame(raf);loop()}
    catch(e){reset();$('status').textContent='المتصفح منع الصوت — اضغط ابدأ تاني'}},300);
}
function start(){
  if(playing||starting){reset();return}
  $('gate').classList.add('hide');clearTimeout(endTimer);lastT=0;starting=true;
  try{const c=graph();if(c&&c.state==='suspended')c.resume().then(()=>playHit('record')).catch(()=>{});else playHit('record')}catch(e){}
  schedule();
}
function reset(){starting=false;playing=false;clearTimeout(startTimer);clearTimeout(endTimer);startTimer=null;cancelAnimationFrame(raf);voice.pause();try{voice.currentTime=0}catch(e){}lastT=0;render(0);$('gate').classList.remove('hide')}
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
addEventListener('resize',fit);fit();render(0);
const whenLoaded=Promise.all(USED.map(loadPhoto));
const countText=()=>{const n=USED.filter(k=>PHOTOS[k].img).length;return n===USED.length?'كل الصور جاهزة':n?`اتحمّل ${n} من ${USED.length} صورة — الباقي إطارات بديلة (assets/photos/README.txt)`:'مفيش صور لسه — الشاشات شغالة بإطارات بديلة (assets/photos/README.txt)'};
/* زرار البداية ما يتعلقش على صورة بطيئة */
function photosIn(){buildPhotos();render(playing?voice.currentTime:0);$('status').textContent=countText()}
Promise.race([whenLoaded,new Promise(r=>setTimeout(r,12000))]).then(()=>{ready=true;photosIn();schedule()});
whenLoaded.then(photosIn);
document.fonts&&document.fonts.ready.then(()=>render(playing?voice.currentTime:0));
voice.src='scene06.wav';voice.load();
