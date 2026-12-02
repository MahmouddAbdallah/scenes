/* scene04-anim.js — أنيميشنز إضافية للمشهد 4
   أعلام بتتموّج · عدّادات أرقام · ظهور متتابع للإحصائيات · شريط سنين (2010→2014) · جزيئات وانفجارات خفيفة.
   كل حاجة متحكَّم فيها من وقت الصوت (render(t))، فبتتزامن مع الكلام وبترجع صح لو عملت Reset.
   الصوت والتوقيتات (كائن T) ما اتلمسوش. الملف ده بيشتغل فوق scene04.html و scene04-fx.js. */
(function(){
'use strict';

var stage=$('stage'),stats=$('stats');
var durNow=function(){return Number.isFinite(voice.duration)?voice.duration:T.end};
var back=function(p){p=clamp(p);return 1+2.70158*Math.pow(p-1,3)+1.70158*Math.pow(p-1,2)};
var rnd=function(i,k){var x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
var mix=function(a,b,p){return a+(b-a)*p};
var q1=function(s,r){return (r||document).querySelector(s)};
var qa=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var setText=function(el,s){if(el._t!==s){el._t=s;el.textContent=s}};

/* ================= CSS ================= */
var css=document.createElement('style');
css.textContent=[
'#dust,#topfx{position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none}',
'#dust{z-index:0}#topfx{z-index:9}',
/* أعلام */
'.wflag{position:relative;display:block;filter:drop-shadow(0 6px 10px rgba(0,0,0,.65))}',
'.wflag i{position:absolute;top:0;display:block;overflow:hidden}',
'.wflag i b{position:absolute;left:0;top:0;right:0;bottom:0;display:block}',
'.cbflag{position:absolute;left:50%;top:100%;margin:14px 0 0 -54px;width:108px;height:72px}',
/* شريط السنين */
'#trk{position:absolute;left:1290px;top:926px;width:545px;height:106px;z-index:9;pointer-events:none;direction:ltr;opacity:0}',
'.trkLine{position:absolute;left:40px;width:465px;top:41px;height:2px;background:rgba(247,223,169,.18)}',
'.trkFill{position:absolute;left:0;top:0;height:100%;width:0}',
'.trkFill.r{background:linear-gradient(90deg,#8b3a32,#ed8c82);box-shadow:0 0 10px rgba(237,140,130,.55)}',
'.trkFill.g{background:linear-gradient(90deg,#9c7137,#f7dfa9);box-shadow:0 0 12px rgba(230,189,121,.75);opacity:0}',
'.nd{position:absolute;top:0;width:100px;margin-left:-50px;text-align:center}',
'.ndf{height:24px;width:36px;margin:0 auto}',
'.ndd{position:relative;width:14px;height:14px;margin:10px auto 0;border-radius:50%;border:2px solid rgba(247,223,169,.4);background:#07090d;transition:background .25s,border-color .25s,box-shadow .25s}',
'.ndd u{position:absolute;left:-2px;top:-2px;width:14px;height:14px;border-radius:50%;border:2px solid #f7dfa9;opacity:0}',
'.ndy{margin-top:7px;font:700 21px/1 "Cormorant Garamond",Georgia,serif;color:#766f63;letter-spacing:.08em;transition:color .25s}',
'.nds{margin-top:4px;font:700 11px/1 "Cormorant Garamond",Georgia,serif;letter-spacing:.2em;color:#5d574d;transition:color .25s}',
'.nd.on .ndy{color:#f4efe6}.nd.on .nds{color:#a99e8c}',
'.nd.on.lost .ndd{background:#ed8c82;border-color:#ed8c82;box-shadow:0 0 14px rgba(237,140,130,.75)}',
'.nd.on.win .ndd{background:#f7dfa9;border-color:#f7dfa9;box-shadow:0 0 18px rgba(247,223,169,.95)}',
'.nd.on.lost .ndd u{border-color:#ed8c82}',
/* لوحة الإحصائيات */
'.ballDot{transition:transform .3s cubic-bezier(.3,1.9,.5,1),opacity .2s}',
'.semiRow{position:relative;overflow:hidden}',
'.semiRow .shine{position:absolute;top:0;bottom:0;left:0;width:42%;background:linear-gradient(100deg,transparent,rgba(247,223,169,.26),transparent);pointer-events:none;opacity:0}',
'.semiRow .result{display:block}',
'.goalRow{display:grid;grid-template-columns:repeat(12,1fr);gap:5px;margin-top:26px;direction:ltr}',
'.goalRow .gb{display:block;aspect-ratio:1;opacity:0}',
'.goalRow .gb svg{display:block;filter:drop-shadow(0 0 7px rgba(247,223,169,.45))}',
'.pips{display:flex;justify-content:space-between;margin-top:30px;direction:ltr}',
'.pip{width:25%;text-align:center}',
'.pip .pd{display:block;width:34px;height:34px;margin:0 auto 10px;border-radius:50%;border:2px solid rgba(247,223,169,.32);transition:background .2s,box-shadow .2s,border-color .2s}',
'.pip.on .pd{background:radial-gradient(circle at 35% 30%,#fff3cf,#e6bd79 60%,#9c7137);border-color:#f7dfa9;box-shadow:0 0 22px rgba(230,189,121,.6)}',
'.pip.fin .pd{border-style:dashed;border-color:rgba(237,140,130,.55)}',
'.pip .pl{font:700 12px/1 "Cormorant Garamond",Georgia,serif;letter-spacing:.14em;color:#a99e8c}',
'.ptRow{display:flex;align-items:center;gap:16px;margin-top:30px;direction:ltr}',
'.ptRow .ptf{display:block;width:60px;height:40px;flex:none}',
'.ptRow .ptt{font:700 15px/1.2 "Cormorant Garamond",Georgia,serif;letter-spacing:.2em;color:rgba(247,223,169,.8)}',
/* علم البرتغال الكبير في لشبونة */
'#ptBig{position:absolute;left:660px;top:340px;z-index:10;pointer-events:none;opacity:0;filter:drop-shadow(0 0 38px rgba(247,223,169,.4))}',
'#ptBig:before{content:"";position:absolute;left:-11px;top:-16px;width:5px;height:244px;border-radius:3px;background:linear-gradient(#f7dfa9,#9c7137)}',
'.wall .crack.x{height:44%;opacity:0}'
].join('');
document.head.appendChild(css);

/* ================= الأعلام ================= */
var FLAGS={
 fr:'<rect width="30" height="60" fill="#0055A4"/><rect x="30" width="30" height="60" fill="#fff"/><rect x="60" width="30" height="60" fill="#EF4135"/>',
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

/* علم تحت كل شارة نادي (فرنسا · إسبانيا · ألمانيا) */
var CF={rm:'es',lyon:'fr',bar:'es',bay:'de',bvb:'de'},crestFlags={};
Object.keys(CF).forEach(function(k){
 var host=document.createElement('div'),f=makeFlag(CF[k],108,72,16);
 host.className='cbflag';host.appendChild(f.el);clubEls[k].appendChild(host);crestFlags[k]=f;
});

/* علم البرتغال الكبير مع «LISBON · 2014» */
var bigFlag=makeFlag('pt',300,200,40),bigHost=document.createElement('div');
bigHost.id='ptBig';bigHost.appendChild(bigFlag.el);
stage.insertBefore(bigHost,$('flash'));

/* علم البرتغال جوّه لوحة الوصول */
var ptFlag=makeFlag('pt',60,40,12);
(function(){
 var row=document.createElement('div');row.className='ptRow';
 row.innerHTML='<span class="ptf"></span><span class="ptt">CRISTIANO RONALDO · PORTUGAL</span>';
 q1('.ptf',row).appendChild(ptFlag.el);$('statArrival').appendChild(row);
})();

/* ================= شريط السنين 2010 → 2014 ================= */
var NODES=[
 {yr:'2010',sub:'R16',fl:'fr',at:T.lyon,lost:1},
 {yr:'2011',sub:'SEMI',fl:'es',at:T.barca+.5,lost:1},
 {yr:'2012',sub:'SEMI',fl:'de',at:T.bayern+.5,lost:1},
 {yr:'2013',sub:'SEMI',fl:'de',at:T.dortmund+.5,lost:1},
 {yr:'2014',sub:'FINAL',fl:'pt',at:T.lisbon+.5,lost:0}
];
var trk=document.createElement('div');trk.id='trk';
trk.innerHTML='<div class="trkLine"><div class="trkFill r"></div><div class="trkFill g"></div></div>';
NODES.forEach(function(n,i){
 var d=document.createElement('div');
 d.className='nd '+(n.lost?'lost':'win');d.style.left=(40+i*116.25)+'px';
 d.innerHTML='<div class="ndf"></div><div class="ndd"><u></u></div><div class="ndy">'+n.yr+'</div><div class="nds">'+n.sub+'</div>';
 n.f=makeFlag(n.fl,36,24,9);q1('.ndf',d).appendChild(n.f.el);
 n.el=d;n.dot=q1('.ndd',d);n.ring=q1('u',d);trk.appendChild(d);
});
stage.appendChild(trk);
var fillR=q1('.trkFill.r',trk),fillG=q1('.trkFill.g',trk);

function updTrack(t){
 var vis=smooth(1.2,2.2,t);trk.style.opacity=vis;if(vis<=0)return;
 var u=0;[T.barca,T.bayern,T.dortmund,T.lisbon].forEach(function(a){u+=smooth(a-.1,a+.6,t)});
 fillR.style.width=(465*u/4).toFixed(1)+'px';fillG.style.width=(465*u/4).toFixed(1)+'px';
 fillG.style.opacity=clamp(u-3).toFixed(3);
 NODES.forEach(function(n,i){
  var lt=t-n.at,on=lt>=0;
  if(n._on!==on){n._on=on;n.el.classList.toggle('on',on)}
  var p=clamp(lt/.9);
  n.dot.style.transform='scale('+(on?.6+.4*back(lt/.45)+.25*Math.max(0,1-lt/.5):1).toFixed(3)+')';
  n.ring.style.opacity=(on&&p<1)?(.9*(1-p)).toFixed(3):0;
  n.ring.style.transform='scale('+(1+p*2.6).toFixed(3)+')';
  n.f.el.style.opacity=(.35+.65*smooth(0,.4,lt)).toFixed(3);
  wave(n.f,t,on?.8:.4,i*.9);
 });
}

/* ================= جزيئات الغبار (ورا الصور) ================= */
var dust=document.createElement('canvas');dust.id='dust';dust.width=1920;dust.height=1080;
stage.insertBefore(dust,$('photoFrame'));
var dctx=dust.getContext('2d'),DP=[];
for(var di=0;di<110;di++)DP.push({x:rnd(di,1)*1920,y:rnd(di,2)*1120,s:14+rnd(di,3)*34,r:.8+rnd(di,4)*2.6,a:.16+rnd(di,5)*.5,ph:rnd(di,6)*6.283,sw:12+rnd(di,7)*30});
function drawDust(t){
 dctx.clearRect(0,0,1920,1080);
 var red=Math.max(span(T.lyon,T.semis,t,.8,.8),.75*span(T.semis,T.strange,t,.8,1.2));
 var lis=smooth(T.lisbon,T.lisbon+1.2,t),n=Math.round(mix(60,110,lis));
 var tt=t+1.2*Math.max(0,t-T.lisbon),vis=smooth(.2,1.5,t);
 var R=Math.round(mix(230,237,red)),G=Math.round(mix(189,120,red)),B=Math.round(mix(121,110,red));
 for(var i=0;i<n;i++){
  var p=DP[i],y=(((p.y-p.s*tt)%1120)+1120)%1120-20,x=p.x+Math.sin(t*.7+p.ph)*p.sw;
  var a=p.a*(.6+.4*Math.sin(t*2+p.ph))*vis*(1+.5*lis);
  dctx.fillStyle='rgba('+R+','+G+','+B+','+a.toFixed(3)+')';
  dctx.beginPath();dctx.arc(x,y,p.r,0,6.2832);dctx.fill();
 }
}

/* ================= موجات صدمة + شرارات + كونفيتي + حطام (فوق كل حاجة) ================= */
var topc=document.createElement('canvas');topc.id='topfx';topc.width=1920;topc.height=1080;
stage.insertBefore(topc,$('lisbonGlow'));
var tctx=topc.getContext('2d');
function loc(el,dx,dy){
 var x=0,y=0,n=el;
 while(n&&n!==stage){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent}
 return {x:x+(dx==null?el.offsetWidth/2:dx),y:y+(dy==null?el.offsetHeight/2:dy)};
}
var big50=$('career50'),big12=q1('.bigNumber',$('statTop')),big03=q1('.bigNumber',$('statLast'));
var oppPt=function(){return {x:CB.oppX,y:CB.y}};
var RED='237,140,130',GOLD='247,223,169';
var SHOCK=[
 {at:T.lyon,pt:oppPt,c:RED,r:260},
 {at:T.barca,pt:oppPt,c:RED,r:260},
 {at:T.bayern,pt:oppPt,c:RED,r:260},
 {at:T.dortmund,pt:oppPt,c:RED,r:260},
 {at:T.exits,pt:function(){return {x:660,y:548}},c:RED,r:560},
 {at:T.twelve,pt:function(){return loc(big12,120,70)},c:GOLD,r:320},
 {at:T.fifty,pt:function(){return loc(big50,140,70)},c:GOLD,r:360},
 {at:T.three2,pt:function(){return loc(big03,90,70)},c:RED,r:300},
 {at:T.lisbon,pt:function(){return {x:660,y:540}},c:GOLD,r:760}
];
var BURST=[
 {at:T.twelve,pt:SHOCK[5].pt,n:26,pow:1},
 {at:T.fifty,pt:SHOCK[6].pt,n:30,pow:1.1},
 {at:T.lisbon,pt:SHOCK[8].pt,n:46,pow:1.5}
];
var CONF=['247,223,169','230,189,121','255,255,255'];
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
 /* كونفيتي دهبي مع «LISBON» */
 if(t>T.lisbon+.2){
  for(var i=0;i<64;i++){
   var dt=t-(T.lisbon+.2+rnd(i,21)*1.6);if(dt<0)continue;
   var y=-30+dt*(180+rnd(i,23)*240);if(y>1110)continue;
   var x=rnd(i,22)*1920+Math.sin(dt*3+i)*26;
   tctx.save();tctx.translate(x,y);tctx.rotate(dt*(3+rnd(i,24)*6));
   tctx.fillStyle='rgba('+CONF[i%3]+',.85)';
   tctx.fillRect(-4,-7,8,14*Math.abs(Math.cos(dt*4+i))+2);tctx.restore();
  }
 }
 /* حطام لما الحيطة تتشقق */
 for(var j=0;j<22;j++){
  var d=t-T.letdown-rnd(j,31)*.12;if(d<0||d>1.5)continue;
  var x0=900+rnd(j,32)*230,y0=300+rnd(j,33)*320,vx=(rnd(j,34)-.5)*220,vy=-120+rnd(j,35)*100;
  var sz=5+rnd(j,36)*11,al=clamp(1-d/1.5);
  tctx.save();tctx.translate(x0+vx*d,y0+vy*d+.5*1600*d*d);tctx.rotate(d*(rnd(j,37)-.5)*8);
  tctx.fillStyle='rgba(247,223,169,'+(al*.8).toFixed(3)+')';tctx.fillRect(-sz/2,-sz/2,sz,sz*.7);tctx.restore();
 }
}

/* ================= الحيطة: طلوع متتابع + تشقق بيكبر ================= */
var walls=qa('#barrier .wall'),crack=q1('#barrier .wall:nth-child(3) .crack');
[['x',-24,'38%','46%'],['y',55,'62%','24%']].forEach(function(c){
 var e=document.createElement('i');e.className='crack x';
 e.style.cssText='left:'+c[2]+';top:'+c[3]+';transform:rotate('+c[1]+'deg)';
 walls[2].appendChild(e);
});
var extraCracks=qa('.crack.x',walls[2]);
function updWalls(t){
 var base='perspective(700px) rotateY(-8deg) ';
 walls.forEach(function(w,i){
  var off,op;
  if(t>=T.exits-.5){var p2=out(0,.4,t-(T.exits+i*.14));off=-(1-p2)*140;op=p2}
  else{var p1=out(0,.75,t-(T.semis+i*.5));off=(1-p1)*110;op=p1}
  var jit=0;if(i===2){var l=t-T.letdown;if(l>=0&&l<.4)jit=Math.sin(t*80)*(1-l/.4)*5}
  w.style.opacity=op.toFixed(3);
  w.style.transform=base+'translate('+jit.toFixed(1)+'px,'+off.toFixed(1)+'px)';
 });
 var g=out(T.letdown,T.letdown+.55,t);
 crack.style.transformOrigin='50% 0';
 crack.style.transform='rotate(17deg) scaleY('+g.toFixed(3)+')';
 extraCracks.forEach(function(c,i){
  var gg=out(T.letdown+.2+i*.15,T.letdown+.8+i*.15,t);
  c.style.transformOrigin='50% 0';
  c.style.opacity=(.8*(gg>0?1:0)).toFixed(2);
  c.style.transform='rotate('+(i?55:-24)+'deg) scaleY('+gg.toFixed(3)+')';
 });
}

/* ================= الإحصائيات: ظهور متتابع ================= */
var P1=$('statArrival'),P2=$('statLyon'),P3=$('statSemis'),P4=$('statCounter'),P5=$('statTop'),P6=$('statLast');

/* عناصر جديدة: صف 12 كورة (لوحة 12) و4 نقط «نصف نهائي × 3 + نهائي» (لوحة 03) */
var goalRow=document.createElement('div');goalRow.className='goalRow';
for(var gi=0;gi<12;gi++){var gb=document.createElement('i');gb.className='gb';gb.innerHTML='<svg viewBox="-10 -10 20 20" width="100%" height="100%"><use href="#ball"/></svg>';goalRow.appendChild(gb)}
P5.insertBefore(goalRow,q1('.smallNote',P5));
var gbs=qa('.gb',goalRow);

var pips=document.createElement('div');pips.className='pips';
['SF 2011','SF 2012','SF 2013','FINAL'].forEach(function(l,i){
 var d=document.createElement('div');d.className='pip'+(i===3?' fin':'');d.innerHTML='<span class="pd"></span><span class="pl">'+l+'</span>';pips.appendChild(d);
});
P6.insertBefore(pips,q1('.rule',P6));
var pipEls=qa('.pip',pips);

/* كل صف نصف نهائي يتلف في غلاف علشان الحركة ما تتخانقش مع كلاس .active بتاع الكود الأصلي */
qa('.semiRow',P3).forEach(function(r){
 var w=document.createElement('div');w.className='rw';r.parentNode.insertBefore(w,r);w.appendChild(r);
 var s=document.createElement('u');s.className='shine';r.appendChild(s);
});
var rws=qa('.rw',P3);

var ENT=[];
function E(el,a,d,kind){if(!el)return;ENT.push({el:el,a:a+d,k:kind});if(kind==='pop'||kind==='rule')el.style.transformOrigin='0 50%'}
/* لوحة الوصول */
E(q1('.eyebrow',P1),T.start,.15,'left');E(q1('.bigNumber',P1),T.start,.35,'wipe');
E(q1('.statLabel',P1),T.start,.9,'up');E(q1('.statSub',P1),T.start,1.2,'up');E(q1('.ptRow',P1),T.start,1.7,'up');
/* ليون */
E(q1('.eyebrow',P2),T.lyon,.1,'left');E(q1('.scoreline',P2),T.lyon,.3,'center');E(q1('.resultLabel',P2),T.lyon,.9,'up');
E(q1('.aggregate',P2),T.lyon,1.2,'up');E(q1('.statLabel',P2),T.lyon,1.8,'up');E(q1('.statSub',P2),T.lyon,2.1,'up');
/* 3 نصف نهائي */
E(q1('.eyebrow',P3),T.semis,.1,'left');E(q1('.semiTitle',P3),T.semis,.3,'wipe');
rws.forEach(function(w,i){E(w,T.semis,.9+i*.3,'right')});E(q1('.smallNote',P3),T.semis,1.9,'up');
/* 50+ */
E(q1('.eyebrow',P4),T.fifty,.1,'left');E(big50,T.fifty,.15,'pop');E(q1('.statLabel',P4),T.fifty,.9,'up');
E(q1('.statSub',P4),T.fifty,1.2,'up');E($('ballGrid'),T.fifty,.05,'up');E(q1('.miniCounter',P4),T.fifty,1.6,'up');
/* 12 هدف */
E(q1('.eyebrow',P5),T.topscorer,.1,'left');E(big12,T.topscorer,.1,'pop');E(q1('.statLabel',P5),T.twelve,-.1,'up');
E(q1('.statSub',P5),T.twelve,.2,'up');E(q1('.smallNote',P5),T.twelve,.6,'up');
/* 03 */
E(q1('.eyebrow',P6),T.three,.1,'left');E(big03,T.three,.15,'pop');E(q1('.statLabel',P6),T.three,1.4,'up');
E(q1('.statSub',P6),T.three,2.2,'up');E(pips,T.three,1.0,'up');E(q1('.rule',P6),T.three,2.5,'rule');E(q1('.resultLabel',P6),T.three,3.0,'up');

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

/* ================= عدّادات الأرقام ================= */
var mini12=q1('.miniCounter strong',P4),agg=q1('.aggregate b',P2),score=q1('.score',P2);
function counts(t){
 /* 50+ (متزامن مع نقط الكور الـ50) */
 var n=Math.floor(clamp((t-T.fifty)/1.6)*50);setText(big50,n>=50?'50+':String(n));
 var l50=t-(T.fifty+1.6);big50._ps=(l50>=0&&l50<.6)?1+.18*Math.sin(l50/.6*Math.PI):1;
 setText(mini12,String(Math.round(12*out(T.fifty+1,T.fifty+2.2,t))));
 /* 12 هدف: بيوصل لـ12 بالظبط لما يقولها */
 var n12=Math.round(12*out(T.topscorer+.45,T.twelve,t));setText(big12,String(n12));
 var l12=t-T.twelve;big12._ps=(l12>=0&&l12<.7)?1+.22*Math.sin(l12/.7*Math.PI):1;
 gbs.forEach(function(g,i){
  var q=(i+.5)/12,tb=(T.topscorer+.45)+(1-Math.pow(1-q,1/3))*(T.twelve-(T.topscorer+.45)),lt=t-tb;
  g.style.opacity=clamp(lt/.15).toFixed(3);
  g.style.transform='translateY('+(-(1-back(lt/.45))*34).toFixed(1)+'px) scale('+(.4+.6*back(lt/.45)).toFixed(3)+')';
 });
 /* 03: 01 ← 02 ← 03 وبعدين نبضة حمرا مع «الحلم اتأجل» */
 var l3=t-T.three,n3=l3<.3?0:l3<1?1:l3<1.7?2:3,ps=1;setText(big03,'0'+n3);
 [.3,1,1.7].forEach(function(s){var d=l3-s;if(d>=0&&d<.4)ps=Math.max(ps,1+.2*(1-d/.4))});
 var l32=t-T.three2;if(l32>=0&&l32<.8)ps=Math.max(ps,1+.2*Math.sin(l32/.8*Math.PI));
 big03._ps=ps;
 var red=l32<0?0:smooth(0,.25,l32)*(1-smooth(.9,2.2,l32));
 big03.style.color=red>0?'rgb('+Math.round(mix(247,237,red))+','+Math.round(mix(223,140,red))+','+Math.round(mix(169,130,red))+')':'';
 pipEls.forEach(function(p,i){
  var on=i<3?n3>i:false;if(p._on!==on){p._on=on;p.classList.toggle('on',on)}
  var d=i<3?l3-[.3,1,1.7][i]:l32,pd=q1('.pd',p);
  var sc=1;
  if(i<3&&d>=0)sc=.6+.4*back(d/.45);
  if(i===3&&l32>=0&&l32<1)sc=1+.28*Math.sin(l32/1*Math.PI);
  pd.style.transform='scale('+sc.toFixed(3)+')';
 });
 /* ليون: النتيجة والمجموع بيتعدّوا */
 var ll=t-T.lyon,sa=ll<.6?0:1,sb=ll<.85?0:1,html=sa+'<small>—</small>'+sb;
 if(score._h!==html){score._h=html;score.innerHTML=html}
 var sp=1;[.6,.85].forEach(function(s){var d=ll-s;if(d>=0&&d<.35)sp=Math.max(sp,1+.28*(1-d/.35))});
 score.style.transform='scale('+sp.toFixed(3)+')';
 setText(agg,(ll<1?0:ll<1.3?1:2)+' — '+(ll<1.7?0:1));
}

/* ================= صفوف نصف النهائي: لمعة + نبضة النتيجة ================= */
var ROWS=[['sfBarca',T.barca],['sfBayern',T.bayern],['sfDortmund',T.dortmund]];
function semis(t){
 ROWS.forEach(function(r){
  var row=$(r[0]),res=q1('.result',row),sh=q1('.shine',row),lt=t-r[1];
  res.style.transform='scale('+(lt>=0?popS(r[1],t):1).toFixed(3)+')';
  if(res.classList.contains('penalty'))res.style.textShadow=lt>=0?'0 0 '+(12+8*Math.sin(t*5)).toFixed(1)+'px rgba(237,140,130,.7)':'none';
  var p=clamp(lt/.9);
  sh.style.opacity=(lt>=0&&p<1)?1:0;
  sh.style.transform='translateX('+lerp(-120,320,p).toFixed(1)+'%) skewX(-18deg)';
 });
}

/* عنوان اللوحة الصغير + الخط تحته بيتحركوا كل ما اللوحة تتغيّر */
var kick=$('statsKicker'),rule0=q1('.rule',stats),KT=[0,T.lyon,T.semis,T.topscorer,T.three];
rule0.style.transformOrigin='0 50%';
function kicker(t){
 var th=0;KT.forEach(function(x){if(t>=x)th=x});
 var lt=t-th,p=out(0,.55,lt);
 kick.style.opacity=(.25+.75*p).toFixed(3);
 kick.style.transform='translateX('+(-(1-p)*26).toFixed(1)+'px)';
 rule0.style.transform='scaleX('+(.25+.75*out(0,.9,lt)).toFixed(3)+')';
}

/* ================= أعلام الشارات + علم لشبونة + علم لوحة الوصول ================= */
function flags(t){
 Object.keys(crestFlags).forEach(function(k,i){
  if((parseFloat(clubEls[k].style.opacity)||0)>.01)wave(crestFlags[k],t,1,i*.7);
 });
 if(t<T.lyon+1)wave(ptFlag,t,1);
 var dur=durNow(),v=span(T.lisbon+.15,dur+.3,t,.5,.05);
 bigHost.style.opacity=v.toFixed(3);
 if(v>.001){
  var lt=t-(T.lisbon+.15),b=back(lt/.8);
  bigHost.style.transform='translate(-50%,-50%) scale('+(.55+.45*b).toFixed(3)+') rotate('+((1-b)*-8).toFixed(2)+'deg)';
  wave(bigFlag,t,1.25);
 }
}

/* ================= الحلقة الرئيسية ================= */
function anim(t){
 t=clamp(t,0,durNow());
 kicker(t);counts(t);applyEnt(t);semis(t);updWalls(t);flags(t);updTrack(t);drawDust(t);drawTop(t);
}
var prevRender=render;
render=function(t){prevRender(t);anim(t)};
render(0);
})();
