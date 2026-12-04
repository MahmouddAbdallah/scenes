/* scene05-teams.js — شعارات الأندية + كروت النتايج والهدافين
   ريال مدريد: ../assets/crests/real-madrid.png زي ما هو.
   شالكه وبايرن وأتلتيكو: نفس رموز SVG اللي كانت في النسخة السابقة من غير أي تغيير.
   لو حطيت schalke-04.png · bayern-munich.png · atletico-madrid.png في ../assets/crests/ بيحلّوا محلها لوحدهم. */
'use strict';
(function(){
var SH='M4 4H146V100Q146 152 75 174Q4 152 4 100Z';
var F='font-family="Cairo,Tahoma,sans-serif" font-weight="900" text-anchor="middle"';
var defs=document.createElement('div');
defs.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+
 '<clipPath id="crShield"><path d="'+SH+'"/></clipPath>'+
 '<pattern id="crBayP" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="translate(75 89) rotate(45)"><rect width="30" height="30" fill="#fff"/><rect width="15" height="15" fill="#0a58a8"/><rect x="15" y="15" width="15" height="15" fill="#0a58a8"/></pattern>'+
 '<clipPath id="crBayC"><circle cx="75" cy="89" r="50"/></clipPath>'+
 '<path id="crBayT" d="M75 89m-61 0a61 61 0 1 1 122 0a61 61 0 1 1 -122 0"/>'+
 /* ريال مدريد */
 '<symbol id="cr_rm" viewBox="0 0 150 178"><path d="'+SH+'" fill="#f4f4f6" stroke="#e6bd79" stroke-width="6"/><text x="75" y="92" '+F+' font-size="28" fill="#10131a">REAL</text><text x="75" y="124" '+F+' font-size="28" fill="#10131a">MADRID</text></symbol>'+
 /* شالكه 04 */
 '<symbol id="cr_sch" viewBox="0 0 150 178"><path d="'+SH+'" fill="#004d9d"/><path d="M14 14H136V99Q136 143 75 163Q14 143 14 99Z" fill="none" stroke="#fff" stroke-width="3"/><text x="75" y="60" '+F+' font-size="22" letter-spacing="3" fill="#fff">SCHALKE</text><text x="75" y="125" '+F+' font-size="54" fill="#fff">S04</text><path d="'+SH+'" fill="none" stroke="#e6bd79" stroke-width="6"/></symbol>'+
 /* بايرن ميونخ */
 '<symbol id="cr_bay" viewBox="0 0 150 178"><circle cx="75" cy="89" r="70" fill="#d3122a"/><circle cx="75" cy="89" r="66" fill="#0a58a8" stroke="#fff" stroke-width="3"/><text font-family="Cairo,Tahoma,sans-serif" font-weight="800" font-size="11" letter-spacing="1.5" fill="#fff"><textPath href="#crBayT" startOffset="6%">FC BAYERN MÜNCHEN</textPath></text><circle cx="75" cy="89" r="52" fill="#fff"/><rect x="25" y="39" width="100" height="100" fill="url(#crBayP)" clip-path="url(#crBayC)"/><circle cx="75" cy="89" r="50" fill="none" stroke="#0a58a8" stroke-width="2"/></symbol>'+
 /* أتلتيكو مدريد */
 '<symbol id="cr_atm" viewBox="0 0 150 178"><g clip-path="url(#crShield)"><rect width="150" height="178" fill="#fff"/><rect x="0" width="30" height="178" fill="#cb3524"/><rect x="60" width="30" height="178" fill="#cb3524"/><rect x="120" width="30" height="178" fill="#cb3524"/><rect width="150" height="62" fill="#1b2f6b"/></g><path d="'+SH+'" fill="none" stroke="#e6bd79" stroke-width="6"/><text x="75" y="40" '+F+' font-size="17" letter-spacing="1" fill="#fff">ATLÉTICO</text><text x="75" y="118" '+F+' font-size="38" fill="#1b2f6b" stroke="#fff" stroke-width="4" paint-order="stroke">ATM</text></symbol>'+
 '</defs></svg>';
stage.insertBefore(defs.firstChild,stage.firstChild);
})();

const CRESTS={rm:['real-madrid','cr_rm','REAL MADRID'],sch:['schalke-04','cr_sch','SCHALKE 04'],bay:['bayern-munich','cr_bay','BAYERN MÜNCHEN'],atm:['atletico-madrid','cr_atm','ATLÉTICO MADRID']};
/* الشعار جوّه ميدالية دهب */
function club(p,key,x,y,r){
  const [file,sym]=CRESTS[key],g=G(p);medallion(g,x,y,r);E(g,'circle',{cx:x,cy:y,r:r*.79,fill:'#f4ead6'});
  const h=r*1.2,w=h*150/178;
  const tmp=key==='rm'?null:E(g,'use',{href:'#'+sym,x:x-w/2,y:y-h/2,width:w,height:h});
  const im=new Image(),src=`../assets/crests/${file}.png`;
  im.onload=()=>{const k=Math.min(r*1.08/im.naturalWidth,r*1.24/im.naturalHeight),iw=im.naturalWidth*k,ih=im.naturalHeight*k;if(tmp)tmp.remove();E(g,'image',{href:src,x:x-iw/2,y:y-ih/2,width:iw,height:ih})};
  im.src=src;return g;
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
    E(g,'text',{x:cx+dir*130,y:ry+12,'text-anchor':side?'start':'end',fill:/RONALDO/.test(name)?'url(#goldG)':'#f1ebe0',style:`${SERIF};font-weight:700;font-size:35px;letter-spacing:2px`},name);
    const b=use(g,'ball');b.setAttribute('transform',`translate(${cx+dir*92} ${ry}) scale(2)`);
    return {g,at,side,dir}});
  return t=>{
    slide(all,o.at,t,0,120);
    cr.forEach((c,i)=>pop(c,cx+(i?285:-285),y+138,o.at+.1+i*.1,t));
    const n=[0,0];rows.forEach(r=>{n[r.side]+=out(r.at,r.at+.3,t);slide(r.g,r.at,t,r.dir*90)});
    d[0](n[0]);d[1](n[1]);
  };
}
