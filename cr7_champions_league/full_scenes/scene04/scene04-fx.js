/* scene04-fx.js — نص متحرك متفاعل مع المشهد + صور بمقاسها الحقيقي (بدون أي تعديل في الصوت) */
(function(){
'use strict';
var css=document.createElement('style');
css.textContent=
'#texts:before{display:none!important}'+
'#texts .t{display:none!important}'+
'.card .blur{inset:-24px!important;opacity:.38!important}'+
'.kt{position:absolute;white-space:nowrap;direction:rtl;font-family:Cairo,Tahoma,sans-serif;font-weight:900;line-height:1.25;opacity:0;pointer-events:none;will-change:transform,opacity;text-shadow:0 5px 26px #000,0 0 50px #000;color:#f4efe6}'+
'.kt .w{display:inline-block;margin:0 .14em;will-change:transform,opacity}'+
'.kt .w.hl{color:#f7dfa9;text-shadow:0 0 30px rgba(247,223,169,.6),0 5px 26px #000}'+
'.kt.bad .w{color:#f1d9d5}'+
'.kt.bad .w.hl{color:#ed8c82;text-shadow:0 0 30px rgba(237,140,130,.55),0 5px 26px #000}'+
'.kt .en{direction:ltr;display:flex;align-items:center;justify-content:center;gap:12px;margin-bottom:10px;font:700 18px/1 "Cormorant Garamond",Georgia,serif;letter-spacing:.24em;color:#f7dfa9;opacity:0}'+
'.kt .en i{display:block;height:1px;background:#f7dfa9;width:0}';
document.head.appendChild(css);

var HL=/\d|برشلونة|بايرن|ميونخ|دورتموند|الحاجز|الحلم|الأبطال|الخروج|مختلف|هداف|يكسر|الـ50/;
CUES.forEach(function(c){
  var d=document.createElement('div');
  d.className='kt'+(c.cls==='redText'?' bad':'');
  d.style.fontSize=c.size+'px';
  var en=document.createElement('div');
  en.className='en';
  en.innerHTML='<i></i><span></span><i></i>';
  en.querySelector('span').textContent=c.en;
  var ar=document.createElement('div');
  var words=c.ar.split(' ').map(function(w){
    var s=document.createElement('span');
    s.className='w'+(HL.test(w)?' hl':'');
    s.textContent=w;
    ar.appendChild(s);
    return s;
  });
  d.appendChild(en);d.appendChild(ar);
  $('texts').appendChild(d);
  c.kt={d:d,en:en,lines:en.querySelectorAll('i'),words:words,bad:c.cls==='redText'};
});

var BEATS=[T.lyon,T.barca,T.bayern,T.dortmund,T.exits,T.letdown,T.fifty,T.lisbon];
function fx(t){
  var dur=Number.isFinite(voice.duration)?voice.duration:T.end;
  t=clamp(t,0,dur);
  var cur=currentShot(t),ph=PHOTO[cur.key];
  var bottom=BOX.cy+((ph&&ph.h)?ph.h:600)/2;   /* النص يتعلّق في حافة الصورة الحقيقية */
  var bump=0;
  BEATS.forEach(function(h){var a=t-h;if(a>=0&&a<.45)bump=Math.max(bump,1-a/.45)});
  CUES.forEach(function(c){
    var k=c.kt,d=k.d,lt=t-c.a,ex=smooth(c.b-.4,c.b,t);
    if(t<c.a-.05||t>c.b+.1){d.style.opacity=0;return}
    var y=c.y<500?c.y:Math.min(bottom-4,1000);
    var jit=(k.bad&&lt<.5)?Math.sin(t*140)*(1-lt*2)*6:0;
    d.style.left=c.x+'px';d.style.top=y+'px';d.style.opacity=1;
    d.style.transform='translate(-50%,-50%) translateX('+jit.toFixed(1)+'px) scale('+(1+.05*bump).toFixed(3)+')';
    k.words.forEach(function(s,i){
      var w=out(.1+i*.13,.1+i*.13+.55,lt);
      var pop=s.classList.contains('hl')?1+.14*Math.sin(clamp((lt-.5-i*.13)/.7)*Math.PI):1;
      s.style.opacity=clamp(w*(1-ex));
      s.style.transform='translateY('+((1-w)*48-ex*34+Math.sin(t*2.3+i)*3*w).toFixed(1)+'px) rotate('+((1-w)*(i%2?8:-8)).toFixed(1)+'deg) scale('+((.5+.5*w)*pop).toFixed(3)+')';
    });
    var e=smooth(.4,.9,lt)*(1-ex);
    k.en.style.opacity=e;
    for(var j=0;j<k.lines.length;j++)k.lines[j].style.width=(70*e)+'px';
  });
}
var baseRender=render;
render=function(t){baseRender(t);fx(t)};
render(0);

/* ===== شعار كل نادي جنب اسمه ===== */
(function(){
  var st=document.createElement('style');
  st.textContent='.mini{display:inline-block;flex:none;vertical-align:middle;filter:drop-shadow(0 3px 8px rgba(0,0,0,.7))}.mini svg,.mini img{display:block;width:100%;height:100%;object-fit:contain}.team.hasCrest{display:inline-flex;align-items:center;gap:12px}.op.hasCrest{display:flex;align-items:center;justify-content:flex-start;gap:12px;flex-direction:row-reverse}';
  document.head.appendChild(st);
  var n=0;
  function uniq(svg){n++;return svg.replace(/id="(\w+)"/g,'id="$1_m'+n+'"').replace(/url\(#(\w+)\)/g,'url(#$1_m'+n+')').replace(/href="#(\w+)"/g,'href="#$1_m'+n+'"')}
  function crest(key,size){
    var c=CLUBS4[key],b=document.createElement('span');
    b.className='mini';b.style.width=size+'px';b.style.height=Math.round(size*1.18)+'px';
    b.innerHTML=uniq(c.svg);
    var im=new Image();im.onload=function(){b.innerHTML='';b.appendChild(im)};im.src=c.png;
    return b;
  }
  function find(txt){
    txt=txt.trim().toUpperCase();
    if(txt==='REAL MADRID')return'rm';
    if(txt==='LYON')return'lyon';
    if(txt==='BARCELONA')return'bar';
    if(txt.indexOf('BAYERN')===0)return'bay';
    if(txt.indexOf('BORUSSIA')===0)return'bvb';
    return null;
  }
  document.querySelectorAll('#stats .team').forEach(function(el){
    var k=find(el.textContent);if(!k)return;
    var txt=el.textContent;el.textContent='';el.classList.add('hasCrest');
    var sp=document.createElement('span');sp.textContent=txt;
    el.appendChild(crest(k,38));el.appendChild(sp);
  });
  document.querySelectorAll('#stats .semiRow .op').forEach(function(el){
    var k=find(el.textContent);if(!k)return;
    var txt=el.textContent;el.textContent='';el.classList.add('hasCrest');
    var sp=document.createElement('span');sp.textContent=txt;
    el.appendChild(crest(k,36));el.appendChild(sp);
  });
})();
})();
