/* scene07-teams.js — شعارات + لوح onyx
   ريال مدريد: ../scene06/assets/crests/real-madrid.png (الملف الموجود على الريبو، مش منسوخ هنا).
   يوفنتوس وليفربول: رسم SVG تقريبي (مش الشعارات الرسمية) — لو حطيت ملفات PNG غيّر null في CRESTS. */
'use strict';
(function(){
var SH='M4 4H146V100Q146 152 75 174Q4 152 4 100Z';
var F='font-family="Cairo,Tahoma,sans-serif" font-weight="900" text-anchor="middle"';
var defs=document.createElement('div');
defs.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+
 '<clipPath id="crShield"><path d="'+SH+'"/></clipPath>'+
 '<symbol id="cr_rm" viewBox="0 0 150 178"><path d="'+SH+'" fill="#f4f4f6" stroke="#e6bd79" stroke-width="6"/><text x="75" y="92" '+F+' font-size="28" fill="#10131a">REAL</text><text x="75" y="124" '+F+' font-size="28" fill="#10131a">MADRID</text></symbol>'+
 '<symbol id="cr_juv" viewBox="0 0 150 178"><g clip-path="url(#crShield)"><rect width="150" height="178" fill="#f4f4f6"/><rect x="0" width="25" height="178" fill="#0c0c0e"/><rect x="50" width="25" height="178" fill="#0c0c0e"/><rect x="100" width="25" height="178" fill="#0c0c0e"/><rect y="58" width="150" height="44" fill="#0c0c0e"/></g><path d="'+SH+'" fill="none" stroke="#e6bd79" stroke-width="6"/><text x="75" y="89" '+F+' font-size="21" letter-spacing="1" fill="#f4f4f6">JUVENTUS</text></symbol>'+
 '<symbol id="cr_liv" viewBox="0 0 150 178"><path d="'+SH+'" fill="#b3121f" stroke="#e6bd79" stroke-width="6"/><path d="M30 118Q75 92 120 118" fill="none" stroke="#f6e7c4" stroke-width="5"/><text x="75" y="84" '+F+' font-size="19" letter-spacing="1" fill="#fff">LIVERPOOL</text><text x="75" y="144" '+F+' font-size="30" fill="#f6e7c4">LFC</text></symbol>'+
 '</defs></svg>';
stage.insertBefore(defs.firstChild,stage.firstChild);
})();

/* [ملف PNG أو null = رسم SVG, رمز SVG احتياطي, الاسم] */
const CRESTS={rm:['../scene06/assets/crests/real-madrid.png','cr_rm','REAL MADRID'],juv:[null,'cr_juv','JUVENTUS'],liv:[null,'cr_liv','LIVERPOOL']};
/* الشعار جوّه ميدالية دهب (الرمز الاحتياطي بيتشال لما الـ PNG يتحمّل) */
function club(p,key,x,y,r){
  const [src,sym]=CRESTS[key],g=G(p);medallion(g,x,y,r);E(g,'circle',{cx:x,cy:y,r:r*.79,fill:'#f4ead6'});
  const h=r*1.2,w=h*150/178,tmp=E(g,'use',{href:'#'+sym,x:x-w/2,y:y-h/2,width:w,height:h});
  if(src){const im=new Image();
    im.onload=()=>{const k=Math.min(r*1.08/im.naturalWidth,r*1.24/im.naturalHeight),iw=im.naturalWidth*k,ih=im.naturalHeight*k;tmp.remove();E(g,'image',{href:src,x:x-iw/2,y:y-ih/2,width:iw,height:ih})};
    im.src=src}
  return g;
}
const NUM=`${SERIF};font-variant-numeric:lining-nums tabular-nums`;
/* لوح onyx ببرواز دهب */
function slab(p,x,y,w,h,r=34){const g=G(p);
  E(g,'rect',{x:x+12,y:y+22,width:w,height:h,rx:r,fill:'#000',opacity:.55});
  E(g,'rect',{x,y,width:w,height:h,rx:r,fill:'url(#goldD)'});
  E(g,'rect',{x:x+12,y:y+12,width:w-24,height:h-24,rx:r-9,fill:'url(#onyx)',stroke:'#3b2708','stroke-width':3});
  E(g,'rect',{x:x+24,y:y+24,width:w-48,height:h-48,rx:r-18,fill:'none',stroke:'#e5b66a','stroke-opacity':.35,'stroke-width':1.5});
  [[x+30,y+30],[x+w-30,y+30],[x+30,y+h-30],[x+w-30,y+h-30]].forEach(([a,b])=>E(g,'circle',{cx:a,cy:b,r:7,fill:'url(#goldD)',stroke:'#3b2708'}));
  return g}
