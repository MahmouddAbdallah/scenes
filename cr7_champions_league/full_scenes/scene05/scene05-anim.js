/* SCENE 05 — لشبونة… الديسيما | 2013–14 · الصوت (scene05.wav) هو الساعة الرئيسية */
'use strict';
/* بدايات الجمل متقاسة من وقفات scene05.wav (75.16 ث) */
const T={start:0,attack:2.91,season:5.43,history:7.87,record:13.40,matches:15.60,unbroken:17.13,schalke:21.95,schalke2:24.70,only:28.03,bayern1:31.09,bayern2:33.25,lisbon:35.46,final:39.41,behind:41.31,ramos:43.70,bale:46.20,baleCelebrate:47.18,marcelo:48.20,penalty:50.83,fulltime:52.87,tenth:54.84,decima:56.76,career:58.59,dream:62.85,question:67.11,again:70.96,milano:72.38,end:75.16};

/* ───── الدخول والحركة المشتركة ───── */
const pop=(n,x,y,at,t,k=1,r=0)=>{const p=back(at,at+.5,t);around(n,x,y,clamp(p,.001,1.2)*k,r);n.style.opacity=clamp(p*2.5)};
const slide=(n,at,t,dx,dy=0)=>{const p=back(at,at+.55,t);tf(n,`translate(${((1-p)*dx).toFixed(1)} ${((1-p)*dy).toFixed(1)})`);n.style.opacity=clamp(out(at,at+.22,t))};
const label=(s,at,txt,x,y,size=30)=>text(s,at,'kicker',txt,x,y,`font-size:${size}px;letter-spacing:.34em`);
const bump=(t,at,d=.3)=>Math.max(0,1-Math.abs(t-at)/d);

/* ───── الصور: الملف المحلي في ../assets/photos/ الأول، وبعدين المصدر الأصلي ───── */
const AH='https://english.ahram.org.eg/Media/News/',GU='https://i.guim.co.uk/img/static/sys-images/Guardian/Pix/pictures/',GQ='?crop=none&dpr=1&s=none&width=375';
const RT='https://img.rtve.es/i/?crop=yes&',RT2='https://img2.rtve.es/i/?crop=yes&';
const P=(file,tag,credit,...urls)=>({tag,credit,srcs:['../assets/photos/'+file,...urls]});
const PHOTOS={
  schalkeAction:P('schalke-first-leg-ronaldo.jpg','GELSENKIRCHEN · 26 FEBRUARY 2014','Reuters · via Ahram Online',AH+'2014/2/27/2014-635290989746742070-674.jpg'),
  schalkeCelebrate:P('schalke-second-leg-celebration.jpg','RONALDO & BALE · BERNABÉU','AP · via Ahram Online',AH+'2014/3/19/2014-635308279399421415-942.jpg'),
  recordGoal:P('schalke-second-leg-action.jpg','2013 / 14 · THE RECORD SEASON','AP · via Ahram Online',AH+'2014/3/19/2014-635308282024265165-426.jpg'),
  schalkeFirst:P('schalke-first-leg-goal.jpg','FIRST LEG · 26 FEBRUARY 2014','Reuters · via Ahram Online',AH+'2014/2/27/2014-635290989744867238-486.jpg'),
  schalkeSecond:P('schalke-second-leg-team-celebration.jpg','SECOND LEG · 18 MARCH 2014','AP · via Ahram Online',AH+'2014/3/19/2014-635308279401296415-129.jpg'),
  bayernNoGoal:P('bayern-first-leg.jpg','MADRID · 23 APRIL 2014','Reuters · via Ahram Online',AH+'2014/4/24/2014-635339447813003583-300.jpg'),
  stadium:P('lisbon-stadium.jpg','ESTÁDIO DA LUZ · 24 MAY 2014','Biser Todorov · CC BY-SA 4.0 · Wikimedia Commons','https://upload.wikimedia.org/wikipedia/commons/6/6b/Final_Champions_League_2014_Lesboa.jpg'),
  godin:P('final-godin-36.jpg','36’ · DIEGO GODÍN','Reuters / Sergio Perez · via RTVE',RT+'i=1400965052270.JPG&w=800',GU+'2014/5/24/1400959803490/Atletico-Madrids-Godin-ju-015.jpg'+GQ),
  ramos:P('final-ramos-93.jpg','90+3’ · SERGIO RAMOS','EFE / Lavandeira Jr. · via RTVE',RT+'i=1400965053613.jpg&w=800',GU+'2014/5/24/1400964158293/Real-Madrids-Ramos-shoots-023.jpg'+GQ),
  baleGoal:P('final-bale-110.jpg','110’ · GARETH BALE','Reuters / Paul Hanna · via RTVE',RT+'h=800&i=1400966615848.JPG',GU+'2014/5/24/1400966201419/Real-Madrids-Bale-027.jpg'+GQ),
  baleCelebrate:P('final-bale-celebrate.jpg','GARETH BALE · 2–1','Reuters / Kai Pfaffenbach · via RTVE',RT+'i=1400966614896.JPG&w=800',GU+'2014/5/24/1400966716799/Real-Madrids-Bale-028.jpg'+GQ),
  marcelo:P('final-marcelo-118.jpg','118’ · MARCELO','AFP / Miguel Riopa · via RTVE',RT2+'i=1400966735216.jpg&w=800',GU+'2014/5/24/1400966937227/Real-Madrid-v-Atletico-de-030.jpg'+GQ),
  penalty:P('final-ronaldo-penalty.jpg','120’ · THE PENALTY','Reuters / Michael Dalder · via RTVE',RT2+'i=1400967038452.JPG&w=800',GU+'2014/5/24/1400966934753/Real-Madrid-v-Atletico-de-029.jpg'+GQ),
  ronaldoCelebrate:P('final-ronaldo-celebration.jpg','CRISTIANO RONALDO · 4–1','AFP / Franck Fife · via RTVE',RT2+'i=1400967037949.jpg&w=800'),
  trophyLift:P('la-decima-casillas-cup.jpg','IKER CASILLAS · LA DÉCIMA','Reuters / Michael Dalder · via RTVE',RT+'i=1400968241800.JPG&w=800','https://upload.wikimedia.org/wikipedia/commons/a/a8/Final_Champions_League_2014_Real_Madrid_-_Atl%C3%A9tico_de_Madrid_%2814081181609%29.jpg'),
  trophyTeam:P('la-decima-team-celebration.jpg','CHAMPIONS OF EUROPE · 2014','AFP / Francisco Leong · via RTVE',RT+'i=1400968238238.jpg&w=800',AH+'2014/5/25/2014-635366053963053750-305.jpg'),
  trophyClose:P('la-decima-cup-close.jpg','LISBON · THE TENTH','Reuters / Michael Dalder · via RTVE',RT+'i=1400968241800.JPG&w=800',AH+'2014/5/25/2014-635366055818835000-883.jpg')
};
function loadPhoto(key){const p=PHOTOS[key];return new Promise(res=>{let i=0,done=false,timer;const img=new Image();img.referrerPolicy='no-referrer';
  const next=()=>{clearTimeout(timer);if(done)return;if(i>=p.srcs.length){done=true;res();return}img.src=p.srcs[i++];timer=setTimeout(next,6000)};
  img.onload=()=>{clearTimeout(timer);done=true;p.img=img;res()};img.onerror=next;next()})}
let ready=false;

const PB={cx:500,cy:515,w:760,h:690};   /* صورة على الشمال */


/* ═════ 1 · ده كان هجوم ═════ */
{ const s=shot(0,T.season);s.z0=0;
  kicker(s,.15,'Not just a season');
  rays(s.svg,960,520,300,900,44);pool(s.svg,960,880,780);
  const net=G(s.svg),g=goal(net,500,230,1420,830);
  const tg=[[590,330],[1320,350],[640,740],[1290,730],[960,300],[780,560],[1150,540]];
  const balls=tg.map(([x,y],i)=>({x,y,at:.9+i*.22+(i>2?T.attack-1.6:0),from:[[90,1000],[1830,1000],[960,1180]][i%3],b:use(s.svg,'ball'),fl:flare(s.svg,60),bs:burst(s.svg,12)}));
  const w=text(s,T.attack,'title','THE ATTACK',960,540,'font-size:118px');w.pop=true;
  const gl=glints(s,[[500,230,.8],[1420,230,1.6],[1180,500,T.attack+.7]]);
  s.draw=t=>{gl(t);g.posts.forEach(q=>reveal(q,out(0,.7,t)));reveal(g.ground,out(0,.7,t));g.net.style.opacity=.3;
    let last=-9;balls.forEach(q=>{const p=clamp((t-(q.at-.38))/.38),d=t>=q.at;if(d)last=Math.max(last,q.at);
      const fall=d?clamp((t-q.at)/.55):0;
      place(q.b,lerp(q.from[0],q.x,p),lerp(q.from[1],q.y,p)-Math.sin(p*Math.PI)*120+fall*fall*(790-q.y),lerp(8,3.4,p),p*900+fall*180,t>=q.at-.38?1:0);
      const v=d&&t<q.at+.4?1-(t-q.at)/.4:0;place(q.fl,q.x,q.y,.4+(1-v)*1.1,t*200,v);q.bs(q.x,q.y,q.at,t,190,.7)});
    shake(net,t,last,9)};
}

/* ═════ 2 · موسم 2013/14 ═════ */
{ const s=shot(T.season,T.history);const a=T.season;
  photo(s,'schalkeAction',a,PB,1);
  kicker(s,a+.1,'The season');
  rays(s.svg,RX,440,200,520,32);pool(s.svg,RX,800,380);
  const d=drum(s.svg,RX,440,520,270,220);
  flag(s,'pt',RX-95,680,190,a+.5,1.6);
  const gl=glints(s,[[RX-270,300,a+.6],[RX+270,570,a+1.1]]);
  s.draw=t=>{gl(t);d(out(a+.2,a+1.2,t),v=>String(2013+v));};
}

/* ═════ 3 · بيكتب اسمه في التاريخ ═════ */
{ const s=shot(T.history,T.record);const a=T.history;
  photo(s,'schalkeCelebrate',a,PB,-1);
  kicker(s,a+.1,'Written into history');
  rays(s.svg,RX,500,260,600,36);pool(s.svg,RX,930,420);
  const pl=G(s.svg);slab(pl,RX-390,230,780,610,46);
  const seven=E(pl,'text',{x:RX,y:560,'text-anchor':'middle',fill:'url(#goldG)',style:`${NUM};font-weight:700;font-size:340px`},'7');
  const cid='eng',c=ADD(pl,'clipPath',{id:cid}),cr=E(c,'rect',{x:RX-360,y:590,width:0,height:200});
  const nm=G(pl,{'clip-path':`url(#${cid})`});
  [['CRISTIANO',670],['RONALDO',755]].forEach(([n,y])=>E(nm,'text',{x:RX,y,'text-anchor':'middle',fill:'url(#goldG)',style:`${SERIF};font-weight:700;font-size:86px;letter-spacing:12px`},n));
  const pen=flare(s.svg,40);
  const gl=glints(s,[[RX-370,250,a+1.4],[RX+360,820,a+2.8],[RX+90,320,a+3.6]]);
  s.draw=t=>{gl(t);slide(pl,a+.1,t,0,200);pop(seven,RX,450,a+.7,t);
    const k=smooth(a+1.5,a+3.4,t);cr.setAttribute('width',720*k);place(pen,RX-360+720*k,705+Math.sin(t*17)*45,.55,t*120,k>0&&k<1?1:0)};
}

/* ═════ 4 · 17 هدف في 11 ماتش ═════ */
{ const s=shot(T.record,T.unbroken);const a=T.record;
  kicker(s,a+.05,'Champions League goals · 2013 / 14');
  const r=rays(s.svg,960,455,250,720,40);pool(s.svg,960,760,420);
  const m=medallion(s.svg,960,455,230);
  const n=text(s,a+.05,'num','0',960,445,'font-size:290px');
  const balls=Array.from({length:17},()=>use(s.svg,'ball'));
  const row=Array.from({length:11},(_,i)=>{const g=G(s.svg),x=210+i*150,u=use(g,'pitch');u.setAttribute('transform',`translate(${x} 880) scale(5.7)`);return {g,x,at:T.matches-.5+i*.09}});
  label(s,T.matches+.2,'11 Matches',960,975,34);
  const bs=burst(s.svg,34),gl=glints(s,[[790,300,a+1],[1140,590,a+1.8]]);
  s.draw=t=>{gl(t);around(r,960,455,1,t*8);pop(m,960,455,a,t);
    const c=Math.round(17*clamp((t-a-.15)/1.45));n.d.textContent=c;n.k=1+.2*bump(t,a+1.6);
    balls.forEach((b,i)=>{const ang=-Math.PI/2+i*Math.PI*2/17+(t-a)*.2,R=295*back(a+.15+i*.085,a+.55+i*.085,t);
      place(b,960+Math.cos(ang)*R,455+Math.sin(ang)*R,3,t*80+i*40,i<c?1:0)});
    row.forEach(q=>pop(q.g,q.x,880,q.at,t));bs(960,455,a+1.6,t,560,1)};
}

/* ═════ 5 · رقم قياسي لسه ما حدش كسره ═════ */
{ const s=shot(T.unbroken,T.schalke);const a=T.unbroken;
  photo(s,'recordGoal',a,PB,1);
  kicker(s,a+.1,'A record still standing');
  rays(s.svg,RX,470,220,560,36);pool(s.svg,RX,930,380);
  const pl=G(s.svg);plinth(pl,RX,760,360);
  const med=G(s.svg);medallion(med,RX,500,200);
  E(med,'text',{x:RX,y:575,'text-anchor':'middle',fill:'url(#goldG)',style:`${NUM};font-weight:700;font-size:220px`},'17');
  const dm=G(s.svg);dome(dm,RX,750,540,560);
  const lock=G(s.svg);E(lock,'path',{d:`M${RX-34} 778v-30a34 34 0 0 1 68 0v30`,fill:'none',stroke:'url(#silverD)','stroke-width':16});
  E(lock,'rect',{x:RX-58,y:768,width:116,height:92,rx:18,fill:'url(#goldD)',stroke:'#3b2708','stroke-width':3});E(lock,'circle',{cx:RX,cy:806,r:12,fill:'#1a1006'});E(lock,'rect',{x:RX-5,y:810,width:10,height:28,rx:4,fill:'#1a1006'});
  label(s,a+2,'Unbroken',RX,965,40);
  const bs=burst(s.svg,26),gl=glints(s,[[RX-180,320,a+.9],[RX+220,520,a+2.2],[RX+40,210,a+3]]);
  s.draw=t=>{gl(t);pop(med,RX,500,a+.2,t);slide(pl,a,t,0,240);slide(dm,a+.9,t,0,-760);shake(pl,t,a+1.45,9);pop(lock,RX,815,a+1.75,t);bs(RX,750,a+1.45,t,420,1)};
}

/* ═════ 6 + 7 · شالكه: ذهاب وإياب ═════ */
function legShot(a,b,o){
  const s=shot(a,b);
  photo(s,o.photo,a,PB,o.dir);
  kicker(s,a+.05,o.kicker);
  rays(s.svg,RX,400,260,640,32);
  const n=o.goals.length,card=matchCard(s,{cx:RX,y:o.y,home:o.home,away:o.away,at:a+.05,rowH:o.rowH,
    goals:o.goals.map((g,i)=>[a+.55+i*o.step,g[0],g[1],g[2]])});
  const gl=glints(s,[[RX-420,o.y+20,a+.6],[RX+420,o.y+300,a+1.4]]);
  s.draw=t=>{gl(t);card(t)};
  return s;
}
legShot(T.schalke,T.schalke2,{photo:'schalkeFirst',dir:-1,kicker:'Round of 16 · First leg',home:'sch',away:'rm',y:150,rowH:70,step:.2,
  goals:[['13’','BENZEMA',1],['21’','BALE',1],['52’','RONALDO',1],['57’','BENZEMA',1],['69’','BALE',1],['89’','RONALDO',1],['90+1’','HUNTELAAR',0]]});
legShot(T.schalke2,T.only,{photo:'schalkeSecond',dir:1,kicker:'Round of 16 · Second leg',home:'rm',away:'sch',y:220,rowH:88,step:.38,
  goals:[['21’','RONALDO',0],['31’','HOOGLAND',1],['74’','RONALDO',0],['75’','MORATA',0]]});

/* ═════ 8 · ماتش واحد بس من غير هدف ═════ */
{ const s=shot(T.only,T.bayern1);const a=T.only;
  kicker(s,a+.05,'Eleven matches · only one without a goal');
  const al=E(s.svg,'rect',{width:1920,height:1080,fill:'url(#alarm)'});
  const data=[[3,'GALATASARAY'],[2,'COPENHAGEN'],[2,'JUVENTUS'],[1,'JUVENTUS'],[1,'COPENHAGEN'],[2,'SCHALKE'],[2,'SCHALKE'],[1,'DORTMUND'],[0,'BAYERN'],[2,'BAYERN'],[1,'ATLÉTICO']];
  const coins=data.map(([v,name],i)=>{const top=i<6,x=top?260+i*280:400+(i-6)*280,y=top?370:700,g=G(s.svg);
    medallion(g,x,y,112,v?'goldD':'silverD');
    E(g,'text',{x,y:y+38,'text-anchor':'middle',fill:v?'url(#goldG)':'#ff8f84',style:`${NUM};font-weight:700;font-size:116px`},String(v));
    E(g,'text',{x,y:y+168,'text-anchor':'middle',fill:v?'#b9ab92':'#ff8f84',style:`${SERIF};font-weight:600;font-size:25px;letter-spacing:4px`},name);
    return {g,x,y,v,at:a+.15+i*.08}});
  const miss=coins[8],ring=E(s.svg,'circle',{cx:miss.x,cy:miss.y,r:140,fill:'none',stroke:'#e0463c','stroke-width':9,pathLength:1,'stroke-dasharray':1});
  const hit=a+1.65,bs=burst(s.svg,24,'#ff9a8c');
  s.draw=t=>{al.style.opacity=.3*smooth(hit,hit+.3,t);
    coins.forEach(c=>{pop(c.g,c.x,c.y,c.at,t,c===miss?1+.12*smooth(hit,hit+.25,t):1);if(c!==miss)c.g.style.opacity=(+c.g.style.opacity)*(1-.35*smooth(hit,hit+.4,t))});
    reveal(ring,out(hit,hit+.5,t));bs(miss.x,miss.y,hit,t,300,.8);shake(s.svg,t,hit,10)};
}

/* ═════ 9 + 10 · قدام بايرن: ذهاب نصف النهائي، وبعدين الإياب ═════ */
legShot(T.bayern1,T.bayern2,{photo:'bayernNoGoal',dir:-1,kicker:'Semi-final · First leg',home:'rm',away:'bay',y:290,rowH:100,step:.4,goals:[['19’','BENZEMA',0]]});
{ const s=shot(T.bayern2,T.lisbon);const a=T.bayern2;
  kicker(s,a+.05,'Semi-final · Second leg · Munich');
  rays(s.svg,960,380,300,900,40);pool(s.svg,960,990,620);
  const card=matchCard(s,{cx:960,y:175,w:1000,home:'bay',away:'rm',at:a,rowH:100,goals:[[a+.3,'16’','RAMOS',1],[a+.5,'20’','RAMOS',1],[a+.75,'34’','RONALDO',1],[a+1,'90’','RONALDO',1]]});
  flag(s,'de',140,330,190,a+.2,2);flag(s,'es',1600,330,190,a+.3,2);
  s.draw=t=>card(t);
}

/* ═════ 11 · لشبونة ═════ */
{ const s=shot(T.lisbon,T.final);const a=T.lisbon;
  photo(s,'stadium',a,{cx:960,cy:500,w:1340,h:660},1);
  kicker(s,a+.1,'The final');
  const t1=text(s,a+1.3,'title','LISBON',960,965,'font-size:130px');t1.pop=true;
  flag(s,'pt',75,330,140,a+.5,2.6);flag(s,'pt',1700,330,140,a+.65,2.6);
  const gl=glints(s,[[700,920,a+1.8],[1220,940,a+2.4]]);
  s.draw=t=>gl(t);
}

/* شعارين وعدّاد نتيجة النهائي (يمين الشاشة) */
function board(s,at,y,score,prev,change){
  const g=G(s.svg);slab(g,RX-420,y,840,310);
  club(g,'rm',RX-285,y+135,92);club(g,'atm',RX+285,y+135,92);
  const d=[drum(g,RX-82,y+135,112,166,138),drum(g,RX+82,y+135,112,166,138)];
  E(g,'rect',{x:RX-12,y:y+131,width:24,height:9,rx:4,fill:'url(#goldG)'});
  ['REAL MADRID','ATLÉTICO'].forEach((n,i)=>E(g,'text',{x:RX+(i?285:-285),y:y+272,'text-anchor':'middle',fill:'#f3d9a4',style:`${SERIF};font-weight:600;font-size:27px;letter-spacing:3px`},n));
  return t=>{slide(g,at,t,0,-140);const p=out(change,change+.45,t);d.forEach((f,i)=>f(lerp(prev[i],score[i],p)))};
}

/* ═════ 12 · أتلتيكو متقدم ═════ */
{ const s=shot(T.final,T.behind);const a=T.final;
  photo(s,'godin',a,PB,1);
  kicker(s,a+.05,'Real Madrid vs Atlético');
  const b=board(s,a,160,[0,1],[0,0],a+.75);
  const m=text(s,a+.8,'num','36’',RX,660,'font-size:190px');m.pop=true;
  text(s,a+1,'name','DIEGO GODÍN',RX,820);
  const bs=burst(s.svg,22,'#ffb3a0');
  s.draw=t=>{b(t);bs(RX+82,295,a+.9,t,260,.8);shake(s.svg,t,a+.8,9)};
}

/* ═════ 13 · الوقت بيجري ═════ */
{ const s=shot(T.behind,T.ramos);const a=T.behind;
  kicker(s,a+.05,'One goal behind');
  const al=E(s.svg,'rect',{width:1920,height:1080,fill:'url(#alarm)'});
  const w=G(s.svg);E(w,'rect',{x:925,y:140,width:70,height:70,rx:14,fill:'url(#goldD)',stroke:'#3b2708','stroke-width':3});
  medallion(w,960,540,340);
  for(let i=0;i<60;i++){const q=i*Math.PI/30,r1=i%5?258:244;E(w,'path',{d:`M${960+Math.sin(q)*r1} ${540-Math.cos(q)*r1}L${960+Math.sin(q)*272} ${540-Math.cos(q)*272}`,stroke:'url(#goldG)','stroke-width':i%5?3:7})}
  const arc=E(w,'circle',{cx:960,cy:540,r:312,fill:'none',stroke:'#e0463c','stroke-width':14,pathLength:1,'stroke-dasharray':1,transform:'rotate(-90 960 540)'});
  const hand=E(w,'path',{d:'M955 570L960 300L965 570Z',fill:'url(#silverD)',stroke:'#2a1a05'});E(w,'circle',{cx:960,cy:540,r:16,fill:'url(#goldD)'});
  const n=text(s,a+.1,'num','80’',960,660,'font-size:150px');
  s.draw=t=>{const k=clamp((t-a-.1)/2),min=Math.round(lerp(80,93,k));pop(w,960,540,a,t);
    n.d.textContent=min>90?'90+'+(min-90)+'’':min+'’';n.k=1+.08*Math.pow(Math.max(0,Math.sin(t*9)),4);
    reveal(arc,k);tf(hand,`rotate(${(k*720).toFixed(1)} 960 540)`);al.style.opacity=.55*k*(.6+.4*Math.pow(Math.max(0,Math.sin(t*7)),2))};
}

/* ═════ أهداف العودة ═════ */
function finalGoal(a,b,o){
  const s=shot(a,b);
  o.photos.forEach(([key,at,from])=>photo(s,key,at,PB,from));
  kicker(s,a+.05,o.kicker);
  rays(s.svg,RX,660,200,520,32);
  const bd=board(s,a,150,o.score,o.prev,a+.35);
  const m=text(s,a+.3,'num',o.min,RX,625,'font-size:200px');m.pop=true;
  text(s,a+.45,'name',o.name,RX,775);
  const g=goal(s.svg,RX-230,830,RX+230,1000);const ball=use(s.svg,'ball'),fl=flare(s.svg,80);
  const bs=burst(s.svg,36),cf=confetti(s.svg,32,a+.35,['#fff0c6','#e5b66a','#ffffff']);
  s.draw=t=>{bd(t);g.posts.forEach(q=>reveal(q,out(a,a+.25,t)));g.net.style.opacity=.35;
    const p=clamp((t-a-.02)/.38);place(ball,lerp(RX-420,RX+110,p),lerp(1010,885,p)-Math.sin(p*Math.PI)*90,lerp(6,3,p),p*800,1);
    const e=t-a-.4,v=e>0&&e<.45?1-e/.45:0;place(fl,RX+110,885,.5+(1-v),e*160,v);bs(RX,625,a+.35,t,430,.9);cf(t);shake(s.svg,t,a+.4,11)};
}
finalGoal(T.ramos,T.bale,{photos:[['ramos',T.ramos,-1]],kicker:'Stoppage time',prev:[0,1],score:[1,1],min:'90+3’',name:'SERGIO RAMOS'});
{ /* بيل: لقطة الهدف وبعدين الاحتفال في نفس الشاشة */
  finalGoal(T.bale,T.marcelo,{photos:[['baleGoal',T.bale,1],['baleCelebrate',T.baleCelebrate,-1]],kicker:'Extra time',prev:[1,1],score:[2,1],min:'110’',name:'GARETH BALE'});
  shots[shots.length-1].cards[0].until=T.baleCelebrate+.2;
}
finalGoal(T.marcelo,T.penalty,{photos:[['marcelo',T.marcelo,1]],kicker:'Extra time',prev:[2,1],score:[3,1],min:'118’',name:'MARCELO'});

/* ═════ ركلة رونالدو ═════ */
{ const s=shot(T.penalty,T.fulltime);const a=T.penalty,hit=a+.95;
  photo(s,'penalty',a,PB,1);
  kicker(s,a+.05,'Penalty · 120’');
  const bd=board(s,a,150,[4,1],[3,1],hit);
  const g=goal(s.svg,RX-370,565,RX+370,885);
  E(s.svg,'ellipse',{cx:RX,cy:975,rx:34,ry:9,fill:'#f4dca0'});
  const ball=use(s.svg,'ball'),fl=flare(s.svg,90),bs=burst(s.svg,30);
  text(s,hit+.15,'name','CRISTIANO RONALDO',RX,508,'font-size:38px');
  s.draw=t=>{bd(t);g.posts.forEach(q=>reveal(q,out(a,a+.3,t)));reveal(g.ground,out(a,a+.3,t));g.net.style.opacity=.35;
    const p=clamp((t-(hit-.4))/.4),f=clamp((t-hit)/.5);
    place(ball,lerp(RX,RX+270,p),lerp(950,620,p)+f*f*200,lerp(5.5,3.2,p),p*900+f*100,smooth(a,a+.2,t));
    const e=t-hit,v=e>0&&e<.5?1-e/.5:0;place(fl,RX+270,620,.5+(1-v)*1.3,e*150,v);bs(RX+270,620,hit,t,320,.9);shake(s.svg,t,hit,13);
    tf(g.net,t>hit&&t<hit+.4?`translate(${(Math.sin(e*45)*9*(1-e/.4)).toFixed(1)} 0)`:'')};
}

/* ═════ كارت النهائي كامل: 4–1 ═════ */
legShot(T.fulltime,T.tenth,{photo:'ronaldoCelebrate',dir:-1,kicker:'After extra time · 24 May 2014',home:'rm',away:'atm',y:180,rowH:84,step:.14,
  goals:[['36’','GODÍN',1],['90+3’','RAMOS',0],['110’','BALE',0],['118’','MARCELO',0],['120’','RONALDO',0]]});

/* ═════ اللقب العاشر ═════ */
{ const s=shot(T.tenth,T.decima);const a=T.tenth;
  kicker(s,a+.05,'Real Madrid · European champions');
  rays(s.svg,960,520,280,900,44);pool(s.svg,960,950,700);
  const cups=Array.from({length:10},(_,i)=>{const x=300+(i%5)*330,y=i<5?340:690,g=G(s.svg);
    E(g,'ellipse',{cx:x,cy:y+128,rx:105,ry:20,fill:'url(#goldD)',stroke:'#3b2708','stroke-width':2});
    const u=use(g,'cup');u.setAttribute('transform',`translate(${x} ${y}) scale(2.6)`);
    E(g,'text',{x,y:y+195,'text-anchor':'middle',fill:'url(#goldG)',style:`${NUM};font-weight:700;font-size:44px`},String(i+1));
    return {g,x,y,at:a+.05+i*.1}});
  const bs=burst(s.svg,34),gl=glints(s,[[1620,620,a+1.2],[300,260,a+.5],[960,300,a+.8]]);
  s.draw=t=>{gl(t);cups.forEach((c,i)=>pop(c.g,c.x,c.y,c.at,t,i===9?1+.18*smooth(c.at+.3,c.at+.6,t):1));bs(1620,690,a+1.1,t,320,.8)};
}
{ const s=shot(T.decima,T.career);const a=T.decima;
  photo(s,'trophyLift',a,{cx:960,cy:470,w:1200,h:640},1);
  kicker(s,a+.05,'The tenth');
  const w=text(s,a+.05,'title','LA DÉCIMA',960,945,'font-size:160px');w.pop=true;
  const cf=confetti(s.svg,90,a,['#fff0c6','#e5b66a','#ffffff','#c8923f']),gl=glints(s,[[620,900,a+.5],[1300,980,a+1]]);
  s.draw=t=>{gl(t);cf(t)};
}

/* ═════ 67 هدف ═════ */
{ const s=shot(T.career,T.dream);const a=T.career;
  photo(s,'trophyTeam',a,PB,1);
  kicker(s,a+.1,'Champions League career goals · May 2014');
  const r=rays(s.svg,RX,420,220,560,36);const m=medallion(s.svg,RX,420,230);
  const n=text(s,a+.1,'num','50',RX,410,'font-size:280px');
  const bar=G(s.svg),x0=RX-390,W=780,split=W*50/67;
  E(bar,'rect',{x:x0-10,y:735,width:W+20,height:86,rx:43,fill:'url(#goldD)'});E(bar,'rect',{x:x0,y:745,width:W,height:66,rx:33,fill:'#120b05'});
  E(bar,'rect',{x:x0+4,y:749,width:split-6,height:58,rx:29,fill:'url(#silverD)'});
  const add=E(bar,'rect',{x:x0+split+2,y:749,width:0,height:58,rx:24,fill:'url(#goldG)'});
  E(bar,'text',{x:x0+split/2,y:792,'text-anchor':'middle',fill:'#1d1f24',style:`${NUM};font-weight:700;font-size:44px`},'50');
  const plus=E(bar,'text',{x:x0+split+(W-split)/2,y:792,'text-anchor':'middle',fill:'#241503',style:`${NUM};font-weight:700;font-size:44px`},'+17');
  label(s,a+.7,'Before this season',x0+split/2,870,22);label(s,a+1.6,'2013/14',x0+split+(W-split)/2,870,22);
  const bs=burst(s.svg,36),gl=glints(s,[[RX-170,260,a+1.2],[RX+180,590,a+2]]);
  s.draw=t=>{gl(t);around(r,RX,420,1,t*8);pop(m,RX,420,a,t);slide(bar,a+.35,t,0,120);
    const k=smooth(a+1.1,a+2.5,t);n.d.textContent=Math.round(50+17*k);n.k=1+.18*bump(t,a+2.5);add.setAttribute('width',Math.max(0,(W-split-6)*k));plus.style.opacity=smooth(.5,.9,k);bs(RX,420,a+2.5,t,480,1)};
}

/* ═════ حلم 12 سنة ═════ */
{ const s=shot(T.dream,T.question);const a=T.dream;
  photo(s,'trophyClose',a,PB,-1);
  kicker(s,a+.1,'The wait is over');
  rays(s.svg,RX,430,220,560,36);pool(s.svg,RX,900,380);
  const d=drum(s.svg,RX,420,520,270,220);
  label(s,a+.4,'Ninth title',RX-190,630,24);label(s,a+2.2,'Tenth title',RX+190,630,24);
  const n=text(s,a+.3,'num','0',RX,775,'font-size:170px');
  label(s,a+.6,'Years of waiting',RX,915,30);
  const bs=burst(s.svg,30),gl=glints(s,[[RX-270,290,a+1],[RX+270,550,a+2.6]]);
  s.draw=t=>{gl(t);const k=smooth(a+.5,a+2.4,t);d(12*k,v=>String(2002+v));n.d.textContent=Math.round(12*k);n.k=1+.2*bump(t,a+2.4);bs(RX,420,a+2.4,t,420,1)};
}

/* ═════ هل يقدر يكررها؟ ═════ */
{ const s=shot(T.question,T.again);const a=T.question;
  photo(s,'trophyLift',a,PB,1);
  kicker(s,a+.1,'After all this');
  const r=rays(s.svg,RX,500,260,640,40);pool(s.svg,RX,930,380);
  const pl=G(s.svg);plinth(pl,RX,780,340);
  const cg=G(s.svg),cup=use(cg,'cup');
  const q=text(s,a+1.2,'num','?',RX,200,'font-size:260px');q.pop=true;
  const gl=glints(s,[[RX+90,420,a+.8],[RX-60,640,a+2]]);
  s.draw=t=>{gl(t);around(r,RX,500,1,t*6);place(cup,RX,545+Math.sin(t*2)*8,5.2);pop(cg,RX,545,a+.2,t);slide(pl,a,t,0,220);q.k=1+.07*Math.sin((t-a)*5)};
}
{ const s=shot(T.again,T.end+9);const a=T.again;
  kicker(s,a+.1,'Can he do it again?');
  const r=rays(s.svg,960,500,300,950,44);pool(s.svg,960,830,560);
  const d=drum(s.svg,960,500,760,380,280);
  const m=text(s,T.milano,'title','MILANO',960,880,'font-size:150px');m.pop=true;
  const bs=burst(s.svg,40),gl=glints(s,[[570,300,a+.6],[1350,700,T.milano+.3],[1340,300,T.milano+.9]]);
  s.draw=t=>{gl(t);around(r,960,500,1,t*10);d(2*smooth(T.milano-.5,T.milano+.45,t),v=>String(2014+v));bs(960,500,T.milano+.45,t,620,1.1)};
}

/* ───── الصور بنسبة أبعادها الأصلية، من غير قص أو مط ───── */
function buildPhotos(){
  shots.forEach(s=>s.cards.forEach(c=>{
    if(c.el){c.el.remove();c.el=null}
    const p=PHOTOS[c.key],nw=p.img?p.img.naturalWidth:4,nh=p.img?p.img.naturalHeight:3;
    const k=p.img?Math.min(c.box.w/nw,c.box.h/nh,2.2):Math.min(c.box.w/nw,c.box.h/nh),w=Math.round(nw*k),h=Math.round(nh*k);
    const d=document.createElement('div');d.className='card'+(p.img?'':' empty');d.style.cssText=`width:${w}px;height:${h}px;left:${c.box.cx-w/2}px;top:${c.box.cy-h/2}px`;
    if(p.img){const im=p.img.cloneNode();im.referrerPolicy='no-referrer';d.appendChild(im)}else d.textContent='PHOTO UNAVAILABLE';
    d.insertAdjacentHTML('beforeend','<i></i><b></b><b></b><b></b><b></b>');
    const tag=document.createElement('span');tag.textContent=p.tag;d.appendChild(tag);
    s.d.insertBefore(d,s.svg);c.el=d}));
}

/* غبار دافي */
const dust=$('dust').getContext('2d');
const motes=Array.from({length:130},(_,i)=>{const r=k=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};return{x:r(1)*1920,y:r(2)*1080,r:1+r(3)*r(3)*6,v:8+r(4)*26,f:r(5)*6.28}});
function drawDust(t){dust.clearRect(0,0,1920,1080);motes.forEach(m=>{const y=((m.y-m.v*t)%1100+1100)%1100,x=m.x+Math.sin(t*.4+m.f)*30;dust.fillStyle=`rgba(255,214,150,${(.12+.2*(.5+.5*Math.sin(t*1.3+m.f))).toFixed(3)})`;dust.beginPath();dust.arc(x,y,m.r,0,6.29);dust.fill()})}

const FLASH=[T.attack,T.record+1.6,T.ramos+.4,T.bale+.4,T.marcelo+.4,T.penalty+.95,T.decima,T.milano+.45];
function render(t){
  let credit='';
  shots.forEach((s,i)=>{
    const o=(s.a?smooth(s.a-.02,s.a+.16,t):1)*(1-smooth(s.b-.16,s.b-.02,t));
    s.d.style.visibility=o>0?'visible':'hidden';s.d.style.opacity=o;if(!o)return;
    const dir=i%2?1:-1,inP=s.a?out(s.a,s.a+.4,t):1,outP=smooth(s.b-.2,s.b,t);
    s.d.style.transform=`translateX(${(dir*((1-inP)*110-outP*110)).toFixed(1)}px) scale(${(1+clamp(t-s.a,0,9)*.003-outP*.025).toFixed(4)})`;
    s.cards.forEach(c=>{if(!c.el)return;const p=out(c.at,c.at+.6,t),gone=c.until?smooth(c.until-.2,c.until,t):0;
      c.el.style.opacity=clamp(p*2)*(1-gone);
      c.el.style.clipPath=p<.999?(c.from>0?`inset(-60px ${(1-p)*100}% -90px -60px)`:`inset(-60px -60px -90px ${(1-p)*100}%)`):'none';
      c.el.style.setProperty('--sheen',(-60+smooth(c.at+.6,c.at+2,t)*200)+'%');
      c.el.style.transform=`translateX(${((1-p)*-90*c.from).toFixed(1)}px)`;
      if(t>=c.at&&!gone)credit=PHOTOS[c.key].credit});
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
  {const p=smooth(T.lisbon-.35,T.lisbon+.35,t);$('sweep').style.opacity=p>0&&p<1?1:0;$('sweep').style.left=lerp(-420,1920,p)+'px'}
  drawDust(t);
}
const USED=[...new Set(shots.flatMap(s=>s.cards.map(c=>c.key)))];

/* ───────── التشغيل (ملف الصوت هو الساعة) ───────── */
let AC=null,playing=false,starting=false,mute=false,raf=0,lastT=0,startTimer=null,endTimer=null,remoteAudio=false;
const REMOTE_AUDIO='https://raw.githubusercontent.com/MahmouddAbdallah/scenes/main/cr7_champions_league/full_scenes/scene05/scene05.wav';
/* مؤثرات الصوت: نفس اللي كانت في النسخة السابقة بتوقيتاتها */
function graph(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C()}return AC}
function playHit(kind='goal'){if(mute)return;try{if(!graph())return;if(AC.state==='suspended')AC.resume();const now=AC.currentTime;const o=AC.createOscillator(),g=AC.createGain();o.type=kind==='title'?'triangle':'sine';o.frequency.setValueAtTime(kind==='title'?660:kind==='record'?110:74,now);o.frequency.exponentialRampToValueAtTime(kind==='title'?990:kind==='record'?55:32,now+.32);g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(kind==='title'?.11:.12,now+.025);g.gain.exponentialRampToValueAtTime(.0001,now+.36);o.connect(g).connect(AC.destination);o.start(now);o.stop(now+.4)}catch(e){}}
const HITS=[13.40,21.95,24.95,35.46,39.41,43.70,46.20,47.18,48.20,50.55,52.72,54.84,58.59];
function loop(){if(!playing)return;const t=voice.currentTime;render(t);HITS.forEach((h,i)=>{if(lastT<h&&t>=h&&t-h<.45)playHit(i===HITS.length-1?'title':i===0?'record':'goal')});lastT=t;if(!voice.paused&&!voice.ended)raf=requestAnimationFrame(loop)}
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
voice.addEventListener('ended',()=>{playing=false;starting=false;cancelAnimationFrame(raf);render(T.end);endTimer=setTimeout(()=>{if(window.parent!==window)window.parent.postMessage({type:'CR7_SCENE_ENDED',scene:'05'},'*')},1050)});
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
const countText=()=>{const n=USED.filter(k=>PHOTOS[k].img).length;return n===USED.length?'كل الصور جاهزة':`اتحمّل ${n} من ${USED.length} صورة — راجع الإنترنت أو شغّل download_scene05_photos.py`};
/* زرار البداية ما يتعلقش على صورة بطيئة */
function photosIn(){buildPhotos();render(playing?voice.currentTime:0);$('status').textContent=countText()}
Promise.race([whenLoaded,new Promise(r=>setTimeout(r,12000))]).then(()=>{ready=true;photosIn();schedule()});
whenLoaded.then(photosIn);
document.fonts&&document.fonts.ready.then(()=>render(playing?voice.currentTime:0));
voice.src='scene05.wav';voice.load();
