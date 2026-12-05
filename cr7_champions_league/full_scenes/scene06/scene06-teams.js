/* scene06-teams.js — شعارات الأندية + كروت النتايج والهدافين
   ريال مدريد وأتلتيكو: ../assets/crests/real-madrid.png و atletico.png زي ما هم (أتلتيكو الصورة فيها هامش شفاف فبتتقصّ بالـ viewBox بس من غير تغيير في الملف).
   يوفنتوس: مفيش ملف في ../assets/crests/ فمرسوم SVG تقريبي (مش الشعار الرسمي). لو حطيت juventus.png هناك غيّر null في CRESTS.
   إيطاليا مش في ../assets/flags/flags.js (فيه fr/es/de/pt بس) فبتتضاف هنا كـ 3 شرايط بألوان العلم الرسمية. */
'use strict';
FLAG_SRC.it="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 480'%3E%3Crect width='214' height='480' fill='%23009246'/%3E%3Crect x='213' width='214' height='480' fill='%23fff'/%3E%3Crect x='426' width='214' height='480' fill='%23ce2b37'/%3E%3C/svg%3E";
FLAG_IMG.it=new Image();FLAG_IMG.it.src=FLAG_SRC.it;
(function(){
var SH='M4 4H146V100Q146 152 75 174Q4 152 4 100Z';
var F='font-family="Cairo,Tahoma,sans-serif" font-weight="900" text-anchor="middle"';
var defs=document.createElement('div');
defs.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+
 '<clipPath id="crShield"><path d="'+SH+'"/></clipPath>'+
 /* ريال مدريد */
 '<symbol id="cr_rm" viewBox="0 0 150 178"><path d="'+SH+'" fill="#f4f4f6" stroke="#e6bd79" stroke-width="6"/><text x="75" y="92" '+F+' font-size="28" fill="#10131a">REAL</text><text x="75" y="124" '+F+' font-size="28" fill="#10131a">MADRID</text></symbol>'+
 /* يوفنتوس — رسم تقريبي بالأبيض والأسود (مش الشعارات الرسمية) */
 '<symbol id="cr_juv" viewBox="0 0 150 178"><g clip-path="url(#crShield)"><rect width="150" height="178" fill="#f4f4f6"/><rect x="0" width="25" height="178" fill="#0c0c0e"/><rect x="50" width="25" height="178" fill="#0c0c0e"/><rect x="100" width="25" height="178" fill="#0c0c0e"/><rect y="58" width="150" height="44" fill="#0c0c0e"/></g><path d="'+SH+'" fill="none" stroke="#e6bd79" stroke-width="6"/><text x="75" y="89" '+F+' font-size="21" letter-spacing="1" fill="#f4f4f6">JUVENTUS</text></symbol>'+
 /* أتلتيكو مدريد */
 '<symbol id="cr_atm" viewBox="0 0 150 178"><g clip-path="url(#crShield)"><rect width="150" height="178" fill="#fff"/><rect x="0" width="30" height="178" fill="#cb3524"/><rect x="60" width="30" height="178" fill="#cb3524"/><rect x="120" width="30" height="178" fill="#cb3524"/><rect width="150" height="62" fill="#1b2f6b"/></g><path d="'+SH+'" fill="none" stroke="#e6bd79" stroke-width="6"/><text x="75" y="40" '+F+' font-size="17" letter-spacing="1" fill="#fff">ATLÉTICO</text><text x="75" y="118" '+F+' font-size="38" fill="#1b2f6b" stroke="#fff" stroke-width="4" paint-order="stroke">ATM</text></symbol>'+
 '</defs></svg>';
stage.insertBefore(defs.firstChild,stage.firstChild);
})();

/* [ملف PNG في ../assets/crests/ أو null = رسم SVG, رمز SVG احتياطي, الاسم, قصّ الهامش الشفاف (viewBox) لو فيه] */
const CRESTS={rm:['real-madrid','cr_rm','REAL MADRID',null],juv:[null,'cr_juv','JUVENTUS',null],atm:['atletico','cr_atm','ATLÉTICO MADRID','330 0 2337 3000']};
/* الشعار جوّه ميدالية دهب */
function club(p,key,x,y,r){
  const [file,sym,,crop]=CRESTS[key],g=G(p);medallion(g,x,y,r);E(g,'circle',{cx:x,cy:y,r:r*.79,fill:'#f4ead6'});
  const h=r*1.2,w=h*150/178;
  const tmp=key==='rm'?null:E(g,'use',{href:'#'+sym,x:x-w/2,y:y-h/2,width:w,height:h});
  if(file){
    const src=`../assets/crests/${file}.png`,im=new Image();
    im.onload=()=>{
      const c=crop?crop.split(' ').map(Number):null,nw=c?c[2]:im.naturalWidth,nh=c?c[3]:im.naturalHeight,k=Math.min(r*1.08/nw,r*1.24/nh),iw=nw*k,ih=nh*k;
      if(tmp)tmp.remove();
      if(c){const sv=E(g,'svg',{x:x-iw/2,y:y-ih/2,width:iw,height:ih,viewBox:crop,preserveAspectRatio:'none'});E(sv,'image',{href:src,x:0,y:0,width:im.naturalWidth,height:im.naturalHeight})}
      else E(g,'image',{href:src,x:x-iw/2,y:y-ih/2,width:iw,height:ih})};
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

/* كارت ماتش: شعارين + عدّاد النتيجة + هدف ورا هدف
   o = {cx, y, home, away, goals:[[at, minute, name, side(0 home/1 away), tag]], at, step}  */
function matchCard(s,o){
  const w=o.w||880,x=o.cx-w/2,y=o.y,rowH=o.rowH||70,h=330+o.goals.length*rowH+34,cx=o.cx;
  const all=G(s.svg);slab(all,x,y,w,h);
  const cr=[club(all,o.home,cx-285,y+138,92),club(all,o.away,cx+285,y+138,92)];
  [o.home,o.away].forEach((k,i)=>E(all,'text',{x:cx+(i?285:-285),y:y+278,'text-anchor':'middle',fill:'#f3d9a4',style:`${SERIF};font-weight:600;font-size:23px;letter-spacing:1px`},CRESTS[k][2]));
  const d=[drum(all,cx-88,y+138,118,164,136),drum(all,cx+88,y+138,118,164,136)];
  E(all,'rect',{x:cx-14,y:y+134,width:28,height:9,rx:4,fill:'url(#goldG)'});
  E(all,'rect',{x:x+60,y:y+306,width:w-120,height:3,fill:'url(#goldG)'});
  const rows=o.goals.map(([at,min,name,side],i)=>{const g=G(all),ry=y+330+i*rowH+rowH/2,dir=side?1:-1,us=(side?o.away:o.home)==='rm';
    E(g,'rect',{x:side?cx+66:x+44,y:ry-rowH/2+6,width:w/2-110,height:rowH-12,rx:14,fill:us?'url(#goldD)':'url(#silverD)',opacity:.17});
    E(g,'rect',{x:cx-56,y:ry-rowH/2+7,width:112,height:rowH-14,rx:(rowH-14)/2,fill:us?'url(#goldD)':'url(#silverD)',stroke:'#3b2708','stroke-width':2});
    E(g,'text',{x:cx,y:ry+11,'text-anchor':'middle',fill:'#241503',style:`${NUM};font-weight:700;font-size:32px`},min);
    E(g,'text',{x:cx+dir*130,y:ry+12,'text-anchor':side?'start':'end',fill:/RONALDO/.test(name)?'url(#goldG)':'#f1ebe0',style:`${SERIF};font-weight:700;font-size:31px;letter-spacing:2px`},name);
    const b=use(g,'ball');b.setAttribute('transform',`translate(${cx+dir*92} ${ry}) scale(2)`);
    return {g,at,side,dir}});
  return t=>{
    slide(all,o.at,t,0,120);
    cr.forEach((c,i)=>pop(c,cx+(i?285:-285),y+138,o.at+.1+i*.1,t));
    const n=[0,0];rows.forEach(r=>{n[r.side]+=out(r.at,r.at+.3,t);slide(r.g,r.at,t,r.dir*90)});
    d[0](n[0]);d[1](n[1]);
  };
}
