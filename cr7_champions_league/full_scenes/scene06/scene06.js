'use strict';
const $=id=>document.getElementById(id),voice=$('voice'),stage=$('stage');
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ease=(a,d,t)=>1-Math.pow(1-clamp((t-a)/d),3);
const back=(a,d,t)=>{const x=clamp((t-a)/d)-1;return 1+2.7*x*x*x+1.7*x*x};
const all=s=>[...document.querySelectorAll(s)];

/* التوقيتات (بالثواني) متاخدة من سكتات scene06.wav — لو لقطة سبقت أو اتأخرت عدّل رقمها هنا */
const T={q:0,cities:1.4,derby:4.44,again:9.6,pens:13.14,chance:17.49,kick:20.92,title:23.2,more:26.35,
 cardiff:28.64,juve:32.9,goals:34.75,two:36.9,three:40.72,cups:46.57,but:50.53,crowd:53.71,turin:56.89,end:60.31};

/* ---------- الحركات العامة ---------- */
function put(el,at,t,dx=0,dy=40,d=.55){const p=ease(at,d,t);el.style.opacity=p;el.style.transform=`translate(${dx*(1-p)}px,${dy*(1-p)}px)`}
function pop(el,at,t){el.style.opacity=clamp((t-at)/.2);el.style.transform=`scale(${t<at?.4:.4+.6*back(at,.55,t)})`}
function win(id,a,b,t){const el=$(id),o=ease(a,.35,t)*(1-ease(b-.25,.25,t));el.style.opacity=b>=T.end?ease(a,.35,t):o;el.style.transform=`scale(${1+.035*clamp((t-a)/(b-a))})`}
const rows=(id,times,t)=>all('#'+id+' .row').forEach((r,i)=>put(r,times[i],t,60,0,.4));

/* ---------- شبكة المرمى والكاسات ---------- */
(()=>{let d='';for(let x=250;x<=910;x+=33)d+=`<path d="M${x} 240V560"/>`;for(let y=240;y<=560;y+=32)d+=`<path d="M250 ${y}H910"/>`;$('net').innerHTML=d})();
const cup='<svg viewBox="0 0 120 170" width="190" height="270"><path d="M30 12H90L84 64Q81 94 60 101Q39 94 36 64Z M54 100H66L70 132H50Z M38 132H82V148H38Z M30 150H90V164H30Z" fill="#e6bd79"/><path d="M31 20H10Q8 60 41 69M89 20H110Q112 60 79 69" fill="none" stroke="#e6bd79" stroke-width="8"/></svg>';
$('cups').innerHTML=[2008,2014,2016,2017].map((y,i)=>`<div class="abs c" style="left:${75+i*265}px;top:230px;text-align:center">${cup}<div class="micro">${y}</div></div>`).join('');

/* ---------- ركلات الترجيح (5-3): بتتعرض بالترتيب لحد ركلة رونالدو ---------- */
const KICKS=[['r',13.5,'لوكاس فاسكيز',1],['a',14.3,'جريزمان',1],['r',15.1,'مارسيلو',1],['a',15.9,'جابي',1],['r',16.6,'بيل',1],['a',17.6,'ساؤول',1],['r',18.4,'راموس',1],['a',19.3,'خوانفران — في القائم',0],['r',T.kick+.55,'رونالدو… الحسم',1]];

/* ---------- الصور (القائمة في photos.js): أول مصدر يفتح هو اللي بيتعرض ---------- */
function load(sources,done,i=0){if(i>=sources.length)return;const img=new Image();img.onload=()=>done(img);img.onerror=()=>load(sources,done,i+1);img.src=sources[i]}
function frame(cls,parent,item){const el=document.createElement('div');el.className=cls;$(parent).appendChild(el);item.el=el}
BACKDROPS.forEach(b=>load(b.src,img=>{frame('back','backs',b);b.el.appendChild(img);b.el.insertAdjacentHTML('beforeend',`<span class="tag">${b.tag}</span>`);render(voice.currentTime)}));
CARDS.forEach(c=>load([local(c.name),`assets/photos/${c.name}.jpeg`,`assets/photos/${c.name}.png`,`assets/photos/${c.name}.webp`],img=>{frame('card','cards',c);c.el.innerHTML=`<div class="blur"></div><figure><span class="tag">${c.tag}</span></figure>`;c.el.firstChild.style.backgroundImage=`url("${img.src}")`;c.el.querySelector('figure').prepend(img);render(voice.currentTime)}));
function photos(t){
 BACKDROPS.forEach(({el,at:[a,b]})=>{if(!el)return;el.style.opacity=ease(a,.6,t)*(b>=T.end?1:1-ease(b-.4,.4,t));el.firstChild.style.transform=`scale(${1.04+.1*clamp((t-a)/10)})`});
 CARDS.forEach(({el,at:[a,b]})=>{if(!el)return;el.style.opacity=ease(a,.25,t)*(b>=T.end?1:1-ease(b-.25,.25,t));const p=back(a,.6,t);el.querySelector('figure').style.transform=t<a?'none':`translateY(${(1-p)*90}px) scale(${.9+.1*p+.04*clamp((t-a)/4)})`})}

/* ---------- أعلام بتتموّج ---------- */
const FLAGS={it:[['#008c45',1],['#f4f5f0',1],['#cd212a',1]],es:'es'};
function flags(t){all('canvas.flag').forEach(c=>{const g=c.getContext('2d');g.clearRect(0,0,96,66);for(let x=0;x<90;x++){const y=5+Math.sin(x*.09-t*6)*4*(x/90);if(c.dataset.f==='it'){g.fillStyle=FLAGS.it[Math.floor(x/30)][0];g.fillRect(x+3,y,1.6,52)}else{g.fillStyle='#aa151b';g.fillRect(x+3,y,1.6,52);g.fillStyle='#f1bf00';g.fillRect(x+3,y+13,1.6,26)}}})}

/* ---------- خلفية: غبار دهبي وكونفيتي ---------- */
const fx=$('fx').getContext('2d');
function particles(t){fx.clearRect(0,0,1920,1080);for(let i=0;i<90;i++){const x=(i*211+Math.sin(t*.5+i)*30)%1920,y=1080-((i*97+t*(12+i%7*5))%1080);fx.fillStyle=`rgba(247,223,169,${.08+(i%5)*.04})`;fx.beginPath();fx.arc(x,y,1+i%3,0,7);fx.fill()}}
function confetti(t){[[T.kick+.55,T.more],[T.two+.4,T.cups]].forEach(([a,b])=>{if(t<a||t>b)return;for(let i=0;i<150;i++){const d=t-a,x=(i*137.5)%1920+Math.sin(d*3+i)*35,y=-40-(i%30)*22+d*(190+i%9*30);fx.save();fx.translate(x,y);fx.rotate(d*4+i);fx.fillStyle=['#f7dfa9','#ffffff','#e6bd79','#6d7fd1'][i%4];fx.fillRect(-6,-3,12,6);fx.restore()}})}

/* ---------- الجمهور: كارديف أولاً وبعدين بيتحوّل لتورينو من اليمين للشمال ---------- */
const cc=$('crowd').getContext('2d');
function crowd(t){cc.clearRect(0,0,1160,850);const wipe=ease(T.turin-.4,2.2,t),edge=1200-1260*wipe;
 for(let row=0;row<9;row++)for(let i=0;i<27;i++){const x=i*45+(row%2)*22,s=.7+row*.065,turin=x>edge;
  const stand=turin?ease(T.turin+.2+row*.12+(i%5)*.09,.6,t):1,jump=turin?0:Math.abs(Math.sin(t*5+i*1.7+row))*14;
  const y=390+row*58-stand*24+24-jump;
  cc.fillStyle=turin?(i%2?'#e9e9e9':'#8d9097'):((i+row)%3?'#f4efe6':'#e6bd79');
  cc.beginPath();cc.arc(x,y-30*s,11*s,0,7);cc.fill();cc.fillRect(x-14*s,y-17*s,28*s,40*s);
  cc.strokeStyle=cc.fillStyle;cc.lineWidth=6*s;cc.lineCap='round';cc.beginPath();
  if(turin){const gap=2+Math.abs(Math.sin(t*11+i+row*2))*13;if(stand>.5){cc.moveTo(x-14*s,y-8*s);cc.lineTo(x-gap*s,y-52*s);cc.moveTo(x+14*s,y-8*s);cc.lineTo(x+gap*s,y-52*s)}}
  else{cc.moveTo(x-13*s,y-10*s);cc.lineTo(x-24*s,y-48*s);cc.moveTo(x+13*s,y-10*s);cc.lineTo(x+24*s,y-48*s)}
  cc.stroke()}
 if(wipe>0&&wipe<1){cc.fillStyle='rgba(247,223,169,.85)';cc.fillRect(edge,0,5,850)}}

/* ---------- الرسم الرئيسي: كل حاجة من وقت الصوت ---------- */
function render(t){
 particles(t);confetti(t);flags(t);
 [['sQ',0,T.derby],['sDerby',T.derby,T.pens],['sPen',T.pens,T.title+1.2],['s11',T.title+1.2,T.cardiff],['sCar',T.cardiff,T.goals],['sGoals',T.goals,T.three],['sThree',T.three,T.cups],['sCups',T.cups,T.crowd],['sCrowd',T.crowd,T.end]].forEach(([id,a,b])=>win(id,a,b,t));
 [['pIntro',0,T.derby],['pMilan',T.derby,T.pens],['pShoot',T.pens,T.title],['pTitle',T.title,T.cardiff],['pCardiff',T.cardiff,T.three],['pThree',T.three,T.cups],['pCups',T.cups,T.turin],['pNext',T.turin,T.end]].forEach(([id,a,b])=>{$(id).style.opacity=ease(a,.35,t)*(b>=T.end?1:1-ease(b-.25,.25,t))});

 pop($('qEn'),.05,t);put($('cMi'),T.cities+.5,t,-120,0);put($('cCa'),T.cities+1.2,t,120,0);rows('pIntro',[.3,.7,2,2.7],t);
 put($('dL'),T.derby+.4,t,-300,0);put($('dR'),T.derby+1,t,300,0);pop($('vs'),T.derby+1.6,t);put($('again'),T.again,t);pop($('years'),T.again+1.4,t);rows('pMilan',[6,7,8.2,11],t);

 /* ركلة الحسم: رونالدو من ضهره، توتر، تسديد */
 const shoot=T.kick+.1,p=ease(shoot,.45,t),run=ease(T.kick-.9,1,t);
 $('pball').setAttribute('transform',`translate(${580+245*p} ${700-405*p}) scale(${1-.38*p}) rotate(${p*540})`);
 $('kicker').setAttribute('transform',`translate(${run*45} ${-run*28+(t<T.kick-.9?Math.sin(t*3)*3:0)})`);
 const k=ease(shoot+.05,.4,t);$('keeper').setAttribute('transform',`translate(${-150*k} ${25*k}) rotate(${-55*k} 580 470)`);
 $('penAr').textContent=t<T.chance?'ركلات الترجيح':'ركلة واحدة… واللقب';
 put($('penAr'),t<T.chance?T.pens+.2:T.chance,t);if(t>=shoot+.45)$('penAr').style.opacity=0;pop($('goalW'),shoot+.45,t);
 $('penSvg').style.transformOrigin='50% 55%';$('penSvg').style.transform=`scale(${1+.14*ease(T.chance,3.4,t)*(1-ease(shoot,.5,t))})`;
 const n={r:0,a:0},score={r:0,a:0};all('#kr i,#ka i').forEach(i=>{i.className='';i.textContent=''});let name='';
 KICKS.forEach(([side,at,who,ok])=>{const el=all('#k'+side+' i')[n[side]++];if(t>=at){el.className=ok?'g':'m';el.textContent=ok?'✓':'✕';score[side]+=ok;name=who}});
 $('sr').textContent=score.r;$('sa').textContent=score.a;$('kName').textContent=name;

 pop($('n11'),T.title+1.3,t);put($('more'),T.more,t);$('cnt').textContent=t<T.title+1?10:11;rows('pTitle',[T.title+.2,T.title+1],t);
 pop($('carW'),T.cardiff+.7,t);put($('juv'),T.juve,t);

 /* هدفين كارديف */
 [['p1','b1',T.goals+.2],['p2','b2',T.two+1]].forEach(([path,ball,at])=>{const el=$(path),len=el.getTotalLength(),q=clamp((t-at)/1.3),pt=el.getPointAtLength(len*q);el.style.strokeDasharray=len;el.style.strokeDashoffset=len*(1-q);el.style.opacity=t<at?0:1;$(ball).setAttribute('cx',pt.x);$(ball).setAttribute('cy',pt.y);$(ball).style.opacity=t<at?0:1});
 const second=t>=T.two+1;$('gW').textContent=t>=T.two+2.3?'2 GOALS · 4–1':second?'64’':'20’';pop($('gW'),t>=T.two+2.3?T.two+2.3:second?T.two+1:T.goals+1.5,t);
 $('gAr').textContent=second?'الهدف التاني':'الهدف الأول';put($('gAr'),second?T.two+1:T.goals+.3,t);
 const G=[T.goals+1.5,T.goals+1.8,T.two+.5,T.two+2.3,T.two+3];rows('pCardiff',G,t);
 $('cj').textContent=t>=G[1]?1:0;$('cr').textContent=[0,2,3,4].filter(i=>t>=G[i]).length;

 all('.trio').forEach((c,i)=>put(c,T.three+.4+i*.8,t,0,120));put($('first3'),T.three+3,t);
 $('fg').textContent=Math.round(4*ease(T.three+.5,2.4,t));rows('pThree',[T.three+.5,T.three+1.3,T.three+2.1],t);
 all('#cups .c').forEach((c,i)=>pop(c,T.cups+.15+i*.5,t));put($('hist'),T.cups+1.6,t);pop($('but'),T.but+.1,t);
 $('tc').textContent=clamp(Math.floor((t-T.cups-.15)/.5)+1,1,4);rows('pCups',[0,1,2,3].map(i=>T.cups+.15+i*.5),t);

 crowd(t);const tur=t>=T.turin+.6;$('place').textContent=tur?'TORINO · 2018':'CARDIFF · 2017';pop($('place'),tur?T.turin+.6:T.crowd+.1,t);
 put($('rise'),T.turin+1.2,t);$('itEnd').style.opacity=ease(T.turin+.8,.5,t);

 photos(t);

 /* فلاش واهتزاز عند اللحظات الكبيرة */
 let f=0,s=0;[T.kick+.55,T.title+1.3,T.goals+1.5,T.two+2.3,T.three].forEach(h=>{const d=t-h;if(d>=0&&d<.4){f=Math.max(f,(1-d/.4)*.35);s=Math.max(s,(1-d/.4)*11)}});
 $('flash').style.opacity=f;$('view').style.transform=s?`translate(${Math.sin(t*88)*s}px,${Math.cos(t*73)*s}px)`:'none';
 const dur=voice.duration||T.end,mm=v=>'0'+Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0');
 $('timeline').style.width=t/dur*100+'%';$('timecode').textContent=mm(t)+' / '+mm(dur)}

/* ---------- التحكم (نفس مفاتيح ورسائل المشاهد السابقة) ---------- */
let raf=0,mute=false;
function loop(){render(voice.currentTime);if(!voice.paused&&!voice.ended)raf=requestAnimationFrame(loop)}
function reset(){cancelAnimationFrame(raf);voice.pause();voice.currentTime=0;render(0);$('gate').classList.remove('hide')}
function start(){cancelAnimationFrame(raf);voice.currentTime=0;voice.muted=mute;$('gate').classList.add('hide');voice.play().then(loop).catch(()=>{reset();$('status').textContent='المتصفح منع تشغيل الصوت — اضغط ابدأ تاني'})}
function ready(){$('start').disabled=false;$('status').textContent='الصوت جاهز'}
$('start').onclick=start;voice.addEventListener('canplay',ready);if(voice.readyState>2)ready();
voice.addEventListener('error',()=>{$('status').textContent='تعذّر تحميل scene06.wav — لازم يكون جنب scene06.html'});
voice.addEventListener('ended',()=>{render(voice.duration);setTimeout(()=>{if(parent!==window)parent.postMessage({type:'CR7_SCENE_ENDED',scene:'06'},'*')},1050)});
addEventListener('message',e=>{const d=e.data||{};if(d.type==='CR7_START')start();if(d.type==='CR7_MUTE')voice.muted=mute=!!d.muted});
addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();if(!e.repeat)$('gate').classList.contains('hide')?reset():start()}else if(e.code==='KeyR')reset();else if(e.code==='KeyM'){voice.muted=mute=!mute;if(parent!==window)parent.postMessage({type:'CR7_MUTE',muted:mute},'*')}else if(e.code==='KeyF')document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()});
function fit(){const k=Math.min(innerWidth/1920,innerHeight/1080);stage.style.transform=`translate(${(innerWidth-1920*k)/2}px,${(innerHeight-1080*k)/2}px) scale(${k})`}
addEventListener('resize',fit);fit();render(0);
