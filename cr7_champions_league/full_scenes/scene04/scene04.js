/* SCENE 04 — الحيطة | 2010–2013 · الصوت (scene04.wav) هو الساعة الرئيسية */
'use strict';
/* متقاسة من وقفات scene04.wav (62.69 ث) */
const T={start:0,madrid:2.08,hard:5.26,lyon:8.76,result:10.8,hardest:13.08,semis:16.70,s2:18.36,s3:19.82,barca:23.34,bayern:24.80,pens:26.7,dortmund:28.40,exits:30.74,letdown:32.02,strange:34.70,scoring:35.72,top:38.58,twelve:41.1,fifty:43.55,awe:45.92,r2:47.12,r3:48.46,three:50.70,dream:52.98,next:55.26,diff:56.78,lisbon:58.12,smash:60.55,wall:60.9,end:62.69};

/* ───── الصور: الملف المحلي في ../assets/photos/ الأول، وبعدين المصدر الأصلي ───── */
const GU='https://i.guim.co.uk/img/static/sys-images/Guardian/Pix/pictures/',Q='?crop=none&dpr=1&s=none&width=';
const FP='https://commons.wikimedia.org/wiki/Special:FilePath/';
const gu=(f,path)=>['../assets/photos/'+f,GU+path+Q+'1600',GU+path+Q+'900'];
const PHOTOS={
  arrival:{tag:'REAL MADRID · 2010',srcs:['../assets/photos/arrival.jpg','https://upload.wikimedia.org/wikipedia/commons/6/61/Cristiano_Ronaldo%2C_2010.jpg',FP+'Cristiano_Ronaldo%2C_2010.jpg?width=1600']},
  lyon:{tag:'REAL MADRID – LYON · 10 MARCH 2010',srcs:['../assets/photos/lyon.jpg',FP+'Toulalan_Ronaldo_Cissokho_Madrid-Lyon_20100310_231217.jpg?width=1600']},
  lyonClose:{tag:'MADRID · 10 MARCH 2010',srcs:['../assets/photos/lyon_close.jpg',FP+'Madrid-Lyon_20100310_231640_%284424118305%29.jpg?width=1600']},
  barca:{tag:'SEMI-FINAL · 27 APRIL 2011',srcs:gu('barcelona.jpg','2011/4/27/1303931643978/sport-007.jpg')},
  bayern:{tag:'NEUER SAVES · 25 APRIL 2012',srcs:gu('bayern_penalty.jpg','2012/4/26/1335433153082/Manuel-Neuer-002.jpg')},
  bayernAfter:{tag:'THE SHOOT-OUT · 2012',srcs:gu('bayern_after.jpg','2012/4/26/1335433149656/Real-Madrid-CF-v-Bayern-M-001.jpg')},
  dortmund:{tag:'DORTMUND · 24 APRIL 2013',srcs:gu('dortmund.jpg','2013/4/24/1366832478515/Cristiano-Ronaldo-skippin-011.jpg')},
  goals:{tag:'GOAL No. 50 · DORTMUND 2013',srcs:gu('fifty_goal.jpg','2013/4/24/1366833297720/Cristiano-Ronaldo-celebra-016.jpg')}
};
function loadPhoto(key){const p=PHOTOS[key];return new Promise(res=>{let i=0;const img=new Image();const next=()=>{if(i>=p.srcs.length){res();return}img.src=p.srcs[i++]};img.onload=()=>{p.img=img;res()};img.onerror=next;next()})}
let ready=false;

/* ───── شارات الأندية: ملفات PNG زي ما هي. اللي مالوش ملف بيتكتب اسمه بس (من غير رسم شعار) ───── */
const CLUB={rm:['real-madrid','REAL','MADRID'],bar:['barcelona','FC','BARCELONA'],lyon:['lyon','OLYMPIQUE','LYONNAIS'],bay:['bayern-munich','BAYERN','MÜNCHEN'],bvb:['borussia-dortmund','BORUSSIA','DORTMUND']};
function club(s,key,x,y,r){
  const [file,a,b]=CLUB[key],g=G(s.svg);medallion(g,x,y,r);
  E(g,'circle',{cx:x,cy:y,r:r*.79,fill:'#f4ead6'});
  const name=G(g),fs=l=>Math.min(r*.3,r*1.9/l.length);
  [[a,-.08],[b,.26]].forEach(([l,dy])=>E(name,'text',{x,y:y+r*dy,'text-anchor':'middle',fill:'#3b2708',style:`${SERIF};font-weight:700;font-size:${fs(l).toFixed(0)}px;letter-spacing:1px`},l));
  const im=new Image(),src=`../assets/crests/${file}.png`;
  im.onload=()=>{const k=Math.min(r*1.08/im.naturalWidth,r*1.24/im.naturalHeight),w=im.naturalWidth*k,h=im.naturalHeight*k;name.remove();E(g,'image',{href:src,x:x-w/2,y:y-h/2,width:w,height:h})};
  im.src=src;return g;
}
/* دخول بقفزة */
const pop=(n,x,y,at,t,k=1,r=0)=>{const p=back(at,at+.5,t);around(n,x,y,clamp(p,.001,1.2)*k,r);n.style.opacity=clamp(p*2.5)};
/* عملة بتلف وهي داخلة */
const coin=(n,x,y,at,t)=>{const p=out(at,at+.8,t);around(n,x,y,.5+.5*p,0,Math.max(.04,Math.abs(Math.cos((1-p)*Math.PI*2.5)))*(.5+.5*p));
  n.setAttribute('transform',`translate(${x} ${y}) scale(${Math.max(.04,Math.abs(Math.cos((1-p)*Math.PI*2.5))).toFixed(3)} 1) scale(${(.5+.5*p).toFixed(3)}) translate(${-x} ${-y})`);n.style.opacity=clamp(p*3)};
/* دخول من جنب */
const slide=(n,at,t,dx,dy=0)=>{const p=back(at,at+.6,t);tf(n,`translate(${((1-p)*dx).toFixed(1)} ${((1-p)*dy).toFixed(1)})`);n.style.opacity=clamp(out(at,at+.25,t))};
const label=(s,at,txt,x,y,size=30)=>text(s,at,'kicker',txt,x,y,`font-size:${size}px;letter-spacing:.34em`);

/* ───── الحيطة: طوب دهب مجسّم ───── */
let wallN=0;
function wall(parent,x0,y0,cols,rows,bw,bh){
  const g=G(parent),list=[],id='wallClip'+(wallN++),cp=ADD(g,'clipPath',{id});E(cp,'rect',{x:0,y:135,width:1920,height:945});g.setAttribute('clip-path',`url(#${id})`);
  for(let r=0;r<rows;r++){const off=r%2?bw/2:0;
    for(let c=0;c<cols+(r%2?1:0);c++){
      let x=x0+c*bw-off,w=bw;if(x<x0){w-=x0-x;x=x0}if(x+w>x0+cols*bw)w=x0+cols*bw-x;
      const y=y0+r*bh,b=G(g);
      E(b,'rect',{x:x+2,y:y+2,width:w-4,height:bh-4,rx:7,fill:'url(#goldD)'});
      E(b,'rect',{x:x+8,y:y+8,width:w-16,height:bh-16,rx:4,fill:'url(#landG)',stroke:'#2a1a05','stroke-width':2});
      E(b,'rect',{x:x+8,y:y+8,width:w-16,height:bh-16,rx:4,fill:'url(#shadeY)'});
      E(b,'path',{d:`M${x+14} ${y+13}H${x+w-14}`,stroke:'#fff3c4',opacity:.5,'stroke-width':2.5,'stroke-linecap':'round'});
      list.push({n:b,x:x+w/2,y:y+bh/2,r,c,i:list.length});
    }}
  return {g,list,clip:`url(#${id})`};
}
/* الطوب بينزل صف صف من تحت لفوق */
const build=(w,rows,at,t,step=.17)=>w.list.forEach(b=>{const a=at+(rows-1-b.r)*step+((b.i*7)%5)*.025,f=clamp((t-a)/.4),e=f*f;
  const bounce=t>a+.4?Math.max(0,.25-(t-a-.4))*Math.abs(Math.sin((t-a)*26))*34:0;
  tf(b.n,`translate(0 ${(-(1-e)*720-bounce).toFixed(1)})`);b.n.style.opacity=t>=a?clamp(f*4):0});

/* ═════ 1 · وصول مدريد ═════ */
{ const s=shot(0,T.hard);s.z0=0;
  photo(s,'arrival',.05,LB,1);
  kicker(s,.1,'A new white chapter');
  rays(s.svg,RX,430,230,520,32);
  const pl=G(s.svg);plinth(pl,RX,655,330);
  const rm=club(s,'rm',RX,440,190);
  flag(s,'es',1110,215,150,1.5,4.4);flag(s,'pt',1685,215,150,.7,4.4);
  const y=text(s,T.madrid,'num','2009',RX,875,'font-size:170px');y.pop=true;
  label(s,T.madrid+.7,'Cristiano Ronaldo',RX,980,32);
  const bs=burst(s.svg,22),gl=glints(s,[[1230,270,1],[1580,540,2.4],[1320,830,3.2]]);
  s.draw=t=>{gl(t);coin(rm,RX,440,.25,t);slide(pl,.1,t,0,260);bs(RX,440,T.madrid,t,420,1)};
}

/* ═════ 2 · الكاس ورا بوابة بتقفل ═════ */
{ const s=shot(T.hard,T.lyon);const a=T.hard;
  kicker(s,a+.15,'Europe had other plans');
  const r=rays(s.svg,960,500,250,720,36);pool(s.svg,960,900,560);
  const pl=G(s.svg);plinth(pl,960,770,380);
  const cg=G(s.svg),cup=use(cg,'cup');
  const gate=G(s.svg);E(gate,'rect',{x:590,y:170,width:740,height:34,rx:10,fill:'url(#goldD)',stroke:'#3b2708','stroke-width':2});
  for(let i=0;i<9;i++){const x=622+i*84.5;E(gate,'rect',{x:x-10,y:195,width:20,height:700,rx:10,fill:'url(#goldD)',stroke:'#2a1a05','stroke-width':2});E(gate,'path',{d:`M${x-15} 893L${x} 936L${x+15} 893Z`,fill:'url(#goldD)',stroke:'#2a1a05','stroke-width':2})}
  [430,800].forEach(y=>E(gate,'rect',{x:600,y,width:720,height:24,rx:9,fill:'url(#goldD)',stroke:'#2a1a05','stroke-width':2}));
  const lock=G(s.svg);E(lock,'path',{d:'M915 800v-50a45 45 0 0 1 90 0v50',fill:'none',stroke:'url(#silverD)','stroke-width':22});
  E(lock,'rect',{x:885,y:785,width:150,height:125,rx:22,fill:'url(#goldD)',stroke:'#3b2708','stroke-width':4});E(lock,'circle',{cx:960,cy:835,r:17,fill:'#1a1006'});E(lock,'rect',{x:953,y:840,width:14,height:40,rx:5,fill:'#1a1006'});
  const bs=burst(s.svg,26),gl=glints(s,[[620,185,a+1.3],[1300,430,a+1.9],[1020,330,a+.5]]);
  const slam=a+1.15;
  s.draw=t=>{gl(t);around(r,960,500,1,t*6);
    place(cup,960,505+Math.sin(t*2)*8,6.2,0,1);pop(cg,960,520,a,t);
    const f=clamp((t-(slam-.45))/.45);tf(gate,`translate(0 ${(-(1-f*f)*900).toFixed(1)})`);gate.style.opacity=f>0?1:0;
    pop(lock,960,840,slam+.35,t);shake(s.svg,t,slam,15);bs(960,900,slam,t,520,1)};
}

/* ═════ 3 · 2010 · ليون ═════ */
{ const s=shot(T.lyon,T.result);const a=T.lyon;
  photo(s,'lyon',a,LB,-1);
  kicker(s,a+.1,'Round of 16');
  rays(s.svg,RX,470,220,520,28);pool(s.svg,RX,880,360);
  flag(s,'fr',1210,245,400,a+.15,1.75);
  const y=text(s,a+.4,'num','2010',RX,880,'font-size:190px');y.pop=true;
  const gl=glints(s,[[1203,223,a+.8],[1640,700,a+1.2]]);
  s.draw=t=>gl(t);
}

/* ═════ 4 · نتيجة ليون ═════ */
{ const s=shot(T.result,T.hardest);const a=T.result;
  kicker(s,a+.05,'Second leg · 10 March 2010');
  rays(s.svg,960,420,200,760,40);
  const rm=club(s,'rm',460,390,165),ly=club(s,'lyon',1460,390,165);
  const d1=drum(s.svg,850,390,150,220,170),d2=drum(s.svg,1070,390,150,220,170);
  flag(s,'es',395,640,150,a+.3,1.7);flag(s,'fr',1395,640,150,a+.45,1.7);
  label(s,a+.7,'Aggregate',960,625,28);
  const agg=text(s,a+.85,'num','1 – 2',960,745,'font-size:170px');agg.pop=true;
  const out_=enamel(s.svg,960,925,360,120,'OUT',70);
  const bs=burst(s.svg,22,'#ffb3a0'),gl=glints(s,[[300,300,a+.5],[1620,300,a+.9]]);
  s.draw=t=>{gl(t);slide(rm,a,t,-500);slide(ly,a+.1,t,500);
    d1(out(a+.25,a+.75,t),v=>String(((v%10)+10)%10));d2(out(a+.4,a+.9,t),v=>String(((v%10)+10)%10));
    const at=a+1.45,p=out(at,at+.25,t);out_.style.opacity=smooth(at,at+.08,t);around(out_,960,925,lerp(2.4,1,p),-5);bs(960,925,at+.15,t,340,.8);shake(s.svg,t,at+.2,10)};
}

/* ═════ 5 · أصعب اللحظات ═════ */
{ const s=shot(T.hardest,T.semis);const a=T.hardest;
  photo(s,'lyonClose',a,{cx:960,cy:515,w:1200,h:690},1);
  kicker(s,a+.1,'The hardest years begin');
  const al=E(s.svg,'rect',{width:1920,height:1080,fill:'url(#alarm)'});
  const yrs=['2011','2012','2013'].map((y,i)=>{const x=660+i*300,g=G(s.svg);enamel(g,x,985,220,76,y,52,'onyx');return {g,at:a+1.5+i*.35}});
  s.draw=t=>{al.style.opacity=smooth(a+.8,a+1.6,t)*(.2+.18*Math.pow(Math.max(0,Math.sin(t*4.5)),4));yrs.forEach(q=>slide(q.g,q.at,t,0,140))};
}

/* ═════ 6 · الحيطة: 3 نصف نهائي ═════ */
{ const s=shot(T.semis,T.barca);const a=T.semis;
  kicker(s,a+.1,'The wall · three semi-finals in a row');
  pool(s.svg,960,905,860);
  const w=wall(s.svg,260,420,7,6,200,80);
  const years=[['2011','es'],['2012','de'],['2013','de']];
  const ats=[T.s2,T.s3,T.s3+1.15];
  const med=years.map(([y,c],i)=>{const x=510+i*450;flag(s,c,x-80,160,170,ats[i]+.1,1.5);
    const g=G(s.svg);medallion(g,x,645,145);E(g,'text',{x,y:672,'text-anchor':'middle',fill:'url(#goldG)',style:`${SERIF};font-weight:600;font-size:86px;font-variant-numeric:lining-nums`},y);return {g,x,at:ats[i]}});
  const tx=text(s,T.s3+1.6,'title','SEMI-FINAL × 3',960,975,'font-size:80px');
  const bs=med.map(()=>burst(s.svg,14)),gl=glints(s,[[270,425,a+1.6],[1650,890,a+2.4]]);
  s.draw=t=>{gl(t);build(w,6,a,t);med.forEach((m,i)=>{pop(m.g,m.x,645,m.at,t);bs[i](m.x,645,m.at,t,240,.8);});shake(w.g,t,T.s3+1.15,8)};
}

/* ═════ كارت نصف النهائي ═════ */
function semi(a,b,o){
  const s=shot(a,b);
  photo(s,o.photo,a,LB,o.dir);
  kicker(s,a+.05,o.kicker);
  rays(s.svg,1400,360,190,480,28);
  const c=club(s,o.club,1315,340,165);
  flag(s,o.flag,1590,215,170,a+.15,1.75);
  const d1=drum(s.svg,1270,700,170,230,180),d2=drum(s.svg,1530,700,170,230,180);
  E(s.svg,'rect',{x:1376,y:694,width:48,height:12,rx:6,fill:'url(#goldD)'});
  label(s,a+.25,'Madrid',1270,872,24);label(s,a+.3,o.name,1530,872,24);
  label(s,a+.4,o.foot,1400,950,26);
  const gl=glints(s,[[1170,250,a+.4],[1630,800,a+.8]]);
  s.draw=t=>{gl(t);coin(c,1315,340,a,t);d1(o.score[0]*out(a+.1,a+.65,t));d2(o.score[1]*out(a+.2,a+.85,t))};
  return s;
}
semi(T.barca,T.bayern,{photo:'barca',dir:1,kicker:'2011 · Barcelona',club:'bar',flag:'es',name:'Barça',score:[1,3],foot:'Aggregate'});
semi(T.bayern,T.pens,{photo:'bayern',dir:-1,kicker:'2012 · Bayern München',club:'bay',flag:'de',name:'Bayern',score:[3,3],foot:'Aggregate'});

/* ═════ ركلات الترجيح ═════ */
{ const s=shot(T.pens,T.dortmund);const a=T.pens;
  photo(s,'bayernAfter',a,LB,1);
  kicker(s,a+.05,'Penalty shoot-out');
  const g=goal(s.svg,1090,230,1710,520);
  const ball=use(s.svg,'ball'),gv=G(s.svg),gi=G(gv);glove(gi);
  const d1=drum(s.svg,1270,740,170,230,180),d2=drum(s.svg,1530,740,170,230,180);
  E(s.svg,'rect',{x:1376,y:734,width:48,height:12,rx:6,fill:'url(#goldD)'});
  label(s,a+.1,'Madrid',1270,915,24);label(s,a+.15,'Bayern',1530,915,24);
  const fl=flare(s.svg,70),bs=burst(s.svg,18),hit=a+.65;
  s.draw=t=>{g.posts.forEach(q=>reveal(q,out(a,a+.3,t)));reveal(g.ground,out(a,a+.3,t));g.net.style.opacity=.3;
    const p=clamp((t-(a+.15))/.5),r=out(hit,hit+.7,t);
    if(t<hit)place(ball,lerp(1400,1190,p),lerp(500,330,p),lerp(5,3,p),p*800,1);else place(ball,lerp(1190,1600,r),lerp(330,190,r),3,t*600,1-smooth(hit+.5,hit+.8,t));
    const dv=out(a+.1,hit,t);place(gv,lerp(1560,1195,dv),lerp(420,320,dv),.95,lerp(35,-32,dv),smooth(a,a+.2,t));
    const q=t-hit,v=q>0&&q<.5?1-q/.5:0;place(fl,1195,335,.5+(1-v)*1.4,q*160,v);bs(1195,335,hit,t,240,.8);shake(s.svg,t,hit,10);
    d1(out(a+.5,a+1,t));d2(3*out(a+.6,a+1.3,t))};
}

semi(T.dortmund,T.exits,{photo:'dortmund',dir:-1,kicker:'2013 · Borussia Dortmund',club:'bvb',flag:'de',name:'Dortmund',score:[3,4],foot:'Aggregate'});

/* ═════ كل مرة خروج ═════ */
{ const s=shot(T.exits,T.letdown);const a=T.exits;
  kicker(s,a,'Every single time');
  const al=E(s.svg,'rect',{width:1920,height:1080,fill:'url(#alarm)'});
  const cards3=[['2011','bar'],['2012','bay'],['2013','bvb']].map(([y,k],i)=>{const x=480+i*480,g=G(s.svg);
    E(g,'rect',{x:x-200+10,y:190+16,width:400,height:720,rx:36,fill:'#000',opacity:.55});
    E(g,'rect',{x:x-200,y:190,width:400,height:720,rx:36,fill:'url(#goldD)'});E(g,'rect',{x:x-184,y:206,width:368,height:688,rx:26,fill:'url(#onyx)',stroke:'#3b2708','stroke-width':3});
    E(g,'text',{x,y:330,'text-anchor':'middle',fill:'url(#goldG)',style:`${SERIF};font-weight:600;font-size:100px;font-variant-numeric:lining-nums`},y);
    const c=club({svg:g},k,x,510,130);
    const st=G(g);enamel(st,x,760,300,120,'EXIT',66);
    return {g,st,x,at:a+i*.13}});
  s.draw=t=>{al.style.opacity=.25*smooth(a+.2,a+.5,t);cards3.forEach((c,i)=>{slide(c.g,c.at,t,0,i%2?-45:140);const at=a+.55+i*.17;c.st.style.opacity=smooth(at,at+.06,t);around(c.st,c.x,760,lerp(2,1,out(at,at+.18,t)),-9);});shake(s.svg,t,a+.55,7)};
}

/* ═════ خيبة أمل: الكاس بتبعد ═════ */
{ const s=shot(T.letdown,T.strange);const a=T.letdown;
  kicker(s,a+.1,'So close · out of reach');
  const r=rays(s.svg,960,430,160,620,36);
  const stairs=G(s.svg);
  for(let i=0;i<6;i++){const w=1100-i*150,y=900-i*66,g=G(stairs);E(g,'rect',{x:960-w/2,y,width:w,height:66,fill:'url(#onyx)'});E(g,'rect',{x:960-w/2-10,y:y-10,width:w+20,height:15,rx:6,fill:'url(#goldD)',stroke:'#3b2708'})}
  const cg=G(s.svg),cup=use(cg,'cup');
  const ball=use(s.svg,'ball');
  const cold=E(s.svg,'rect',{width:1920,height:1080,fill:'url(#cold)'});cold.style.mixBlendMode='screen';
  const gl=glints(s,[[1060,300,a+.4]]);
  s.draw=t=>{gl(t);const k=smooth(a+.4,a+2.3,t);around(r,960,430,1,t*4);r.style.opacity=1-.8*k;
    place(cup,960,lerp(390,270,k),lerp(4.2,2.2,k),0,1-.45*k);
    /* الكورة بتطلع السلم وبعدين بتقع */
    const u=clamp((t-a-.1)/1.3),f=clamp((t-a-1.4)/1.1);
    const step=u*4,hop=Math.abs(Math.sin(step*Math.PI))*70;
    place(ball,lerp(430,780,u)-f*f*520,lerp(866,600,u)-hop+f*f*430,4.4,u*600-f*700,1);
    cold.style.opacity=.75*k};
}

/* ═════ بس ماكانش بيقف عن التسجيل ═════ */
{ const s=shot(T.strange,T.top);const a=T.strange;
  kicker(s,a+.1,'But the goals never stopped');
  rays(s.svg,960,540,300,820,40);pool(s.svg,960,880,760);
  const all=G(s.svg),g=goal(all,470,250,1450,840);
  const targets=[[600,380],[1310,420],[760,690],[1180,330],[960,540]];
  const shots5=targets.map(([x,y],i)=>({x,y,at:a+.75+i*.5,b:use(s.svg,'ball'),fl:flare(s.svg,60),bs:burst(s.svg,14),from:i%2?[1760,990]:[160,990]}));
  const n=text(s,a+1,'num','+1',1665,450,'font-size:170px');n.pop=true;
  s.draw=t=>{g.posts.forEach(q=>reveal(q,out(a,a+.45,t)));reveal(g.ground,out(a,a+.45,t));g.net.style.opacity=.3;
    let c=0,last=0;shots5.forEach(q=>{const p=clamp((t-(q.at-.42))/.42),done=t>=q.at;if(done){c++;last=q.at}
      const x=lerp(q.from[0],q.x,p),y=lerp(q.from[1],q.y,p)-Math.sin(p*Math.PI)*150,fall=done?Math.min(1,(t-q.at)/.5):0;
      place(q.b,x,y+fall*fall*(790-q.y),lerp(8,3.6,p),p*900+fall*200,t>=q.at-.42?1:0);
      const v=done&&t<q.at+.4?1-(t-q.at)/.4:0;place(q.fl,q.x,q.y,.4+(1-v)*1.2,t*200,v);q.bs(q.x,q.y,q.at,t,200,.7);});
    n.d.textContent='+'+Math.max(1,c);n.k=1+.25*Math.max(0,1-(t-last)/.3);
    g.net.setAttribute('transform',last&&t<last+.4?`translate(${(Math.sin((t-last)*45)*9*(1-(t-last)/.4)).toFixed(1)} 0)`:'')};
}

/* ═════ 2013 · هداف البطولة · 12 ═════ */
{ const s=shot(T.top,T.twelve+.55);const a=T.top;
  kicker(s,a+.1,'2012/13 · Champions League top scorer');
  const r=rays(s.svg,960,485,260,660,36);pool(s.svg,960,860,720);
  const wr=G(s.svg),leaves=[];
  for(const k of[-1,1])for(let i=0;i<15;i++){const th=(70-i*9.6)*Math.PI/180,R=300,x=960+k*Math.cos(th)*R,y=485+Math.sin(th)*R,tang=Math.atan2(-Math.cos(th),Math.sin(th)*k)*180/Math.PI,g=G(wr);
    [-1,1].forEach(q=>E(g,'path',{d:'M0 0C14-22 46-22 62 0C46 22 14 22 0 0Z',fill:'url(#goldD)',stroke:'#3b2708','stroke-width':1.6,transform:`rotate(${q*34})`}));leaves.push({g,x,y,a:tang,i})}
  const m=medallion(s.svg,960,485,215);
  const n=text(s,a+.25,'num','0',960,477,'font-size:290px');
  const rack=G(s.svg);E(rack,'rect',{x:210,y:900,width:1500,height:26,rx:13,fill:'url(#goldD)',stroke:'#3b2708','stroke-width':2});
  const a0=a+.5,a1=T.twelve;
  const balls=Array.from({length:12},(_,i)=>{const sx=290+i*122;E(rack,'ellipse',{cx:sx,cy:896,rx:40,ry:10,fill:'#1a1006',stroke:'#e5b66a','stroke-width':2});return {b:use(s.svg,'ball'),sx,a:a0+(a1-a0-.5)*i/11}});
  label(s,a+.8,'Goals',960,990,30);
  const bs=burst(s.svg,34),gl=glints(s,[[700,300,a+.8],[1240,330,a+1.6],[1500,880,a+2]]);
  s.draw=t=>{gl(t);around(r,960,485,1,t*8);
    leaves.forEach(L=>{const at=a+.1+L.i*.04,p=back(at,at+.4,t);tf(L.g,`translate(${L.x.toFixed(1)} ${L.y.toFixed(1)}) rotate(${L.a.toFixed(1)}) scale(${(clamp(p,.001,1.1)*(1+.03*Math.sin(t*2+L.i))).toFixed(3)})`);L.g.style.opacity=clamp(p*2)});
    pop(m,960,485,a,t);let c=0;
    balls.forEach(q=>{const p=out(q.a,q.a+.5,t);if(t>=q.a+.45)c++;place(q.b,lerp(960,q.sx,p),lerp(485,860,p)-Math.sin(p*Math.PI)*160,lerp(7,3.9,p),(1-p)*540,t>=q.a?1:0)});
    n.d.textContent=c;n.k=1+.22*Math.max(0,1-Math.abs(t-a1)/.3);bs(960,485,a1,t,560,1)};
}

/* ═════ مقارنة الهدافين: أعمدة عملات ═════ */
function coinStack(p,x,base,n,metal){return Array.from({length:n},(_,i)=>{const g=G(p),y=base-i*40;
  E(g,'path',{d:`M${x-120} ${y-30}v30a120 26 0 0 0 240 0v-30`,fill:`url(#${metal})`,stroke:'#2a1a05','stroke-width':2});
  E(g,'ellipse',{cx:x,cy:y-30,rx:120,ry:26,fill:`url(#${metal})`,stroke:'#2a1a05','stroke-width':2});
  E(g,'ellipse',{cx:x,cy:y-30,rx:94,ry:18,fill:'none',stroke:'#fff',opacity:.45,'stroke-width':2});return g})}
{ const s=shot(T.twelve+.55,T.fifty);const a=T.twelve+.55;
  kicker(s,a+.05,'The race for top scorer · 2012/13');
  rays(s.svg,670,470,220,640,32);pool(s.svg,670,870,260);pool(s.svg,1250,870,260);
  const A=coinStack(s.svg,670,850,12,'goldD'),B=coinStack(s.svg,1250,850,10,'silverD');
  const n1=text(s,a+.5,'num','12',670,265,'font-size:180px'),n2=text(s,a+.65,'num','10',1250,345,'font-size:180px');
  label(s,a+.3,'Ronaldo',670,935,34);label(s,a+.4,'Lewandowski',1250,935,34);
  flag(s,'pt',210,520,190,a+.2,2);
  const gl=glints(s,[[560,380,a+.8],[1370,460,a+1.2]]);
  s.draw=t=>{gl(t);[A,B].forEach(S=>S.forEach((c,i)=>{const at=a+.05+i*.06,f=clamp((t-at)/.3);tf(c,`translate(0 ${(-(1-f*f)*110).toFixed(1)})`);c.style.opacity=clamp(f*2.5)}));
    n1.d.textContent=Math.round(12*out(a+.2,a+1,t));n2.d.textContent=Math.round(10*out(a+.3,a+1,t))};
}

/* ═════ الهدف رقم 50 ═════ */
{ const s=shot(T.fifty,T.awe);const a=T.fifty;
  photo(s,'goals',a,LB,1);
  kicker(s,a+.1,'Champions League goal number');
  const m=G(s.svg);pool(m,RX,850,340);medallion(m,RX,500,235);
  const n=text(s,a+.1,'num','0',RX,494,'font-size:280px');
  const balls=Array.from({length:50},(_,i)=>use(s.svg,'ball'));
  label(s,a+1,'24 April 2013 · Dortmund',RX,935,24);
  const bs=burst(s.svg,36),gl=glints(s,[[1180,300,a+1.1],[1620,700,a+1.5]]);
  s.draw=t=>{gl(t);const p=out(a+.1,a+1.35,t),c=Math.round(50*p);n.d.textContent=c;n.k=1+.2*Math.max(0,1-Math.abs(t-a-1.2)/.3);
    pop(m,RX,500,a,t);
    balls.forEach((b,i)=>{const ang=-Math.PI/2+i*Math.PI*2/50+(t-a)*.22,R=300,q=back(a+.1+i*.022,a+.4+i*.022,t);
      place(b,RX+Math.cos(ang)*R*q,500+Math.sin(ang)*R*q,1.55,t*90+i*30,i<c?1:0)});
    bs(RX,500,a+1.25,t,520,1)};
}

/* ═════ تخيلوا: خروج ورا خروج والأرقام بتزيد ═════ */
{ const s=shot(T.awe,T.three);const a=T.awe;
  kicker(s,a+.1,'Goals per season at Madrid');
  pool(s.svg,740,860,720);
  const data=[['2009/10',7,'fr',a+.2],['2010/11',6,'es',a+.7],['2011/12',10,'de',T.r2],['2012/13',12,'de',T.r3]];
  const cols=data.map(([yr,v,fc,at],i)=>{const x=250+i*310,h=v*38,g=G(s.svg);
    E(g,'rect',{x:x-82,y:790-h,width:164,height:h,rx:8,fill:'url(#goldD)',stroke:'#3b2708','stroke-width':2});
    E(g,'rect',{x:x-60,y:790-h+18,width:120,height:Math.max(0,h-34),rx:5,fill:'url(#landG)'});
    E(g,'ellipse',{cx:x,cy:790-h,rx:82,ry:15,fill:'url(#goldD)',stroke:'#fff3c4','stroke-width':2});
    const base=G(s.svg);E(base,'rect',{x:x-100,y:790,width:200,height:30,rx:6,fill:'url(#goldD)',stroke:'#3b2708'});
    const n=text(s,at+.3,'num',String(v),x,790-h-80,'font-size:120px');
    label(s,at+.1,yr,x,854,28);
    flag(s,fc,x-55,916,100,at+.35,1.12);
    return {g,n,v,at}});
  const tot=G(s.svg);pool(tot,1610,860,230);medallion(tot,1610,500,200);
  const tn=text(s,a+.4,'num','15',1610,492,'font-size:220px');
  label(s,a+.6,'Career total',1610,790,24);
  const bs=burst(s.svg,28),gl=glints(s,[[1480,350,a+1],[250,460,a+2]]);
  s.draw=t=>{gl(t);let total=15,last=a;
    cols.forEach(c=>{const p=back(c.at,c.at+.6,t);tf(c.g,`translate(0 790) scale(1 ${clamp(p,.001,1.06).toFixed(3)}) translate(0 -790)`);c.g.style.opacity=t>=c.at?1:0;
      const q=out(c.at,c.at+.6,t);c.n.d.textContent=Math.round(c.v*q);total+=c.v*q;if(t>=c.at+.5)last=c.at+.5});
    pop(tot,1610,500,a+.2,t);tn.d.textContent=Math.round(total);tn.k=1+.14*Math.max(0,1-(t-last)/.35);bs(1610,500,T.r3+.6,t,420,1)};
}

/* ═════ 3 مرات قريب ═════ */
{ const s=shot(T.three,T.dream);const a=T.three;
  kicker(s,a+.1,'One step from the final');
  rays(s.svg,1430,330,150,520,32);pool(s.svg,1430,700,330);
  const pl=G(s.svg);plinth(pl,1430,560,300);
  const cg=G(s.svg),cup=use(cg,'cup');place(cup,1430,375,3.7);
  const shield=E(s.svg,'ellipse',{cx:1430,cy:390,rx:220,ry:240,fill:'url(#glass)',stroke:'#fff3d0','stroke-width':3});
  const balls=[0,1,2].map(i=>({b:use(s.svg,'ball'),at:a+.15+i*.55}));
  const bs=balls.map(()=>burst(s.svg,12));
  const med=['2011','2012','2013'].map((y,i)=>{const x=330+i*270,g=G(s.svg);medallion(g,x,880,100,'silverD');E(g,'text',{x,y:900,'text-anchor':'middle',fill:'url(#goldG)',style:`${SERIF};font-weight:600;font-size:58px;font-variant-numeric:lining-nums`},y);return {g,x}});
  const n=text(s,a+.3,'num','1',520,400,'font-size:400px');
  label(s,a+.5,'Times',520,640,34);
  s.draw=t=>{let c=0,last=a;
    balls.forEach((q,i)=>{const hit=q.at+.45,p=clamp((t-q.at)/.45),r=clamp((t-hit)/.7);let x,y;
      if(t<hit){x=lerp(330+i*270,1215,p);y=lerp(880,420,p)-Math.sin(p*Math.PI)*200}else{x=1215-r*(260+i*40);y=420+r*r*560}
      if(t>=hit){c++;last=hit}
      place(q.b,x,y,4,t*500,t>=q.at?1-smooth(.8,1,r):0);bs[i](1215,420,hit,t,200,.6);pop(med[i].g,med[i].x,880,hit,t)});
    n.d.textContent=Math.max(1,c);n.k=1+.25*Math.max(0,1-(t-last)/.3);
    shield.style.opacity=.25+.75*Math.max(0,1-(t-last)/.35)*(c?1:0)};
}

/* ═════ الحلم اتأجل: ساعة رملية ═════ */
{ const s=shot(T.dream,T.next);const a=T.dream;
  kicker(s,a+.1,'The dream had to wait');
  rays(s.svg,960,540,260,760,36);pool(s.svg,960,950,360);
  const H=G(s.svg);
  [180,900].forEach(y=>{E(H,'rect',{x:740,y:y-22,width:440,height:44,rx:14,fill:'url(#goldD)',stroke:'#3b2708','stroke-width':2})});
  [762,1158].forEach(x=>E(H,'rect',{x:x-12,y:198,width:24,height:684,rx:12,fill:'url(#goldD)',stroke:'#2a1a05','stroke-width':2}));
  const top='M820 205C820 400 940 480 950 540H970C980 480 1100 400 1100 205Z',bot='M950 540C940 600 820 680 820 875H1100C1100 680 980 600 970 540Z';
  const mk=(d,id)=>{const c=ADD(H,'clipPath',{id});E(c,'path',{d});return G(H,{'clip-path':`url(#${id})`})};
  const t1=E(mk(top,'hg1'),'rect',{x:800,width:320,fill:'url(#sand)'}),b1=E(mk(bot,'hg2'),'path',{fill:'url(#sand)'});
  const stream=E(H,'path',{d:'M960 540V875',stroke:'#fff0bd','stroke-width':5,'stroke-dasharray':'10 7'});
  [top,bot].forEach(d=>E(H,'path',{d,fill:'url(#glass)',stroke:'#fff3d0','stroke-opacity':.6,'stroke-width':3}));
  const gl=glints(s,[[760,180,a+.4],[1180,900,a+.9]]);
  s.draw=t=>{gl(t);pop(H,960,540,a,t);const k=clamp((t-a)/(T.next-a));
    t1.setAttribute('y',lerp(300,500,k));t1.setAttribute('height',240);
    const h=lerp(30,190,k);b1.setAttribute('d',`M810 880V${875-h*.35}Q960 ${875-h*1.4} 1110 ${875-h*.35}V880Z`);stream.setAttribute('stroke-dashoffset',-t*120)};
}

/* ═════ الموسم اللي جاي مختلف ═════ */
{ const s=shot(T.next,T.lisbon);const a=T.next;
  kicker(s,a+.1,'The next season');
  const r=rays(s.svg,960,500,300,900,44);pool(s.svg,960,830,560);
  const yr=drum(s.svg,960,500,760,380,280);
  const slash=text(s,T.diff,'title','2013 / 14',960,905,'font-size:92px');
  const bs=burst(s.svg,36),gl=glints(s,[[570,300,a+.5],[1350,700,T.diff],[1340,300,T.diff+.5]]);
  s.draw=t=>{gl(t);around(r,960,500,1,t*10);const k=smooth(T.diff-.4,T.diff+.35,t);r.style.opacity=.2+.8*k;yr(k,v=>String(2013+v));bs(960,500,T.diff+.35,t,620,1.1)};
}

/* ═════ لشبونة: الحيطة بتتكسر ═════ */
{ const s=shot(T.lisbon,T.end+9);const a=T.lisbon,hit=T.smash;
  kicker(s,a+.1,'Lisbon · 2014');
  const behind=G(s.svg),r=rays(behind,960,490,200,800,44);pool(behind,960,865,520);
  plinth(behind,960,735,360);const cg=G(behind),cup=use(cg,'cup');place(cup,960,490,5.7);
  flag(s,'pt',205,260,280,hit+.15,3.2);flag(s,'pt',1450,260,280,hit+.3,3.2);
  const w=wall(s.svg,460,190,5,9,200,78);
  const ball=use(s.svg,'ball'),trail=Array.from({length:6},()=>use(s.svg,'ball'));
  const fl=flare(s.svg,150),bs=burst(s.svg,44),cf=confetti(s.svg,90,hit+.2,['#fff0c6','#e5b66a','#ffffff','#c8923f']);
  const y=text(s,T.wall+.2,'num','2014',960,965,'font-size:150px');y.pop=true;
  const gl=glints(s,[[780,280,hit+.5],[1180,420,hit+.9],[960,230,hit+1.2]]);
  s.draw=t=>{gl(t);around(r,960,490,1,t*7);
    build(w,9,a,t,.1);
    if(t<hit)w.g.setAttribute('clip-path',w.clip);else w.g.removeAttribute('clip-path');
    const p=clamp((t-(hit-.8))/.8),bez=u=>[lerp(150,960,u),lerp(960,560,u)-Math.sin(u*Math.PI)*260];
    const q=bez(p);place(ball,q[0],q[1],lerp(10,6,p),p*900,t>=hit-.8&&t<hit?1:0);
    trail.forEach((n,k)=>{const u=Math.max(0,p-(k+1)*.045),b=bez(u);place(n,b[0],b[1],lerp(10,6,u)*(1-k*.1),u*900,t>=hit-.8&&t<hit?.45-k*.07:0)});
    /* كل طوبة بتطير من مركز الخبطة */
    if(t>=hit){const d=t-hit;w.list.forEach(b=>{const dx=b.x-960,dy=b.y-560,len=Math.hypot(dx,dy)||1,sp=900+(b.i*97)%700;
      const x=dx/len*sp*d+(((b.i*31)%11)-5)*14*d,yy=dy/len*sp*d*.7+900*d*d-180*d,rot=((b.i%2)*2-1)*(140+(b.i*53)%260)*d;
      b.n.setAttribute('transform',`translate(${x.toFixed(1)} ${yy.toFixed(1)}) rotate(${rot.toFixed(1)} ${b.x} ${b.y})`);b.n.style.opacity=1-smooth(.55,1.1,d)})}
    const e=t-hit,v=e>0&&e<.7?1-e/.7:0;place(fl,960,560,1+(1-v)*3,e*120,v);bs(960,560,hit,t,760,1.2);cf(t);shake(s.svg,t,hit,22)};
}

/* ───── الصور بنسبة أبعادها الأصلية ───── */
function buildPhotos(){
  shots.forEach(s=>s.cards.forEach(c=>{
    if(c.el){c.el.remove();c.el=null}
    const p=PHOTOS[c.key];if(!p.img)return;
    const nw=p.img.naturalWidth,nh=p.img.naturalHeight,k=Math.min(c.box.w/nw,c.box.h/nh,2.2),w=Math.round(nw*k),h=Math.round(nh*k);
    const d=document.createElement('div');d.className='card';d.style.cssText=`width:${w}px;height:${h}px;left:${c.box.cx-w/2}px;top:${c.box.cy-h/2}px`;
    d.appendChild(p.img.cloneNode());d.insertAdjacentHTML('beforeend','<i></i><b></b><b></b><b></b><b></b>');
    if(c.key!=='lyonClose'){const tag=document.createElement('span');tag.textContent=p.tag;d.appendChild(tag)}
    s.d.insertBefore(d,s.svg);c.el=d}));
}

/* غبار دافي */
const dust=$('dust').getContext('2d');
const motes=Array.from({length:130},(_,i)=>{const r=k=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};return{x:r(1)*1920,y:r(2)*1080,r:1+r(3)*r(3)*6,v:8+r(4)*26,f:r(5)*6.28}});
function drawDust(t){dust.clearRect(0,0,1920,1080);motes.forEach(m=>{const y=((m.y-m.v*t)%1100+1100)%1100,x=m.x+Math.sin(t*.4+m.f)*30;dust.fillStyle=`rgba(255,214,150,${(.12+.2*(.5+.5*Math.sin(t*1.3+m.f))).toFixed(3)})`;dust.beginPath();dust.arc(x,y,m.r,0,6.29);dust.fill()})}

const FLASH=[T.madrid,T.hard+1.15,T.result+1.65,T.pens+.65,T.twelve,T.fifty+1.25,T.smash];
function render(t){
  shots.forEach((s,i)=>{
    const o=(s.a?smooth(s.a-.02,s.a+.2,t):1)*(1-smooth(s.b-.2,s.b-.02,t));
    s.d.style.visibility=o>0?'visible':'hidden';s.d.style.opacity=o;if(!o)return;
    /* كل شاشة بتدخل من جنب وبتخرج للناحية التانية */
    const dir=i%2?1:-1,inP=s.a?out(s.a,s.a+.45,t):1,outP=smooth(s.b-.24,s.b,t);
    s.d.style.transform=`translateX(${(dir*((1-inP)*130-outP*130)).toFixed(1)}px) scale(${(1+clamp(t-s.a,0,9)*.004-outP*.03).toFixed(4)})`;
    s.cards.forEach(c=>{if(!c.el)return;const p=out(c.at,c.at+.8,t);c.el.style.opacity=clamp(p*2);
      c.el.style.clipPath=p<.999?(c.from>0?`inset(-60px ${(1-p)*100}% -90px -60px)`:`inset(-60px -60px -90px ${(1-p)*100}%)`):'none';
      c.el.style.setProperty('--sheen',(-60+smooth(c.at+.7,c.at+2.2,t)*200)+'%');
      c.el.style.transform=`translateX(${((1-p)*-90*c.from).toFixed(1)}px)`});
    s.items.forEach(it=>{const p=smooth(it.at,it.at+(it.pop?.25:.45),t),v=p*(1-smooth(it.until-.2,it.until,t));
      it.d.style.opacity=v;const metal=it.metal;
      it.d.style.filter=(metal?'drop-shadow(0 3px 0 #4a3011) drop-shadow(0 14px 22px rgba(0,0,0,.75)) drop-shadow(0 0 34px rgba(229,182,106,.3)) ':'')+(p<1?`blur(${((1-p)*12).toFixed(1)}px)`:'');
      if(metal)it.d.style.backgroundPosition=`${(140-((Math.max(0,t-it.at)+2.4)%3.4)/1.5*180).toFixed(1)}% 0,0 0`;
      const sc=(it.pop?lerp(1.6,1,out(it.at,it.at+.4,t)):1)*(it.k||1);
      it.d.style.transform=`translate(-50%,-50%) translateY(${((1-p)*30).toFixed(1)}px) scale(${sc.toFixed(3)})`});
    if(s.draw)s.draw(t);
    if(s.flags)s.flags.forEach(f=>f(t));
  });
  let fl=0;FLASH.forEach(at=>{const a=t-at;if(a>=0&&a<.5)fl=(at===T.smash?.45:.16)*(1-a/.5)});$('flash').style.opacity=fl;
  {const p=smooth(T.lisbon-.35,T.lisbon+.35,t);$('sweep').style.opacity=p>0&&p<1?1:0;$('sweep').style.left=lerp(-420,1920,p)+'px'}
  drawDust(t);
}
const USED=[...new Set(shots.flatMap(s=>s.cards.map(c=>c.key)))];

/* ───────── playback (narration file is the master clock) ───────── */
    let AC = null, playing = false, starting = false, mute = false, raf = 0, lastT = 0, startTimer = null, remoteAudio = false;
    const REMOTE_AUDIO = 'https://raw.githubusercontent.com/MahmouddAbdallah/scenes/main/cr7_champions_league/full_scenes/scene04/scene04.wav';
    /* sound effects: unchanged from the previous version */
    function graph() { if (!AC) { const C = window.AudioContext || window.webkitAudioContext; if (C) AC = new C() } return AC }
    function tone(a, b, d, g, at = 0, type = 'sine') { if (mute || !AC) return; const t = AC.currentTime + at, o = AC.createOscillator(), v = AC.createGain(); o.type = type; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(Math.max(1, b), t + d); v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(g, t + .025); v.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(v).connect(AC.destination); o.start(t); o.stop(t + d + .05) }
    function impact() { if (mute || !AC) return; tone(74, 31, .28, .24, 0, 'sine'); tone(148, 63, .18, .07, 0, 'triangle') }
    const THUMPS = [T.madrid, T.hard + 1.15, T.result + 1.65, T.pens + .65, T.twelve, T.fifty + 1.25, T.smash];
    function frame(t) { render(t); if (playing) { THUMPS.forEach(h => { if (lastT < h && t >= h && t - h < .5) impact() }); lastT = t } }
    function loop() { if (!playing) return; frame(voice.currentTime); if (!voice.paused && !voice.ended) raf = requestAnimationFrame(loop) }
    function schedule() {
      if (!starting || startTimer || !ready || voice.readyState < 2) return;
      startTimer = setTimeout(async () => {
        startTimer = null; if (!starting) return;
        try { lastT = 0; voice.currentTime = 0; voice.volume = mute ? 0 : 1; playing = true; await voice.play(); starting = false; cancelAnimationFrame(raf); loop() }
        catch (e) { reset(); $('status').textContent = 'المتصفح منع الصوت — اضغط ابدأ تاني' }
      }, 500);
    }
    function start() {
      if (playing || starting) { reset(); return }
      $('gate').classList.add('hide'); lastT = 0; starting = true;
      try { const c = graph(); if (c && c.state === 'suspended') c.resume().then(impact).catch(() => { }); else impact() } catch (e) { }
      schedule();
    }
    function reset() { starting = false; playing = false; clearTimeout(startTimer); startTimer = null; cancelAnimationFrame(raf); voice.pause(); try { voice.currentTime = 0 } catch (e) { } lastT = 0; render(0); $('gate').classList.remove('hide') }
    $('start').addEventListener('click', start);
    voice.addEventListener('canplay', schedule);
    voice.addEventListener('ended', () => { playing = false; starting = false; cancelAnimationFrame(raf); render(T.end); setTimeout(() => { if (window.parent !== window) window.parent.postMessage({ type: 'CR7_SCENE_ENDED', scene: '04' }, '*') }, 550) });
    voice.addEventListener('error', () => { if (!remoteAudio) { remoteAudio = true; voice.src = REMOTE_AUDIO; voice.load() } else { reset(); $('status').textContent = 'ملف الصوت ما اتحمّلش' } });
    addEventListener('message', e => { const d = e.data || {}; if (d.type === 'CR7_START') start(); if (d.type === 'CR7_MUTE') { mute = !!d.muted; voice.volume = mute ? 0 : 1 } });
    addEventListener('keydown', e => {
      if (e.code === 'Enter' || e.code === 'NumpadEnter') { e.preventDefault(); if (!e.repeat) { $('gate').classList.contains('hide') ? reset() : start() } }
      else if (e.code === 'KeyR') { e.preventDefault(); reset() }
      else if (e.code === 'KeyM') { mute = !mute; voice.volume = mute ? 0 : 1; if (window.parent !== window) window.parent.postMessage({ type: 'CR7_MUTE', muted: mute }, '*') }
      else if (e.code === 'KeyF') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => { })
    });
function fit(){const k=Math.min(innerWidth/1920,innerHeight/1080);stage.style.transform=`translate(${(innerWidth-1920*k)/2}px,${(innerHeight-1080*k)/2}px) scale(${k})`}
addEventListener('resize',fit);fit();render(0);
const whenLoaded=Promise.all(Object.keys(PHOTOS).filter(k=>USED.includes(k)).map(loadPhoto));
const countText=()=>{const n=USED.filter(k=>PHOTOS[k].img).length;return n===USED.length?'كل الصور جاهزة':`اتحمّل ${n} من ${USED.length} صور — راجع الإنترنت`};
/* never block the start button forever on a slow photo */
Promise.race([whenLoaded,new Promise(r=>setTimeout(r,12000))]).then(()=>{ready=true;buildPhotos();render(playing?voice.currentTime:0);$('status').textContent=countText();schedule()});
whenLoaded.then(()=>{buildPhotos();render(playing?voice.currentTime:0);if(!playing&&!starting)$('status').textContent=countText()});
voice.src='scene04.wav';voice.load();
