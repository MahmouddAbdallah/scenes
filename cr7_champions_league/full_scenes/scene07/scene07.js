/* SCENE 07 — المقصية في تورينو · موسم 2017/18 · قرار الرحيل | الصوت (scene07.wav) هو الساعة الرئيسية
   كل شاشة = فكرة واحدة. الصور في photos.js، الخامات في scene07-lib.js، الشعارات في scene07-teams.js
   بدايات الجمل متقاسة من وقفات scene07.wav (81.22 ث) بـ ffmpeg silencedetect — مش من أرقام الـ JSON (دي نص الحقيقي تقريبًا) */
'use strict';
const T={start:0,
  whistle:5.10, notAfter:5.26, scored:6.51, qMark:3.90,
  turin:8.95, match:11.35, cross:13.05, rise:15.65, kick:17.26, net:19.25, surprise:22.30,
  ovation:26.30, moment:32.50, world:35.45, season:42.20, fifteen:44.40, sixth:46.65,
  kyiv:49.80, score:52.05, fifth:54.21, feb:58.10, hundred:60.20, tunnel:63.85, five:66.30,
  expected:70.40, decision:74.07, leaves:75.85, nine:78.55, chapter:80.19, end:81.22};

/* ───── حركة مشتركة ───── */
const pop=(n,x,y,at,t,k=1,r=0)=>{const p=back(at,at+.5,t);around(n,x,y,clamp(p,.001,1.2)*k,r);n.style.opacity=clamp(p*2.5)};
const slide=(n,at,t,dx,dy=0)=>{const p=back(at,at+.55,t);tf(n,`translate(${((1-p)*dx).toFixed(1)} ${((1-p)*dy).toFixed(1)})`);n.style.opacity=clamp(out(at,at+.22,t))};
const label=(s,at,txt,x,y,size=26)=>text(s,at,'kicker',txt,x,y,`font-size:${size}px;letter-spacing:.34em`);
const bump=(t,at,d=.3)=>Math.max(0,1-Math.abs(t-at)/d);
const gt=(p,x,y,str,size,extra={})=>E(p,'text',Object.assign({x,y,'text-anchor':'middle',fill:'url(#goldG)',style:`${NUM};font-weight:700;font-size:${size}px`},extra),str);
const small=(p,x,y,str,size=26,sp=6)=>E(p,'text',{x,y,'text-anchor':'middle',fill:'#f3d9a4',style:`${SERIF};font-weight:600;font-size:${size}px;letter-spacing:${sp}px`},str);
const bez=(a,c,b,u)=>[(1-u)*(1-u)*a[0]+2*(1-u)*u*c[0]+u*u*b[0],(1-u)*(1-u)*a[1]+2*(1-u)*u*c[1]+u*u*b[1]];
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
  const fx=o.build?o.build(d,g):null;
  d.insertAdjacentHTML('beforeend','<i></i><b></b><b></b><b></b><b></b>');
  s.d.insertBefore(d,s.svg);
  s.cards.push({key,at,enter:o.enter,until:o.until,dur:o.dur||.7,zoom:o.zoom==null?.0035:o.zoom,fx:o.fx||fx,el:d});
  return g;
}
/* شاشة صورة: خلفية أشعة + برواز + كيكر + لمعات. الباقي (ختم/لوحة/رسم) كل شاشة بتضيفه بنفسها */
function photoScreen(o){
  const s=shot(o.a,o.b),bg=ADD(s.d,'svg',{class:'layer',viewBox:'0 0 1920 1080'});s.d.insertBefore(bg,s.d.firstChild);
  const rc=o.rays||[960,520];rays(bg,rc[0],rc[1],300,1100,48);
  const g=addCard(s,o.key,o.a+(o.delay||0),{enter:o.enter,until:o.b,box:o.box,cap:o.cap,dur:o.dur,zoom:o.zoom,fx:o.fx,build:o.build});
  if(o.kicker)label(s,o.a+.1,o.kicker,o.kx||960,92,26);
  const gl=glints(s,[[g.l+24,g.t+40,o.a+.9],[g.r-30,g.b-24,o.a+1.7],[g.cx,g.t-8,o.a+2.5]]);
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

/* ═════ 1 · جمهور تورينو + علامة الاستفهام ═════ */
function scCrowd(){
  const {s,g,gl}=photoScreen({a:T.start,b:T.whistle,key:'crowd',enter:'iris',box:{cx:700,cy:520,w:1000,h:620},rays:[1530,520],kicker:'The rival stands',kx:700});
  const q=G(s.svg);pool(q,1530,800,250);medallion(q,1530,520,215);
  const n=text(s,T.qMark,'num','?',1530,505,'font-size:280px');n.pop=true;
  const bs=burst(s.svg,22);
  s.draw=mix(gl,t=>{pop(q,1530,520,T.qMark-.05,t);bs(1530,520,T.qMark,t,270,.9)});
}

/* ═════ 2 · مش بعد الماتش… لأ، بعد ما سجّل ═════ */
function scWhistle(){ const s=shot(T.whistle,T.turin),a=T.whistle;
  rays(s.svg,960,520,280,900,44);
  /* ساعة إيقاف دهب: 90 */
  const cx=520,cy=560,R=225,sw=G(s.svg);pool(sw,cx,cy+R+40,R*.95);
  E(sw,'rect',{x:cx-28,y:cy-R-62,width:56,height:46,rx:10,fill:'url(#goldG)',stroke:'#3b2708','stroke-width':3});
  medallion(sw,cx,cy,R);
  const tk=G(sw);for(let i=0;i<60;i++){const an=i*6-90,r1=R*.7,r2=i%5?R*.76:R*.82,[x1,y1]=polar(r1,an),[x2,y2]=polar(r2,an);
    E(tk,'path',{d:`M${cx+x1} ${cy+y1}L${cx+x2} ${cy+y2}`,stroke:i%5?'#8a6528':'#f3d9a4','stroke-width':i%5?2:5,'stroke-linecap':'round'})}
  gt(sw,cx,cy+R*.34,'90′',104);
  const hand=G(sw);E(hand,'path',{d:`M${cx} ${cy+26}L${cx} ${cy-R*.64}`,stroke:'#f3d9a4','stroke-width':9,'stroke-linecap':'round'});
  E(sw,'circle',{cx,cy,r:15,fill:'url(#goldG)',stroke:'#3b2708','stroke-width':2});
  small(sw,cx,cy+R+132,'FULL TIME',24,8);
  /* شطب أحمر */
  const sl=[line(s.svg,`M${cx-230} ${cy-230}L${cx+230} ${cy+230}`,34,{stroke:'#3d0105'}),line(s.svg,`M${cx-230} ${cy-230}L${cx+230} ${cy+230}`,22,{stroke:'url(#satin)'}),line(s.svg,`M${cx-222} ${cy-238}L${cx+222} ${cy+222}`,4,{stroke:'#ffd9d2'})];
  /* المرمى والكورة */
  const gg=goal(s.svg,1010,300,1750,690),ball=use(s.svg,'ball'),fl=flare(s.svg,60),bs=burst(s.svg,24);
  const gl=glints(s,[[1020,310,T.scored+.5],[1740,310,T.scored+1],[cx+120,cy-170,a+.5]]);
  const net=gg.net;
  s.draw=t=>{gl(t);
    around(hand,cx,cy,1,720*out(a+.1,a+1.0,t));
    sl.forEach((q,i)=>reveal(q,out(T.notAfter,T.notAfter+.45+i*.05,t)));
    sw.style.opacity=1-.62*smooth(T.scored-.1,T.scored+.35,t);
    gg.posts.forEach(q=>reveal(q,out(T.scored+.1,T.scored+.7,t)));reveal(gg.ground,out(T.scored+.1,T.scored+.7,t));
    const p=clamp((t-(T.scored+.75))/.6);
    place(ball,lerp(900,1385,out(0,1,p)),lerp(1090,520,out(0,1,p))-Math.sin(p*Math.PI)*80,lerp(8,4,p),p*540,t>=T.scored+.7?(t<T.scored+1.45?1:0):0);
    const v=t>=T.scored+1.35&&t<T.scored+1.9?1-(t-T.scored-1.35)/.55:0;place(fl,1385,520,.4+(1-v)*1.2,t*200,v);
    bs(1385,520,T.scored+1.35,t,230,.8);
    around(net,1380,500,1+.05*bump(t,T.scored+1.45,.4));net.style.opacity=.3};
}

/* ═════ 3 · تذكرة الماتش: تورينو · 3 أبريل 2018 ═════ */
function scTicket(){ const s=shot(T.turin,T.cross),a=T.turin;
  rays(s.svg,960,540,300,1000,48);pool(s.svg,960,860,760);
  const X=200,Y=270,W=1520,H=520,PX=1390,tk=G(s.svg);
  E(tk,'rect',{x:X+14,y:Y+26,width:W,height:H,rx:30,fill:'#000',opacity:.55});
  E(tk,'rect',{x:X,y:Y,width:W,height:H,rx:30,fill:'url(#goldD)'});
  E(tk,'rect',{x:X+14,y:Y+14,width:W-28,height:H-28,rx:20,fill:'url(#onyx)',stroke:'#3b2708','stroke-width':3});
  E(tk,'rect',{x:X+30,y:Y+30,width:W-60,height:H-60,rx:12,fill:'none',stroke:'#e5b66a','stroke-opacity':.4,'stroke-width':1.5});
  [X,X+W].forEach(x=>{E(tk,'circle',{cx:x,cy:Y+H/2,r:38,fill:'#150d07',stroke:'#3b2708','stroke-width':3})});
  E(tk,'path',{d:`M${PX} ${Y+40}V${Y+H-40}`,stroke:'#e5b66a','stroke-width':3,'stroke-dasharray':'3 14','stroke-linecap':'round'});
  /* الكعب: كورة + باركود */
  const b=use(tk,'ball');b.setAttribute('transform',`translate(${(PX+X+W)/2} ${Y+170}) scale(7)`);
  for(let i=0;i<34;i++){const w=2+((i*7)%5),x=PX+60+i*7.2;E(tk,'rect',{x,y:Y+290,width:w,height:120,fill:'#e5b66a',opacity:.8})}
  const c1=club(s.svg,'juv',430,Y+H/2+20,104),c2=club(s.svg,'rm',1160,Y+H/2+20,104);
  const tx=795;
  label(s,a+.35,'UEFA Champions League · Quarter-final',tx,Y+84,22);
  const t1=text(s,a+.55,'title','TURIN',tx,Y+232,'font-size:140px');t1.pop=true;
  text(s,a+1.15,'kicker','3 APRIL 2018',tx,Y+352,'font-size:44px;letter-spacing:.22em');
  label(s,a+1.4,'First leg',(PX+X+W)/2,Y+H-86,24);
  const gl=glints(s,[[X+40,Y+40,a+.8],[X+W-40,Y+H-40,a+1.4],[tx,Y+14,T.match+.6]]),bs=burst(s.svg,26);
  s.draw=t=>{gl(t);slide(tk,a,t,0,200);tf(tk,`translate(0 ${((1-back(a,a+.55,t))*200).toFixed(1)}) rotate(${((1-out(a,a+.7,t))*-2.5).toFixed(2)} 960 540)`);tk.style.opacity=clamp(out(a,a+.22,t));
    pop(c1,430,Y+H/2+20,T.match,t);pop(c2,1160,Y+H/2+20,T.match+.25,t);bs(795,Y+H/2+20,T.match+.1,t,420,.9)};
}

/* ═════ 4 · عرضية كارفاخال: صورة + ملعب بخطوط الهجمة ═════ */
function scCarvajal(){ const s=shot(T.cross,T.rise),a=T.cross;
  const bg=ADD(s.d,'svg',{class:'layer',viewBox:'0 0 1920 1080'});s.d.insertBefore(bg,s.d.firstChild);rays(bg,1330,520,300,1100,48);
  const g=addCard(s,'carvajal',a,{enter:'rise',until:T.rise,box:{cx:520,cy:540,w:470,h:700},cap:1,dur:.7});
  label(s,a+.1,'The build-up',960,92);
  text(s,a+.6,'kicker','DANI CARVAJAL',520,970,'font-size:26px;letter-spacing:.3em');
  /* نص ملعب: الجون فوق. المتر → بكسل */
  const px=1005,py=270,pw=650,ph=502,X=m=>px+m*pw/68,Y=m=>py+m*ph/52.5,P=G(s.svg);
  pool(P,px+pw/2,py+ph+60,pw*.6);
  E(P,'rect',{x:px-22+10,y:py-22+22,width:pw+44,height:ph+44,rx:22,fill:'#000',opacity:.55});
  E(P,'rect',{x:px-22,y:py-22,width:pw+44,height:ph+44,rx:22,fill:'url(#goldD)'});
  E(P,'rect',{x:px-8,y:py-8,width:pw+16,height:ph+16,rx:12,fill:'#0d2c1b',stroke:'#3b2708','stroke-width':3});
  for(let i=0;i<8;i++)E(P,'rect',{x:px,y:py+i*ph/8,width:pw,height:ph/8+.5,fill:i%2?'#1b5a37':'#164d2e'});
  const L={fill:'none',stroke:'#f4dca0','stroke-width':3,'stroke-linejoin':'round'};
  const dx=Math.sqrt(9.15*9.15-5.5*5.5);
  E(P,'path',Object.assign({d:`M${px} ${py}H${px+pw}V${py+ph}H${px}Z M${X(13.84)} ${py}V${Y(16.5)}H${X(54.16)}V${py} M${X(24.84)} ${py}V${Y(5.5)}H${X(43.16)}V${py} M${X(34-dx)} ${Y(16.5)}A${9.15*pw/68} ${9.15*ph/52.5} 0 0 0 ${X(34+dx)} ${Y(16.5)} M${X(34-9.15)} ${py+ph}A${9.15*pw/68} ${9.15*ph/52.5} 0 0 1 ${X(34+9.15)} ${py+ph}`},L));
  E(P,'circle',{cx:X(34),cy:Y(11),r:5,fill:'#f4dca0'});
  const goalP=G(P);E(goalP,'path',{d:`M${X(30.34)} ${py}V${py-22}H${X(37.66)}V${py}`,fill:'none',stroke:'#6b4512','stroke-width':11,'stroke-linejoin':'round'});E(goalP,'path',{d:`M${X(30.34)} ${py}V${py-22}H${X(37.66)}V${py}`,fill:'none',stroke:'#ffeab4','stroke-width':5,'stroke-linejoin':'round'});
  const A=[1190,725],B=[1340,655],C=[1590,520],R=[1332,378],Cp=[1565,372];
  /* لاعبين: ريال دهب · يوفنتوس فضة */
  const pw_=(x,y,metal,k,lab)=>{const n=G(s.svg);pawn(n,metal,lab);tf(n,`translate(${x} ${y}) scale(${k})`);return n};
  const juv=[[1262,346],[1412,352],[1290,436]].map(([x,y])=>pw_(x,y,'silverD',.5));
  const mates=[pw_(A[0],A[1],'goldD',.52),pw_(B[0],B[1],'goldD',.52),pw_(1232,520,'goldD',.5),pw_(1450,440,'goldD',.5)];
  const car=pw_(C[0],C[1],'goldD',.66,'2'),ron=G(s.svg);const rp=G(ron);pawn(rp,'goldD','7');tf(rp,`translate(${R[0]} ${R[1]}) scale(.7)`);
  const p1=line(s.svg,`M${A[0]} ${A[1]}L${B[0]} ${B[1]}`,6,{'stroke-dasharray':'1'}),p2=line(s.svg,`M${B[0]} ${B[1]}L${C[0]} ${C[1]}`,6),p3=line(s.svg,`M${C[0]} ${C[1]}Q${Cp[0]} ${Cp[1]} ${R[0]} ${R[1]}`,8,{stroke:'#fffbe8'});
  const ball=use(s.svg,'ball'),bs=burst(s.svg,18),gl=glints(s,[[px+10,py+10,a+.6],[px+pw-10,py+ph-10,a+1.3]]);
  const t0=a+.1,t1=a+.55,t2=a+1.0,t3=a+1.1,t4=a+1.85;
  s.draw=t=>{gl(t);slide(P,a,t,0,90);
    [...juv,...mates,car].forEach((n,i)=>{n.style.opacity=out(a+.15+i*.05,a+.55+i*.05,t)});
    reveal(p1,out(t0,t1,t));reveal(p2,out(t1,t2,t));reveal(p3,out(t3,t4,t));
    let x,y,v=1;
    if(t<t1){const u=clamp((t-t0)/(t1-t0));x=lerp(A[0],B[0],u);y=lerp(A[1],B[1],u)}
    else if(t<t2){const u=clamp((t-t1)/(t2-t1));x=lerp(B[0],C[0],u);y=lerp(B[1],C[1],u)}
    else if(t<t3){x=C[0];y=C[1]}
    else{const u=clamp((t-t3)/(t4-t3)),q=bez(C,Cp,R,u);x=q[0];y=q[1]-Math.sin(u*Math.PI)*70}
    place(ball,x,y-12,lerp(2.5,2.9,clamp((t-t3)/(t4-t3))),(t-t0)*400,t>=t0?1:0);
    const j=smooth(t4,t4+.45,t);tf(rp,`translate(${R[0]} ${(R[1]-j*66).toFixed(1)}) scale(.7)`);
    bs(R[0],R[1],t4,t,150,.7)};
}

/* ═════ 5 · المقصية: Hero Shot، تكبير بطيء جدًا بدون تغيير الأبعاد ═════ */
function scKick(){
  const {s,g,gl}=photoScreen({a:T.rise,b:T.net,key:'kick',enter:'split',dur:.95,zoom:.017,box:{cx:960,cy:540,w:1300,h:700},kicker:'The overhead kick'});
  s.draw=gl;
}

/* ═════ 6 · الكورة تدخل الجون: قطع سريع ═════ */
function scNet(){
  const {s,g,gl}=photoScreen({a:T.net,b:T.surprise,key:'net',enter:'whip',dur:.34,zoom:.004,box:{cx:960,cy:520,w:1240,h:640},rays:[960,520],kicker:'Into the net'});
  const bs=burst(s.svg,26);
  s.draw=mix(gl,t=>bs(960,520,T.net+.3,t,420,.8));
}

/* ═════ 7 · المدرجات بتقوم: مفاجأة اللي حصل بعدها ═════ */
function scStands(){ const s=shot(T.surprise,T.ovation),a=T.surprise;
  rays(s.svg,960,430,300,1000,44);
  E(s.svg,'path',{d:'M850 0L1070 0L1560 920L360 920Z',fill:'url(#beam)',opacity:.3});
  pool(s.svg,960,960,820);
  const figs=[];
  for(let r=0;r<5;r++){const sc=.8+r*.13,sp=56+r*11,y=290+r*128;
    for(let c=-16;c<=16;c++){const x=960+c*sp;if(Math.abs(x-960)>850)continue;
      const g=G(s.svg);E(g,'path',{d:'M-15 0L-12-34Q0-43 12-34L15 0Z',fill:'url(#goldD)',stroke:'#2a1a05','stroke-width':1.5});
      E(g,'circle',{cx:0,cy:-50,r:11,fill:'url(#goldD)',stroke:'#2a1a05','stroke-width':1.5});
      const arms=E(g,'path',{d:'M-12-32L-26-70M12-32L26-70',stroke:'#f3d9a4','stroke-width':6,'stroke-linecap':'round',fill:'none'});
      figs.push({g,arms,x,y,sc,w:a+1.75+Math.abs(x-960)/850*1.25+r*.05+((c*7+r*3)%5)*.03});}}
  const first=figs.find(f=>f.x===960&&f.sc>1)||figs[0];
  const hero=figs.filter(f=>f.x===960).pop();
  const ring=E(s.svg,'circle',{cx:960,cy:hero.y-40,r:10,fill:'none',stroke:'#fff0c6','stroke-width':4});
  const gl=glints(s,[[620,200,a+.6],[1300,240,a+1.1],[960,150,a+1.7]]),bs=burst(s.svg,30);
  s.draw=t=>{gl(t);
    figs.forEach(f=>{const early=f===hero?smooth(a+1.15,a+1.5,t):0,p=Math.max(early,smooth(f.w,f.w+.38,t)),y=f.y-p*14;
      tf(f.g,`translate(${f.x} ${y.toFixed(1)}) scale(${(f.sc*(1+.1*p)).toFixed(3)} ${(f.sc*lerp(.68,1,p)).toFixed(3)})`);
      f.g.style.opacity=(lerp(.4,1,p)*out(a+.05,a+.6,t)).toFixed(3);f.arms.style.opacity=p});
    const k=clamp((t-(a+1.2))/1.3);ring.setAttribute('r',(10+k*180).toFixed(1));ring.style.opacity=k>0&&k<1?(1-k)*.8:0;ring.setAttribute('cy',(hero.y-40).toFixed(1));
    bs(960,hero.y-40,a+1.2,t,300,.9)};
}

/* ═════ 8 · جمهور يوفنتوس بيصفق: صورة + موجات تصفيق ═════ */
function scOvation(){
  const {s,g,gl}=photoScreen({a:T.ovation,b:T.moment,key:'ovation',enter:'diag',dur:.85,box:{cx:960,cy:515,w:1300,h:640},kicker:'Juventus Stadium · Turin'});
  const pl=plate(s,960,g.b+120,700,T.ovation+1.0,'STANDING OVATION',56,112);
  const waves=[-1,1].map(d=>Array.from({length:3},()=>E(s.svg,'path',{d:'',fill:'none',stroke:'#e5b66a','stroke-width':5,'stroke-linecap':'round'})));
  s.draw=mix(gl,t=>{slide(pl.g,pl.at,t,0,70);
    waves.forEach((ws,si)=>{const d=si?1:-1,bx=si?g.r+70:g.l-70;ws.forEach((w,i)=>{const k=(t-(T.ovation+1.2))/2.6-i*.3,f=k<0?0:k%1,r=40+f*110;
      w.setAttribute('d',`M${bx+d*r*.2} ${520-r*.9}Q${bx+d*r} 520 ${bx+d*r*.2} ${520+r*.9}`);w.style.opacity=k<0?0:(1-f)*.85;w.setAttribute('stroke-width',(6-f*4).toFixed(1))})})});
}

/* ═════ 9 · مش مجرد هدف: الكورة بتتحوّل لكرة أرضية ═════ */
function scGlobe(){ const s=shot(T.moment,T.world),a=T.moment,cx=960,cy=530,R=255;
  rays(s.svg,cx,cy,260,900,44);pool(s.svg,cx,cy+R+50,R*1.1);
  E(s.svg,'circle',{cx,cy,r:R,fill:'url(#onyx)',opacity:.4});
  const mer=Array.from({length:8},()=>E(s.svg,'ellipse',{cx,cy,rx:R,ry:R,fill:'none',stroke:'#e5b66a','stroke-width':3,pathLength:1,'stroke-dasharray':1}));
  const lat=[-60,-30,0,30,60].map(a_=>{const y=cy+R*Math.sin(a_*Math.PI/180),rx=R*Math.cos(a_*Math.PI/180);return E(s.svg,'ellipse',{cx,cy:y,rx,ry:rx*.2,fill:'none',stroke:'#c8963f','stroke-width':2.5,pathLength:1,'stroke-dasharray':1})});
  const rim=E(s.svg,'circle',{cx,cy,r:R,fill:'none',stroke:'url(#goldD)','stroke-width':10,pathLength:1,'stroke-dasharray':1});
  const ball=use(s.svg,'ball'),orb=[0,1,2].map(i=>({n:use(s.svg,'ball'),i}));
  const gl=glints(s,[[cx-R*.7,cy-R*.6,a+.9],[cx+R*.8,cy+R*.3,a+1.6]]),bs=burst(s.svg,28);
  s.draw=t=>{gl(t);
    const p=out(a+.2,a+1.7,t);rim.setAttribute('stroke-dashoffset',1-p);rim.style.opacity=p>0?1:0;
    mer.forEach((m,i)=>{const w=Math.abs(Math.cos(i/8*Math.PI+t*.9));m.setAttribute('rx',(R*w).toFixed(1));const q=out(a+.35+i*.06,a+1.5+i*.06,t);m.setAttribute('stroke-dashoffset',1-q);m.style.opacity=q>0?1:0});
    lat.forEach((l,i)=>{const q=out(a+.5+i*.1,a+1.5+i*.1,t);l.setAttribute('stroke-dashoffset',1-q);l.style.opacity=q>0?1:0});
    const bp=back(a,a+.55,t);place(ball,cx,cy,clamp(bp,.001,1.2)*lerp(8,5.2,smooth(a+.4,a+1.6,t)),t*60,clamp(bp*2.5));
    orb.forEach(o=>{const w=t*1.5+o.i*2.1,k=clamp((t-a-1.2)/.5);place(o.n,cx+Math.cos(w)*R*1.28,cy+Math.sin(w)*R*.38,2.4,w*80,k)});
    bs(cx,cy,a+1.7,t,330,.9)};
}

/* ═════ 10 · احتفال رونالدو + إكليل غار ونجمة ═════ */
function laurel(p,cx,cy,R,n=12){const g=G(p),L=[];
  [-1,1].forEach(side=>{for(let i=0;i<n;i++){const u=i/(n-1),th=(100+u*140)*Math.PI/180,ang=side<0?th:Math.PI-th,x=cx+R*Math.cos(ang),y=cy+R*Math.sin(ang);
    const deg=ang*180/Math.PI+(side<0?-24:24),e=E(g,'ellipse',{cx:0,cy:0,rx:12,ry:31,fill:'url(#goldD)',stroke:'#3b2708','stroke-width':2});
    L.push({e,x,y,deg,at:u,side})}});
  return L}
function scRespect(){
  const {s,g,gl}=photoScreen({a:T.world,b:T.season,key:'celebration',enter:'swing',dur:.9,box:{cx:620,cy:520,w:900,h:640},rays:[1480,520],kicker:'The whole world watching',kx:620});
  const cx=1480,cy=500,lv=laurel(s.svg,cx,cy,215,12),m=G(s.svg);medallion(m,cx,cy,128);
  const star=E(s.svg,'polygon',{points:Array.from({length:10},(_,i)=>{const r=i%2?32:78,an=-Math.PI/2+i*Math.PI/5;return [cx+Math.cos(an)*r,cy+4+Math.sin(an)*r].map(v=>v.toFixed(1)).join(',')}).join(' '),fill:'url(#goldG)',stroke:'#3b2708','stroke-width':3,'stroke-linejoin':'round'});
  const t1=text(s,T.world+1.4,'title','RESPECT',cx,cy+292,'font-size:76px');t1.pop=true;
  const bs=burst(s.svg,26);
  s.draw=mix(gl,t=>{
    lv.forEach(l=>{const q=back(T.world+.5+l.at*1.1,T.world+1.1+l.at*1.1,t),k=clamp(q,.001,1.1);tf(l.e,`translate(${l.x.toFixed(1)} ${l.y.toFixed(1)}) rotate(${l.deg.toFixed(1)}) scale(${k.toFixed(3)})`);l.e.style.opacity=clamp(q*3)});
    pop(m,cx,cy,T.world+.3,t);const sp=back(T.world+.8,T.world+1.4,t);around(star,cx,cy+4,clamp(sp,.001,1.15),t*20);star.style.opacity=clamp(sp*3);
    bs(cx,cy,T.world+1.0,t,300,.9)});
}

/* ═════ 11 · موسم 2017/18: رف الـ15 كورة ═════ */
function scSeason(){ const s=shot(T.season,T.sixth),a=T.season,cx0=700;
  rays(s.svg,cx0,520,300,1000,44);pool(s.svg,cx0,880,520);
  const rk=G(s.svg);
  const poly=`${cx0},168 ${cx0+352},812 ${cx0-352},812`;
  E(rk,'polygon',{points:poly,fill:'#000',opacity:.5,transform:'translate(12 24)'});
  E(rk,'polygon',{points:poly,fill:'url(#onyx)',stroke:'url(#goldD)','stroke-width':22,'stroke-linejoin':'round'});
  E(rk,'polygon',{points:poly,fill:'none',stroke:'#fffbe8','stroke-width':2,'stroke-linejoin':'round',transform:'translate(-2 -3)',opacity:.5});
  const balls=[];let k=0;
  for(let i=0;i<5;i++)for(let j=0;j<=i;j++){const x=cx0+(j-i/2)*124,y=300+i*106,g=G(s.svg);
    E(g,'circle',{cx:x,cy:y,r:57,fill:'#000',opacity:.35});
    const ghost=E(g,'circle',{cx:x,cy:y,r:52,fill:'none',stroke:'#e5b66a','stroke-width':2,'stroke-dasharray':'6 7',opacity:.5});
    const u=use(g,'ball');u.setAttribute('transform',`translate(${x} ${y}) scale(5.5)`);balls.push({g,u,ghost,x,y,i:k++})}
  label(s,a+.3,'Season',1450,250,28);
  const n=text(s,a+.2,'num','0',1450,480,'font-size:330px');
  const pl=plate(s,1450,760,520,a+.5,'2017/18',66,120);
  const gl=glints(s,[[cx0-260,760,a+.6],[cx0+240,640,a+1.4],[1560,330,T.fifteen+1.2]]),bs=burst(s.svg,30);
  let last=0;
  s.draw=t=>{gl(t);slide(pl.g,pl.at,t,0,80);slide(rk,a,t,0,60);
    const c=Math.min(15,Math.round(15*out(T.fifteen,T.fifteen+1.55,t)));n.d.textContent=c;n.k=1+.1*bump(t,T.fifteen+1.55,.3);
    balls.forEach(b=>{const lit=c>b.i,p=lit?back(0,1,clamp((t-(T.fifteen+b.i*.1))/.35)):0;b.u.style.opacity=lit?1:0;b.ghost.style.opacity=lit?0:.5*out(a+.1,a+.6,t);
      b.g.style.opacity=out(a+.05,a+.5,t);if(lit)b.u.setAttribute('transform',`translate(${b.x} ${b.y}) scale(${(5.5*clamp(p,.2,1.12)).toFixed(3)})`)});
    bs(1450,480,T.fifteen+1.55,t,330,.9)};
}

/* ═════ 12 · هداف البطولة للسنة السادسة: الإنفوجراف ═════ */
function scSixth(){
  let fxs=null;
  const {s,g,gl}=photoScreen({a:T.sixth,b:T.kyiv,key:'stats',enter:'flip',dur:.8,box:{cx:600,cy:540,w:620,h:730},rays:[1450,520],kicker:'Champions League top scorer',kx:960,
    build:(d,g)=>{if(!g.real)return null;
      const dim=document.createElement('div'),hl=document.createElement('div');
      dim.style.cssText=`position:absolute;left:0;top:0;width:${(g.w*.6).toFixed(0)}px;height:100%;background:rgba(8,4,2,.6);opacity:0`;
      hl.style.cssText=`position:absolute;left:${(g.w*.6).toFixed(0)}px;top:${(g.h*.17).toFixed(0)}px;width:${(g.w*.36).toFixed(0)}px;height:${(g.h*.73).toFixed(0)}px;border:3px solid #fff0c6;border-radius:12px;box-shadow:0 0 38px 8px rgba(229,182,106,.65),inset 0 0 30px rgba(229,182,106,.3);opacity:0`;
      d.appendChild(dim);d.appendChild(hl);
      return t=>{const p=smooth(T.sixth+.9,T.sixth+1.5,t);dim.style.opacity=p;hl.style.opacity=p*(.75+.25*Math.sin(t*5))}}});
  const s_=s,cx=1450,m=G(s.svg);pool(m,cx,690,230);medallion(m,cx,380,150);
  const n6=text(s,T.sixth+.4,'num','6',cx,372,'font-size:210px');n6.pop=true;
  const t1=text(s,T.sixth+.8,'title','SIXTH CONSECUTIVE',cx,600,'font-size:54px;letter-spacing:.1em');
  const t2=text(s,T.sixth+1.0,'title','TOP SCORER',cx,672,'font-size:54px;letter-spacing:.1em');
  const yrs=['12/13','13/14','14/15','15/16','16/17','17/18'],pips=yrs.map((y,i)=>{const gp=G(s.svg),X=cx+(i-2.5)*118;
    E(gp,'circle',{cx:X,cy:820,r:40,fill:'#000',opacity:.4,transform:'translate(0 6)'});E(gp,'circle',{cx:X,cy:820,r:40,fill:'url(#goldD)'});E(gp,'circle',{cx:X,cy:820,r:32,fill:'url(#onyx)'});
    const b=use(gp,'ball');b.setAttribute('transform',`translate(${X} 820) scale(2.4)`);small(gp,X,894,y,22,2);return {gp,at:T.sixth+1.2+i*.28,X}});
  const bs=burst(s.svg,26);
  const base=gl;
  s.draw=t=>{base(t);pop(m,cx,380,T.sixth+.25,t);
    pips.forEach((p,i)=>{pop(p.gp,p.X,820,p.at,t);p.gp.style.opacity=clamp(out(p.at,p.at+.3,t))});
    bs(cx,380,T.sixth+.3,t,280,.9)};
}

/* ═════ 13 · نهائي كييف: الكاس والتاريخ ═════ */
function scKyiv(){ const s=shot(T.kyiv,T.score),a=T.kyiv;
  rays(s.svg,960,500,300,1000,48);pool(s.svg,960,830,640);
  label(s,a+.1,'Champions League final',960,92);
  const c=G(s.svg),u=use(c,'cup');u.setAttribute('transform','translate(960 490) scale(5.4)');
  const c1=club(s.svg,'rm',400,520,128),c2=club(s.svg,'liv',1520,520,128);
  const t1=text(s,a+.5,'title','KYIV',960,885,'font-size:120px');t1.pop=true;
  text(s,a+.85,'kicker','26 MAY 2018',960,985,'font-size:34px;letter-spacing:.4em');
  const gl=glints(s,[[860,290,a+.5],[1070,380,a+.9],[960,230,a+1.3]]),bs=burst(s.svg,28);
  s.draw=t=>{gl(t);pop(c,960,490,a+.05,t);slide(c1,a+.45,t,-140,0);slide(c2,a+.6,t,140,0);bs(960,490,a+.1,t,330,.9)};
}

/* ═════ 14 · اللقب الخامس: 3–1 + الصورة ═════ */
function scFifth(){
  const {s,g,gl}=photoScreen({a:T.score,b:T.feb,key:'fifth',enter:'drop',dur:.9,box:{cx:640,cy:530,w:900,h:660},rays:[1480,520],kicker:'Kyiv · 26 May 2018',kx:640});
  const cx=1490,n=text(s,T.score+.3,'num','3–1',cx,400,'font-size:270px');n.pop=true;
  const sl=G(s.svg);E(sl,'rect',{x:cx-230,y:555,width:460,height:3,fill:'url(#goldG)'});
  const pl=plate(s,cx,720,640,T.fifth,'FIFTH UCL TITLE',54,124);
  const five=G(s.svg);medallion(five,cx,880,72);const f5=text(s,T.fifth+.5,'num','5',cx,874,'font-size:88px');f5.pop=true;
  const bs=burst(s.svg,28);
  s.draw=mix(gl,t=>{sl.style.opacity=out(T.score+.5,T.score+.9,t);slide(pl.g,pl.at,t,0,80);pop(five,cx,880,T.fifth+.45,t);bs(cx,400,T.score+.3,t,300,.9);});
}

/* ═════ 15 · فبراير: صفحة النتيجة (تقويم) ═════ */
function scFeb(){ const s=shot(T.feb,T.hundred),a=T.feb,X=960,Y=250,W=780,H=640;
  rays(s.svg,960,540,300,1000,48);pool(s.svg,960,950,640);
  const c=G(s.svg);
  E(c,'rect',{x:X-W/2+14,y:Y+26,width:W,height:H,rx:26,fill:'#000',opacity:.55});
  E(c,'rect',{x:X-W/2,y:Y,width:W,height:H,rx:26,fill:'url(#goldD)'});
  E(c,'rect',{x:X-W/2+14,y:Y+14,width:W-28,height:H-28,rx:16,fill:'url(#onyx)',stroke:'#3b2708','stroke-width':3});
  E(c,'rect',{x:X-W/2+14,y:Y+14,width:W-28,height:128,rx:16,fill:'url(#satin)',stroke:'#3d0105','stroke-width':2});
  [-1,1].forEach(d=>E(c,'rect',{x:X+d*250-16,y:Y-34,width:32,height:76,rx:14,fill:'url(#silverG)',stroke:'#2f333a','stroke-width':3}));
  E(c,'text',{x:X,y:Y+96,'text-anchor':'middle',fill:'#fff3dc',stroke:'#3d0105','stroke-width':3,'paint-order':'stroke',style:`${SERIF};font-weight:700;font-size:78px;letter-spacing:12px`},'FEBRUARY');
  ['S','M','T','W','T','F','S'].forEach((d,i)=>small(c,X-W/2+80+i*103.3,Y+190,d,24,2));
  const cells=[];
  for(let d=1;d<=28;d++){const idx=d+3,col=idx%7,row=Math.floor(idx/7),x=X-W/2+80+col*103.3,y=Y+262+row*68;
    const e=E(c,'text',{x,y,'text-anchor':'middle',fill:'#f1ebe0',style:`${NUM};font-weight:600;font-size:40px`},String(d));
    if(d===14)cells.push({x,y,e});}
  const hx=cells[0].x,hy=cells[0].y-14;
  const ring=E(s.svg,'circle',{cx:hx,cy:hy,r:52,fill:'none',stroke:'url(#goldG)','stroke-width':8,pathLength:1,'stroke-dasharray':1});
  const bb=use(s.svg,'ball');
  label(s,a+.5,'2018',960,Y+H+84,34);
  const gl=glints(s,[[X-W/2+10,Y+10,a+.5],[X+W/2-10,Y+H-10,a+1.1],[hx,hy,a+1.6]]),bs=burst(s.svg,22);
  s.draw=t=>{gl(t);
    const p=back(a,a+.6,t);tf(c,`translate(${X} ${Y}) rotate(${((1-clamp(p))*-5).toFixed(2)}) scale(${(clamp(p,.001,1.05)).toFixed(3)}) translate(${-X} ${-Y})`);c.style.opacity=clamp(p*2.5);
    const q=out(a+1.15,a+1.8,t);ring.setAttribute('stroke-dashoffset',1-q);ring.style.opacity=q>0?1:0;
    place(bb,hx+60,hy-70,3.2*back(a+1.7,a+2.0,t),0,smooth(a+1.7,a+1.9,t));bs(hx,hy,a+1.7,t,180,.7)};
}

/* ═════ 16 · الـ100 هدف: الصورة + عدّاد ═════ */
function scHundred(){
  const {s,g,gl}=photoScreen({a:T.hundred,b:T.tunnel,key:'hundred',enter:'bars',dur:.8,box:{cx:660,cy:520,w:1100,h:640},rays:[1560,480],kicker:'Champions League goals',kx:660});
  const cx=1560,m=G(s.svg);pool(m,cx,700,240);medallion(m,cx,440,205);
  const n=text(s,T.hundred+.2,'num','0',cx,430,'font-size:190px');n.pop=false;
  const pl=plate(s,cx,790,600,T.hundred+.5,'REAL MADRID ONLY',42,112);
  const bs=burst(s.svg,34);
  s.draw=mix(gl,t=>{pop(m,cx,440,T.hundred,t);slide(pl.g,pl.at,t,0,80);
    const c=Math.round(100*out(T.hundred+.25,T.hundred+1.5,t));n.d.textContent=c;n.k=1+.12*bump(t,T.hundred+1.5,.3);bs(cx,440,T.hundred+1.5,t,330,.9)});
}

/* ═════ 17 · نفق كييف: لقطة هادئة ═════ */
function scTunnel(){
  const {s,g,gl}=photoScreen({a:T.tunnel,b:T.five,key:'tunnel',enter:'dissolve',dur:1.3,zoom:.006,box:{cx:960,cy:520,w:1240,h:660},kicker:'Kyiv · 2018'});
  s.draw=gl;
}

/* ═════ 18 · خمس كاسات على سلّم الإنجازات ═════ */
function scFive(){ const s=shot(T.five,T.expected),a=T.five;
  rays(s.svg,960,520,320,1000,48);pool(s.svg,960,900,880);
  const yrs=['2008','2014','2016','2017','2018'],cups=yrs.map((y,i)=>{
    const x=960+(i-2)*280,top=770-i*42,g=G(s.svg);pool(g,x,top+12,150);
    E(g,'rect',{x:x-130+10,y:top+22,width:260,height:900-top,rx:6,fill:'#000',opacity:.5});
    E(g,'rect',{x:x-130,y:top,width:260,height:900-top,rx:6,fill:'url(#onyx)',stroke:'#3b2708','stroke-width':3});
    E(g,'rect',{x:x-138,y:top-14,width:276,height:20,rx:6,fill:'url(#goldG)'});
    gt(g,x,top+88,y,58);
    const u=use(g,'cup');u.setAttribute('transform',`translate(${x} ${top-118}) scale(2.6)`);
    return {g,x,top,at:a+.1+i*.22}});
  const gl=glints(s,[[960-280*2,420,a+.9],[960+280,470,a+1.3],[1520,330,a+1.8]]),bs=burst(s.svg,30);
  s.draw=t=>{gl(t);cups.forEach((c,i)=>{pop(c.g,c.x,c.top+40,c.at,t);});
    bs(1520,560,a+1.1,t,300,.9);
    /* لمعة بتعدّي على الكاسات وقت "أرقام قياسية" */
    cups.forEach((c,i)=>{const k=bump(t,a+2.4+i*.16,.28);c.g.style.filter=k>0?`brightness(${1+.6*k})`:''})};
}

/* ═════ 19 · كييف: التحية الأخيرة (الإضاءة بتنزل) ═════ */
function scFarewell(){
  let veil=null;
  const {s,g,gl}=photoScreen({a:T.expected,b:T.leaves,key:'farewell',enter:'drop',dur:.001,zoom:.0026,box:{cx:960,cy:540,w:1300,h:700},kicker:'Kyiv · 26 May 2018',
    build:(d,g)=>{return t=>{const k=1-.5*smooth(T.expected+.8,T.decision+1.2,t);d.style.filter=`brightness(${k.toFixed(3)})`}}});
  /* الدخول هنا: ضوء بيطلع بالتدريج مش سقوط */
  s.cards[0].enter='dissolve';s.cards[0].dur=1.2;
  veil=document.createElement('div');veil.className='veil';s.d.insertBefore(veil,s.svg);
  const chev=[0,1,2].map(i=>E(s.svg,'path',{d:'M0-36L30 0L0 36',fill:'none',stroke:'#e5b66a','stroke-width':10,'stroke-linecap':'round','stroke-linejoin':'round'}));
  s.draw=mix(gl,t=>{veil.style.opacity=(.58*smooth(T.expected+.8,T.decision+1.4,t)).toFixed(3);
    chev.forEach((c,i)=>{const k=clamp((t-T.decision)/.4),w=.25+.75*Math.max(0,Math.sin((t-T.decision)*5-i*1.0));tf(c,`translate(${1706+i*46} 540)`);c.style.opacity=(k*w).toFixed(3)})});
}

/* ═════ 20 · الوداع: شعار ريال مدريد بيبعد ═════ */
function scLeaves(){ const s=shot(T.leaves,T.nine),a=T.leaves;
  rays(s.svg,960,520,300,1000,44);pool(s.svg,960,860,620);
  const ring=E(s.svg,'circle',{cx:1400,cy:520,r:190,fill:'none',stroke:'#e5b66a','stroke-width':4,'stroke-dasharray':'14 12',opacity:0}),halo=E(s.svg,'circle',{cx:1400,cy:520,r:260,fill:'url(#flare)',opacity:0});
  const ar=line(s.svg,'M760 520H1130',6),ah=line(s.svg,'M1090 478L1136 520L1090 562',6);
  const cr=club(s.svg,'rm',960,520,225);
  const gl=glints(s,[[860,340,a+.4],[1060,420,a+.9]]);
  s.draw=t=>{gl(t);
    const mv=smooth(a+.9,a+1.7,t),x=lerp(960,500,mv),k=lerp(1,.72,mv);
    tf(cr,`translate(${(x-960).toFixed(1)} 0) translate(960 520) scale(${k.toFixed(3)}) translate(-960 -520)`);cr.style.opacity=out(a,a+.4,t)*(1-.4*mv);
    cr.style.filter=`grayscale(${(.75*mv).toFixed(2)})`;
    const p=out(a+1.3,a+2.0,t);reveal(ar,p);reveal(ah,out(a+1.8,a+2.1,t));
    ring.style.opacity=smooth(a+1.1,a+1.6,t);halo.style.opacity=.6*bump(t,a+2.3,.5)};
}

/* ═════ 21 · يوفنتوس: صفحة جديدة (9 سنين → JULY 2018) ═════ */
function scJuve(){
  const {s,g,gl}=photoScreen({a:T.nine,b:T.end+1.4,key:'juve',enter:'pop',dur:.65,zoom:.004,box:{cx:640,cy:540,w:720,h:720},rays:[1420,520],kicker:'Turin',kx:640});
  const cx=1420,m=seal(s,cx,430,175,T.nine+.15,'0','YEARS',160);
  text(s,T.chapter+.3,'kicker','JULY 2018',cx,205,'font-size:36px;letter-spacing:.42em');
  const pl=plate(s,cx,790,660,T.chapter,'A NEW CHAPTER',54,120),bs=burst(s.svg,34);
  s.draw=mix(gl,t=>{pop(m.g,cx,430,m.at,t);slide(pl.g,pl.at,t,0,80);
    const c=Math.round(9*out(T.nine+.2,T.nine+1.4,t));m.n.d.textContent=c;m.n.k=1+.14*bump(t,T.nine+1.4,.3);bs(cx,430,T.nine+1.4,t,340,.9)});
}

const SCREENS=[scCrowd,scWhistle,scTicket,scCarvajal,scKick,scNet,scStands,scOvation,scGlobe,scRespect,scSeason,scSixth,scKyiv,scFifth,scFeb,scHundred,scTunnel,scFive,scFarewell,scLeaves,scJuve];

/* ───────── دخول الصور: كل صورة بحركة مختلفة (p من 0 لـ 1) ───────── */
const ENTER={
  wipeL:p=>({clip:p<.999?`inset(-60px ${(1-p)*100}% -90px -60px)`:'none',tr:`translateX(${((1-p)*-90).toFixed(1)}px)`}),
  iris:p=>({clip:p<.999?`circle(${(p*78).toFixed(1)}% at 50% 50%)`:'none',tr:`scale(${lerp(1.14,1,p).toFixed(4)})`}),
  drop:p=>{const q=back(0,1,p);return {clip:'none',tr:`translateY(${((1-q)*-760).toFixed(1)}px) rotate(${((1-q)*-9).toFixed(2)}deg)`}},
  rise:p=>({clip:p<.999?`inset(${((1-p)*100).toFixed(1)}% -60px -90px -60px)`:'none',tr:`translateY(${((1-p)*170).toFixed(1)}px) scale(${lerp(.94,1,p).toFixed(4)})`}),
  flip:p=>({clip:'none',tr:`perspective(1900px) rotateY(${((1-p)*-84).toFixed(2)}deg) translateX(${((1-p)*-120).toFixed(1)}px)`}),
  diag:p=>{const x=lerp(-40,150,p);return {clip:p<.999?`polygon(-100px -100px,${x}% -100px,${x-34}% 120%,-100px 120%)`:'none',tr:`translateX(${((1-p)*-50).toFixed(1)}px)`}},
  blinds:p=>({clip:'none',mask:p<.999?`repeating-linear-gradient(90deg,#000 0,#000 ${(p*70).toFixed(1)}px,transparent ${(p*70).toFixed(1)}px,transparent 70px)`:'none',tr:`scale(${lerp(1.06,1,p).toFixed(4)})`}),
  /* جديد في مشهد 7 */
  split:p=>({clip:p<.999?`inset(-60px ${((1-p)*50).toFixed(1)}% -90px ${((1-p)*50).toFixed(1)}%)`:'none',tr:`scale(${lerp(1.07,1,p).toFixed(4)})`}),
  whip:p=>({clip:'none',tr:`translateX(${((1-p)*1500).toFixed(1)}px) skewX(${((1-p)*-9).toFixed(2)}deg)`}),
  swing:p=>({clip:'none',tr:`translateX(${((1-p)*-520).toFixed(1)}px) rotate(${((1-p)*-8).toFixed(2)}deg)`}),
  bars:p=>({clip:'none',mask:p<.999?`repeating-linear-gradient(180deg,#000 0,#000 ${(p*64).toFixed(1)}px,transparent ${(p*64).toFixed(1)}px,transparent 64px)`:'none',tr:`scale(${lerp(1.05,1,p).toFixed(4)})`}),
  dissolve:p=>({clip:'none',tr:`scale(${lerp(1.16,1,p).toFixed(4)})`}),
  pop:p=>{const q=back(0,1,p);return {clip:'none',tr:`scale(${clamp(lerp(.55,1,q),.3,1.08).toFixed(4)}) rotate(${((1-q)*-5).toFixed(2)}deg)`}}
};

/* غبار دافي */
const dust=$('dust').getContext('2d');
const motes=Array.from({length:130},(_,i)=>{const r=k=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};return{x:r(1)*1920,y:r(2)*1080,r:1+r(3)*r(3)*6,v:8+r(4)*26,f:r(5)*6.28}});
function drawDust(t){dust.clearRect(0,0,1920,1080);motes.forEach(m=>{const y=((m.y-m.v*t)%1100+1100)%1100,x=m.x+Math.sin(t*.4+m.f)*30;dust.fillStyle=`rgba(255,214,150,${(.12+.2*(.5+.5*Math.sin(t*1.3+m.f))).toFixed(3)})`;dust.beginPath();dust.arc(x,y,m.r,0,6.29);dust.fill()})}

/* وميض خفيف على اللحظات الكبيرة + ضوء بيعدّي على الشاشة */
const FLASH=[T.scored+1.4,T.kick,T.net+.3,T.surprise+1.2,T.fifteen+1.55,T.kyiv+.1,T.hundred+1.5,T.nine+1.4];
const SWEEPS=[T.rise,T.world,T.nine];
function render(t){
  let credit='';
  shots.forEach((s,i)=>{
    const o=(s.a?smooth(s.a-.02,s.a+.16,t):1)*(1-smooth(s.b-.16,s.b-.02,t));
    s.d.style.visibility=o>0?'visible':'hidden';s.d.style.opacity=o;if(!o)return;
    const dir=i%2?1:-1,inP=s.a?out(s.a,s.a+.4,t):1,outP=smooth(s.b-.2,s.b,t);
    s.d.style.transform=`translateX(${(dir*((1-inP)*110-outP*110)).toFixed(1)}px) scale(${(1+clamp(t-s.a,0,9)*.003-outP*.025).toFixed(4)})`;
    s.cards.forEach(c=>{const p=out(c.at,c.at+c.dur,t),gone=c.until?smooth(c.until-.2,c.until,t):0,e=ENTER[c.enter](p),z=1+clamp(t-c.at,0,12)*c.zoom;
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
    if(s.draw)s.draw(t);
  });
  $('credit').textContent=credit?'Photo: '+credit:'';
  let fl=0;FLASH.forEach(at=>{const a=t-at;if(a>=0&&a<.45)fl=Math.max(fl,.18*(1-a/.45))});$('flash').style.opacity=fl;
  let sw=0,sp=0;SWEEPS.forEach(at=>{const p=smooth(at-.35,at+.35,t);if(p>0&&p<1){sw=1;sp=p}});
  $('sweep').style.opacity=sw;$('sweep').style.left=lerp(-420,1920,sp)+'px';
  drawDust(t);
}

/* بناء كل الشاشات (بيتعاد لو صورة وصلت متأخر) */
function build(){$('world').innerHTML='';shots.length=0;SCREENS.forEach(f=>f())}

/* ───────── التشغيل (ملف الصوت هو الساعة، ومفيش أي صوت تاني) ───────── */
let playing=false,starting=false,mute=false,raf=0,startTimer=null,endTimer=null,remoteAudio=false,ready=false;
const REMOTE_AUDIO='https://raw.githubusercontent.com/MahmouddAbdallah/scenes/main/cr7_champions_league/full_scenes/scene07/scene07.wav';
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
voice.addEventListener('ended',()=>{playing=false;starting=false;cancelAnimationFrame(raf);render(T.end);endTimer=setTimeout(()=>{if(window.parent!==window)window.parent.postMessage({type:'CR7_SCENE_ENDED',scene:'07'},'*')},1050)});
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
voice.src='scene07.wav';voice.load();
