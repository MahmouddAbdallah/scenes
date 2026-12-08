/* scene07-lib.js — نفس مكتبة الخامات بتاعة مشهد 6 (منقولة من scene04) من غير تعديل في المنطق */
'use strict';
const $=id=>document.getElementById(id), stage=$('stage'), voice=$('voice');
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,p)=>a+(b-a)*p;
const smooth=(a,b,t)=>{const x=clamp((t-a)/(b-a));return x*x*(3-2*x)};
const out=(a,b,t)=>1-Math.pow(1-clamp((t-a)/(b-a)),3);
const back=(a,b,t)=>{const x=clamp((t-a)/(b-a))-1;return 1+x*x*(2.7*x+1.7)};

const NS='http://www.w3.org/2000/svg';
const ADD=(p,tag,a={})=>{const n=document.createElementNS(NS,tag);for(const k in a)n.setAttribute(k,a[k]);p.appendChild(n);return n};

/* shared shapes */
const polar=(r,deg)=>[r*Math.cos(deg*Math.PI/180),r*Math.sin(deg*Math.PI/180)];
const pts=a=>a.map(p=>p[0].toFixed(2)+','+p[1].toFixed(2)).join(' ');
{
  const s=ADD($('stage'),'svg',{width:0,height:0,style:'position:absolute'}), defs=ADD(s,'defs');
      /* football: white sphere, black centre pentagon, seams, and black patches around the edge */
      const grad = ADD(defs, 'radialGradient', { id: 'ballShade', cx: .5, cy: .5, r: .5 });
      [[0, '#ffffff'], [.62, '#f1f2f4'], [1, '#aab0b9']].forEach(([o, c]) => ADD(grad, 'stop', { offset: o, 'stop-color': c }));
      const clip = ADD(defs, 'clipPath', { id: 'ballClip' }); ADD(clip, 'circle', { r: 10 });
      const ball = ADD(defs, 'g', { id: 'ball' });
      ADD(ball, 'circle', { r: 10, fill: 'url(#ballShade)' });
      const inner = ADD(ball, 'g', { 'clip-path': 'url(#ballClip)' });
      const ink = '#15171c';
      ADD(inner, 'polygon', { points: pts([0, 1, 2, 3, 4].map(k => polar(3.7, -90 + 72 * k))), fill: ink, stroke: ink, 'stroke-width': .5, 'stroke-linejoin': 'round' });
      let seams = '';
      for (let k = 0; k < 5; k++) {
        const a = -90 + 72 * k, v = polar(3.7, a), j = polar(6.1, a), l = polar(7.0, a - 36), r = polar(7.0, a + 36);
        seams += `M${v[0].toFixed(2)} ${v[1].toFixed(2)}L${j[0].toFixed(2)} ${j[1].toFixed(2)}L${l[0].toFixed(2)} ${l[1].toFixed(2)}M${j[0].toFixed(2)} ${j[1].toFixed(2)}L${r[0].toFixed(2)} ${r[1].toFixed(2)}`;
        const th = a + 36, c = polar(10.9, th);
        ADD(inner, 'polygon', { points: pts([0, 1, 2, 3, 4].map(m => { const q = polar(4.0, th + 180 + 72 * m); return [c[0] + q[0], c[1] + q[1]] })), fill: ink, stroke: ink, 'stroke-width': .5, 'stroke-linejoin': 'round' });
      }
      ADD(inner, 'path', { d: seams, fill: 'none', stroke: ink, 'stroke-width': .7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      ADD(ball, 'circle', { r: 9.7, fill: 'none', stroke: '#2b2f37', 'stroke-width': .9 });


  /* finish layers on the ball: depth, warm bounce light, specular, gold rim */
  const paint=(type,id,attrs,stops)=>{const g=ADD(defs,type,Object.assign({id},attrs));stops.forEach(([o,c,a=1])=>ADD(g,'stop',{offset:o,'stop-color':c,'stop-opacity':a}));return g};
  paint('radialGradient','vol',{cx:.36,cy:.3,r:.75},[[.35,'#1a0c00',0],[.75,'#2a1500',.35],[1,'#0d0600',.82]]);
  paint('radialGradient','spec',{},[[0,'#fff',1],[.4,'#fff6da',.55],[1,'#fff',0]]);
  paint('radialGradient','bounce',{cx:.5,cy:1,r:.65},[[0,'#ffc66e',.75],[1,'#ffc66e',0]]);
  const ballG=defs.querySelector('#ball');
  ballG.querySelectorAll('polygon').forEach(n=>{n.setAttribute('fill','#171008');n.setAttribute('stroke','#d9a94f')});
  ballG.querySelectorAll('path').forEach(n=>n.setAttribute('stroke','#8a6528'));
  ADD(ballG,'circle',{r:10,fill:'url(#vol)'});ADD(ballG,'circle',{r:10,fill:'url(#bounce)'});
  ADD(ballG,'ellipse',{cx:-3.6,cy:-4.2,rx:3.6,ry:2.4,fill:'url(#spec)',transform:'rotate(-35 -3.6 -4.2)'});
  ADD(ballG,'circle',{r:9.9,fill:'none',stroke:'#f0cd85','stroke-width':.25});

  /* polished metals: hard light/dark bands are what read as reflective */
  const bands=[[0,'#3b2708'],[.08,'#b98a35'],[.17,'#fff3c4'],[.24,'#d9a84a'],[.38,'#7a5216'],[.52,'#e8bd62'],[.63,'#fffbe6'],[.70,'#f0c66c'],[.84,'#8a5c1a'],[.93,'#d7a950'],[1,'#3b2708']];
  paint('linearGradient','goldG',{},bands);
  paint('linearGradient','silverG',{},[[0,'#2f333a'],[.08,'#aab0ba'],[.17,'#ffffff'],[.25,'#c9ced6'],[.39,'#59606b'],[.52,'#d5dae2'],[.63,'#ffffff'],[.71,'#cfd4dc'],[.85,'#656c77'],[.93,'#c3c8d0'],[1,'#2f333a']]);
  paint('linearGradient','shadeY',{x1:0,y1:0,x2:0,y2:1},[[0,'#fff',.28],[.3,'#fff',0],[.75,'#000',.15],[1,'#000',.5]]);
  paint('linearGradient','onyx',{},[[0,'#050302'],[.22,'#4a3a26'],[.4,'#17100a'],[.8,'#2a2015'],[1,'#030201']]);
  paint('linearGradient','rod',{gradientUnits:'userSpaceOnUse',x1:480,y1:340,x2:560,y2:420,spreadMethod:'reflect'},[[0,'#8a5c1a'],[.45,'#fff3c4'],[1,'#c4933c']]);

  /* the cup: silver body, gold collar and handles trim, engraved band, onyx plinth */
  const cup=ADD(defs,'g',{id:'cup'});
  const P=(d,a)=>ADD(cup,'path',Object.assign({d},a));
  const handles='M-19-35C-37-52-52-33-43-15C-36-1-22 4-8 13M19-35C37-52 52-33 43-15C36-1 22 4 8 13';
  [['#232830',8],['#8b929d',6.6],['#dfe3ea',3.6],['#ffffff',1]].forEach(([c,w])=>P(handles,{fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round'}));
  const bowl='M-21-39C-21-16-17 1-6 10C-4 12-4 15-5 18C-5 21-7 23-10 25H10C7 23 5 21 5 18C4 15 4 12 6 10C17 1 21-16 21-39Z';
  P(bowl,{fill:'url(#silverG)'});P(bowl,{fill:'url(#shadeY)'});
  P('M-20.6-27C-8-23 8-23 20.6-27L20-20C8-16-8-16-20-20Z',{fill:'url(#goldG)',stroke:'#4a3009','stroke-width':.35});
  P('M-18-23.4C-7-19.8 7-19.8 18-23.4',{fill:'none',stroke:'#4a3009','stroke-width':1.3,'stroke-dasharray':'.5 1.7'});
  [-1,1].forEach(k=>{for(let i=0;i<7;i++){const x=k*(15-i*1.75),y=-11+i*2.15;ADD(cup,'ellipse',{cx:x,cy:y,rx:1.9,ry:.8,fill:'url(#goldG)',transform:`rotate(${k*(i%2?62:15)} ${x} ${y})`})}});
  ADD(cup,'circle',{cx:0,cy:-5,r:5,fill:'url(#goldG)',stroke:'#4a3009','stroke-width':.5});
  P('M0-8.6L1.1-6.1L3.8-5.9L1.7-4.1L2.4-1.5L0-3L-2.4-1.5L-1.7-4.1L-3.8-5.9L-1.1-6.1Z',{fill:'#fff6d8'});
  ADD(cup,'ellipse',{cx:0,cy:-39,rx:22,ry:4,fill:'url(#goldG)'});
  ADD(cup,'ellipse',{cx:0,cy:-39,rx:18.5,ry:2.6,fill:'#2b1c07'});
  P('M-13-34C-13-18-10-4-5 4',{fill:'none',stroke:'#fff','stroke-width':1.6,opacity:.75,'stroke-linecap':'round'});
  ADD(cup,'ellipse',{cx:0,cy:25,rx:12,ry:2.4,fill:'url(#goldG)'});
  P('M-13 26H13L16 41H-16Z',{fill:'url(#onyx)'});
  P('M-16 41H16V45H-16Z',{fill:'url(#goldG)'});P('M-13 26H13V28H-13Z',{fill:'url(#goldG)'});
  ADD(cup,'rect',{x:-8,y:31,width:16,height:6.5,rx:1,fill:'url(#goldG)',stroke:'#3b2708','stroke-width':.3});

  /* a match: green enamel plaque in a gold bezel */
  paint('linearGradient','turf',{x1:0,y1:0,x2:1,y2:1},[[0,'#2f7a4a'],[.5,'#123f26'],[1,'#0a2416']]);
  paint('linearGradient','bezel',{x1:0,y1:0,x2:1,y2:1},[[0,'#fff3c4'],[.35,'#b98a35'],[.65,'#f5d88f'],[1,'#6b4512']]);
  const pitch=ADD(defs,'g',{id:'pitch'});
  ADD(pitch,'rect',{x:-11.6,y:-7.6,width:23.2,height:15.2,rx:2.2,fill:'url(#bezel)'});
  ADD(pitch,'rect',{x:-10.4,y:-6.4,width:20.8,height:12.8,rx:1.4,fill:'url(#turf)'});
  const lines={fill:'none',stroke:'#f7e4b0','stroke-width':.55};
  ADD(pitch,'path',Object.assign({d:'M0-5.4V5.4M-9.4-5.4H9.4V5.4H-9.4ZM-9.4-2.8h3.2v5.6h-3.2M9.4-2.8h-3.2v5.6h3.2'},lines));
  ADD(pitch,'circle',Object.assign({r:2.1},lines));
  ADD(pitch,'path',{d:'M-10-6H3L-8 3H-10Z',fill:'#fff',opacity:.14});
}

/* four-point glints, a pure function of time */
function glints(s,spots,k=1){
  const g=spots.map(([x,y,at])=>{const n=ADD(s.svg,'g');ADD(n,'circle',{r:14,fill:'url(#spec)'});ADD(n,'path',{d:'M0-34L3-3L34 0L3 3L0 34L-3 3L-34 0L-3-3Z',fill:'#fffaf0'});return {n,x,y,at}});
  return t=>g.forEach(q=>{const a=t-q.at,u=a<0?0:(a%2.2)/.8,v=u>0&&u<1?Math.sin(u*Math.PI):0;q.n.setAttribute('transform',`translate(${q.x} ${q.y}) rotate(${(u*60).toFixed(1)}) scale(${(v*k).toFixed(3)})`)});
}
/* soft pool of light + contact shadow under an object */
function pool(p,x,y,rx){return [ADD(p,'ellipse',{cx:x,cy:y,rx,ry:rx*.2,fill:'url(#bounce)',opacity:.55,transform:`rotate(180 ${x} ${y})`}),ADD(p,'ellipse',{cx:x,cy:y,rx:rx*.6,ry:rx*.07,fill:'#000',opacity:.6})]}

/* ───── shot builder: every beat is its own full screen, like the Leo scenes ───── */
const shots=[];
function shot(a,b){const d=document.createElement('div');d.className='shot';$('world').appendChild(d);const s={a,b,d,items:[],draw:null,cards:[]};shots.push(s);
  s.svg=ADD(d,'svg',{class:'layer',viewBox:'0 0 1920 1080'});return s}
/* text that blurs in at time `at` */
function text(s,at,cls,html,x,y,style=''){const d=document.createElement('div');d.className='t '+cls;d.innerHTML=html;d.style.cssText=`left:${x}px;top:${y}px;${style}`;s.d.appendChild(d);const it={d,at,until:99,rot:0,pop:false,metal:/\b(num|title|gilt)\b/.test(cls)};s.items.push(it);return it}
const kicker=(s,at,en,y=96)=>text(s,at,'kicker',en,960,y);
function photo(s,key,at,box,from=1){s.cards.push({key,at,box,from,el:null})}
const use=(p,id)=>ADD(p,'use',{href:'#'+id});
const place=(n,x,y,k=1,r=0,o=1)=>{n.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${k.toFixed(3)})`);n.style.opacity=o};
const line=(p,d,w=3,extra={})=>ADD(p,'path',Object.assign({d,fill:'none',stroke:'#e5b66a','stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round',pathLength:1,'stroke-dasharray':1},extra));
const reveal=(n,p)=>{n.setAttribute('stroke-dashoffset',1-p);n.style.opacity=p>0?1:0};
function goalFrame(s){
  const net=ADD(s.svg,'g',{opacity:.28,stroke:'#e5b66a','stroke-width':1.5,fill:'none'});
  let d='';for(let x=610;x<=1310;x+=35)d+=`M${x} 420V760`;for(let y=420;y<=760;y+=34)d+=`M610 ${y}H1310`;
  d+='M480 340L610 420M1440 340L1310 420M480 800L610 760M1440 800L1310 760';ADD(net,'path',{d});
  const d3='M480 800V340H1440V800';
  const layers=[line(s.svg,d3,24,{stroke:'#2a1a05'}),line(s.svg,d3,18,{stroke:'url(#rod)'}),line(s.svg,d3,4,{stroke:'#fffbe8',transform:'translate(-3 -4)'})];
  return {net,posts:layers,ground:line(s.svg,'M380 800H1540',3)};
}

/* ═════════ scene02 ═════════ */
const E=(p,tag,a,txt)=>{const n=ADD(p,tag,a);if(txt!=null)n.textContent=txt;return n};
const G=(p,a={})=>ADD(p,'g',a);
const tf=(n,s)=>n.setAttribute('transform',s);
const around=(n,x,y,k,r=0,ky=k)=>tf(n,`translate(${x} ${y}) rotate(${r.toFixed(2)}) scale(${k.toFixed(3)} ${ky.toFixed(3)}) translate(${-x} ${-y})`);
const SERIF="font-family:'Cormorant Garamond',Georgia,serif";
{
  const s=ADD($('stage'),'svg',{width:0,height:0,style:'position:absolute'}),defs=ADD(s,'defs');
  const P=(type,id,attrs,stops)=>{const g=ADD(defs,type,Object.assign({id},attrs));stops.forEach(([o,c,a=1])=>ADD(g,'stop',{offset:o,'stop-color':c,'stop-opacity':a}))};
  const V={x1:0,y1:0,x2:0,y2:1},D={x1:0,y1:0,x2:1,y2:1};
  P('linearGradient','goldD',D,[[0,'#fff6d0'],[.22,'#e3b75c'],[.42,'#8a5e1c'],[.55,'#f6da92'],[.64,'#fffbe8'],[.78,'#c8963f'],[1,'#5c3c0e']]);
  P('linearGradient','silverD',D,[[0,'#ffffff'],[.22,'#c3c9d2'],[.42,'#575e69'],[.55,'#dfe3e9'],[.64,'#ffffff'],[.78,'#9aa1ac'],[1,'#3a3f47']]);
  P('linearGradient','cyl',V,[[0,'#000',.92],[.22,'#000',.35],[.42,'#fff',.1],[.5,'#fff',.16],[.6,'#000',.05],[.82,'#000',.45],[1,'#000',.94]]);
  P('linearGradient','satin',D,[[0,'#7e0710'],[.18,'#d3202b'],[.3,'#f4535a'],[.42,'#b00d19'],[.62,'#e02a33'],[.76,'#8d0812'],[1,'#4c0207']]);
  P('linearGradient','glass',{x1:0,y1:0,x2:1,y2:0},[[0,'#fff',.3],[.12,'#fff',.07],[.5,'#fff',.01],[.86,'#fff',.06],[1,'#fff',.24]]);
  P('linearGradient','sand',V,[[0,'#fff0bd'],[1,'#b9832c']]);
  P('linearGradient','velvet',V,[[0,'#5a0d12'],[1,'#1c0204']]);
  P('linearGradient','landG',{gradientUnits:'userSpaceOnUse',x1:500,y1:0,x2:1500,y2:1100},[[0,'#6d4d1f'],[.25,'#b68b42'],[.42,'#59401b'],[.6,'#a47c37'],[.78,'#4c3615'],[1,'#7a5a26']]);
  P('linearGradient','stripe',V,[[0,'#143f27'],[1,'#237045']]);
  P('radialGradient','flare',{},[[0,'#fff',1],[.25,'#ffe7b0',.7],[1,'#ffe7b0',0]]);
}

/* ── premium building blocks ── */
function medallion(p,x,y,r,metal='goldD'){const g=G(p);
  E(g,'ellipse',{cx:x,cy:y+r*1.13,rx:r*.8,ry:r*.1,fill:'#000',opacity:.55});
  E(g,'circle',{cx:x,cy:y+r*.045,r:r*1.02,fill:'#2a1a05'});
  E(g,'circle',{cx:x,cy:y,r,fill:`url(#${metal})`});
  E(g,'circle',{cx:x,cy:y,r:r*.9,fill:'none',stroke:'#3b2708','stroke-width':r*.016,'stroke-dasharray':`${r*.02} ${r*.035}`});
  E(g,'circle',{cx:x,cy:y,r:r*.83,fill:'url(#onyx)',stroke:`url(#${metal})`,'stroke-width':r*.045});
  E(g,'path',{d:`M${x-r*.7} ${y-r*.28}A${r*.76} ${r*.76} 0 0 1 ${x+r*.28} ${y-r*.7}`,fill:'none',stroke:'#fff','stroke-width':r*.025,opacity:.5,'stroke-linecap':'round'});
  return g}
function crest(p,key,x,y,r){const g=G(p);medallion(g,x,y,r);E(g,'circle',{cx:x,cy:y,r:r*.79,fill:'#f4ead6'});E(g,'image',{href:CREST[key],x:x-r*.48,y:y-r*.625,width:r*.96,height:r*1.25});return g}
function plinth(p,x,y,w){const g=G(p);pool(g,x,y+86,w*.8);
  E(g,'path',{d:`M${x-w/2} ${y}H${x+w/2}L${x+w/2+26} ${y+72}H${x-w/2-26}Z`,fill:'url(#onyx)'});
  E(g,'rect',{x:x-w/2-8,y:y-12,width:w+16,height:16,rx:4,fill:'url(#goldG)'});
  E(g,'rect',{x:x-w/2-36,y:y+70,width:w+72,height:18,rx:4,fill:'url(#goldG)'});
  E(g,'rect',{x:x-w*.22,y:y+20,width:w*.44,height:32,rx:5,fill:'url(#goldG)',stroke:'#3b2708'});return g}
function dome(p,x,base,w,h){const g=G(p),r=w/2,d=`M${x-r} ${base}V${base-h+r}A${r} ${r} 0 0 1 ${x+r} ${base-h+r}V${base}Z`;
  E(g,'path',{d,fill:'url(#glass)',stroke:'#fff3d0','stroke-opacity':.45,'stroke-width':2});
  E(g,'path',{d:`M${x-r+26} ${base-30}V${base-h+r}A${r-26} ${r-26} 0 0 1 ${x-20} ${base-h+28}`,fill:'none',stroke:'#fff','stroke-width':9,opacity:.28,'stroke-linecap':'round'});
  E(g,'circle',{cx:x,cy:base-h-14,r:18,fill:'url(#goldD)'});return g}
/* side-view football boot, ~300 wide, centred on 0,0 */
function boot(p,metal='goldD'){const g=G(p);
  [-112,-70,-26,62,104].forEach(x=>E(g,'path',{d:`M${x} 48h24l-5 25h-14z`,fill:'url(#silverD)',stroke:'#2a1a05'}));
  E(g,'path',{d:'M-138-66C-112-80-84-78-66-62C-52-40-20-30 10-22C58-8 118-2 142 18C158 32 150 48 126 50H-122C-146 50-152 30-146 6C-142-20-146-44-138-66Z',fill:`url(#${metal})`,stroke:'#3b2708','stroke-width':3});
  E(g,'path',{d:'M-146 32C-60 44 60 44 150 30C148 44 138 50 126 50H-122C-136 50-144 44-146 32Z',fill:'url(#onyx)'});
  E(g,'path',{d:'M-136-64C-112-52-88-50-68-62',fill:'none',stroke:'#2a1a05','stroke-width':9,'stroke-linecap':'round'});
  for(let i=0;i<5;i++)E(g,'path',{d:`M${-52+i*22} ${-44+i*6}l-4 22`,stroke:'#fffbe8','stroke-width':6,'stroke-linecap':'round'});
  E(g,'path',{d:'M-118 12C-60 18 20 2 96 14M-112 28C-54 32 14 20 70 26',fill:'none',stroke:'#3b2708','stroke-width':3,opacity:.75});
  E(g,'path',{d:'M-128-46C-130-14-132 6-128 20M92 8C112 12 128 18 134 26',fill:'none',stroke:'#fff','stroke-width':5,opacity:.65,'stroke-linecap':'round'});
  return g}
function wing(p,metal){const g=G(p);for(let i=0;i<5;i++)E(g,'path',{d:`M0 ${i*9}C${-40-i*2} ${-34+i*16} ${-110+i*10} ${-74+i*26} ${-178+i*26} ${-92+i*34}C${-140+i*22} ${-34+i*26} ${-80+i*10} ${-2+i*17} 0 ${22+i*8}Z`,fill:`url(#${metal})`,stroke:'#2a1a05','stroke-width':2});return g}
/* digit drum: pos is continuous, e.g. 2.4 = between 2 and 3 */
let uid=0;
function drum(p,x,y,w,h,size){const id='dr'+(uid++),g=G(p),c=ADD(g,'clipPath',{id});E(c,'rect',{x:x-w/2,y:y-h/2,width:w,height:h,rx:14});
  E(g,'rect',{x:x-w/2-16,y:y-h/2-16,width:w+32,height:h+32,rx:24,fill:'url(#goldD)'});
  E(g,'rect',{x:x-w/2-5,y:y-h/2-5,width:w+10,height:h+10,rx:17,fill:'#120b05'});
  const inner=G(g,{'clip-path':`url(#${id})`});E(inner,'rect',{x:x-w/2,y:y-h/2,width:w,height:h,fill:'#2c2012'});
  const d=[0,1,2].map(()=>E(inner,'text',{x,'text-anchor':'middle','dominant-baseline':'central',fill:'url(#goldG)',style:`${SERIF};font-weight:600;font-size:${size}px;font-variant-numeric:lining-nums`}));
  E(inner,'rect',{x:x-w/2,y:y-h/2,width:w,height:h,fill:'url(#cyl)'});
  E(inner,'path',{d:`M${x-w/2} ${y}h${w}`,stroke:'#000','stroke-width':3,opacity:.5});
  return (pos,fmt=v=>((v%10)+10)%10)=>{const b=Math.floor(pos),f=pos-b;d.forEach((n,i)=>{const k=i-1;n.textContent=fmt(b+k);n.setAttribute('y',(y+(k-f)*h*.86+size*.04).toFixed(1))})}}
const rays=(p,x,y,r1,r2,n=36)=>{const g=G(p);for(let i=0;i<n;i++){const a=i*Math.PI*2/n,w=.022;E(g,'path',{d:`M${x+Math.cos(a-w)*r1} ${y+Math.sin(a-w)*r1}L${x+Math.cos(a)*(i%2?r2:r2*.8)} ${y+Math.sin(a)*(i%2?r2:r2*.8)}L${x+Math.cos(a+w)*r1} ${y+Math.sin(a+w)*r1}Z`,fill:'#e5b66a',opacity:.16})}return g};
const shake=(n,t,at,amp)=>{const a=t-at;tf(n,a>0&&a<.5?`translate(${(Math.sin(a*70)*amp*(1-a/.5)).toFixed(1)} ${(Math.cos(a*55)*amp*(1-a/.5)).toFixed(1)})`:'')};

/* perspective pitch: X across -52.5..52.5 m, Z depth 0..68 m */
const PR=(X,Z)=>{const k=1500/(Z+90);return [960+X*k,-462+83.5*k,k]};
function pitch3d(p){const g=G(p),q=a=>'M'+a.map(([x,z])=>PR(x,z).slice(0,2).map(v=>v.toFixed(1)).join(' ')).join('L');
  const edge=(m)=>q([[-52.5-m,-m],[52.5+m,-m],[52.5+m,68+m],[-52.5-m,68+m]])+'Z';
  E(g,'path',{d:edge(4),fill:'#000',opacity:.5,transform:'translate(0 34)'});
  E(g,'path',{d:edge(3.2),fill:'url(#onyx)',transform:'translate(0 16)'});
  E(g,'path',{d:edge(3.2),fill:'url(#goldD)'});E(g,'path',{d:edge(2),fill:'#0d2c1b'});
  for(let i=0;i<10;i++){const x=-52.5+i*10.5;E(g,'path',{d:q([[x,0],[x+10.5,0],[x+10.5,68],[x,68]])+'Z',fill:i%2?'#1b5a37':'url(#stripe)'})}
  const L={fill:'none',stroke:'#f4dca0','stroke-width':3,'stroke-linejoin':'round'};
  const circle=[...Array(49)].map((_,i)=>[9.15*Math.cos(i*Math.PI/24),34+9.15*Math.sin(i*Math.PI/24)]);
  E(g,'path',Object.assign({d:edge(0)+q([[0,0],[0,68]])+q(circle)+[-1,1].map(s=>q([[52.5*s,13.8],[36*s,13.8],[36*s,54.2],[52.5*s,54.2]])+q([[52.5*s,24.8],[47*s,24.8],[47*s,43.2],[52.5*s,43.2]])).join('')},L));
  [-1,1].forEach(s=>{const a=PR(52.5*s,30.3),b=PR(52.5*s,37.7),h=k=>2.9*k,d=`M${a[0]} ${a[1]}v${-h(a[2])}L${b[0]} ${b[1]-h(b[2])}v${h(b[2])}`;
    E(g,'path',{d,fill:'none',stroke:'#6b4512','stroke-width':11,'stroke-linejoin':'round'});E(g,'path',{d,fill:'none',stroke:'#ffeab4','stroke-width':5,'stroke-linejoin':'round'})});
  return g}
/* a polished player piece (chess-like), drawn around its foot point */
function pawn(p,metal,label){const g=G(p);
  E(g,'ellipse',{cx:6,cy:2,rx:40,ry:11,fill:'#000',opacity:.55});
  E(g,'ellipse',{cx:0,cy:-6,rx:32,ry:10,fill:`url(#${metal})`,stroke:'#1d1305'});
  E(g,'path',{d:'M-27-10C-12-34-13-58-11-72H11C13-58 12-34 27-10C14-2-14-2-27-10Z',fill:`url(#${metal})`,stroke:'#1d1305'});
  E(g,'ellipse',{cx:0,cy:-72,rx:19,ry:6,fill:`url(#${metal})`,stroke:'#1d1305'});
  E(g,'circle',{cx:0,cy:-94,r:21,fill:`url(#${metal})`,stroke:'#1d1305'});E(g,'circle',{cx:-7,cy:-102,r:7,fill:'url(#spec)'});
  if(label)E(g,'text',{x:0,y:-26,'text-anchor':'middle',fill:'#2a1700',style:`${SERIF};font-weight:700;font-size:34px`},label);
  return g}

/* ── scene 03 extra materials ── */
{
  const s=ADD($('stage'),'svg',{width:0,height:0,style:'position:absolute'}),defs=ADD(s,'defs');
  const P=(type,id,attrs,stops)=>{const g=ADD(defs,type,Object.assign({id},attrs));stops.forEach(([o,c,a=1])=>ADD(g,'stop',{offset:o,'stop-color':c,'stop-opacity':a}))};
  P('linearGradient','pearl',{x1:0,y1:0,x2:1,y2:1},[[0,'#ffffff'],[.25,'#e8e4dc'],[.45,'#9d988f'],[.58,'#f6f2ea'],[.7,'#ffffff'],[.85,'#bdb7ac'],[1,'#6c675f']]);
  P('radialGradient','alarm',{cx:.5,cy:.5,r:.75},[[.45,'#7a0710',0],[1,'#a50d18',.9]]);
  P('radialGradient','cold',{cx:.5,cy:.45,r:.8},[[0,'#6fb3d6',.55],[1,'#10304a',0]]);
  P('linearGradient','beam',{x1:0,y1:0,x2:0,y2:1},[[0,'#ffe9b8',.5],[1,'#ffe9b8',0]]);
}

/* ═════════ scene03 helpers ═════════ */
const span=(a,b,t,i=.3,o=.3)=>smooth(a,a+i,t)*(1-smooth(b-o,b,t));
const LB={cx:520,cy:520,w:800,h:690};       /* photo box on the left */
const RX=1400;                               /* centre of the right-hand drawing */
function goal(p,x0,y0,x1,y1){
  const w=x1-x0,h=y1-y0,net=G(p,{opacity:.3,stroke:'#e5b66a','stroke-width':1.5,fill:'none'});
  let d='';for(let i=1;i<20;i++)d+=`M${x0+w*i/20} ${y0}V${y1}`;for(let i=1;i<10;i++)d+=`M${x0} ${y0+h*i/10}H${x1}`;E(net,'path',{d});
  const d3=`M${x0} ${y1}V${y0}H${x1}V${y1}`;
  const posts=[line(p,d3,24,{stroke:'#2a1a05'}),line(p,d3,18,{stroke:'url(#rod)'}),line(p,d3,4,{stroke:'#fffbe8',transform:'translate(-3 -4)'})];
  return {net,posts,ground:line(p,`M${x0-120} ${y1}H${x1+120}`,3)};
}
function glove(p){const g=G(p),M={fill:'url(#silverD)',stroke:'#2a1a05','stroke-width':3};
  E(g,'ellipse',{cx:6,cy:98,rx:70,ry:12,fill:'#000',opacity:.5});
  [[-36,-6,22,92],[-12,-6,22,108],[12,-6,22,100],[36,-6,20,82]].forEach(([x,y,w,h])=>{E(g,'rect',Object.assign({x:x-w/2,y:y-h,width:w,height:h+30,rx:11},M))});
  E(g,'rect',Object.assign({x:-58,y:-8,width:116,height:84,rx:28},M));
  E(g,'rect',Object.assign({x:-72,y:6,width:30,height:70,rx:15,transform:'rotate(28 -57 40)'},M));
  [-36,-12,12,36].forEach((x,i)=>E(g,'path',{d:`M${x-5} ${-60+i*4}V${-24}`,stroke:'#fff',opacity:.55,'stroke-width':4,'stroke-linecap':'round'}));
  E(g,'rect',{x:-50,y:60,width:100,height:34,rx:8,fill:'url(#goldD)',stroke:'#3b2708','stroke-width':3});
  E(g,'path',{d:'M-44 70H44',stroke:'#fff7d6',opacity:.6,'stroke-width':2});
  return g}
function flare(p,r=60){const n=G(p);E(n,'circle',{r,fill:'url(#flare)'});E(n,'path',{d:'M0-90L6-6L90 0L6 6L0 90L-6 6L-90 0L-6-6Z',fill:'#fff6d8'});return n}
function burst(p,n,col='#ffe2a8'){const a=Array.from({length:n},(_,i)=>E(p,'circle',{r:4+(i%3)*2,fill:col}));
  return (x,y,at,t,R=260,dur=.9)=>{const k=(t-at)/dur;a.forEach((c,i)=>{if(k<0||k>1){c.style.opacity=0;return}const ang=i*2.399,r=R*out(0,1,k)*(.5+(i%4)*.18);c.setAttribute('cx',(x+Math.cos(ang)*r).toFixed(1));c.setAttribute('cy',(y+Math.sin(ang)*r*.8+90*k*k).toFixed(1));c.style.opacity=1-k})}}
function confetti(p,n,start,cols){const a=Array.from({length:n},(_,i)=>E(p,'rect',{width:i%3?12:20,height:i%3?9:6,rx:2,fill:cols[i%cols.length]}));
  return t=>a.forEach((c,i)=>{const k=t-(start+(i%20)*.03);if(k<0||k>3.2){c.style.opacity=0;return}const x=100+(i*271)%1720+Math.sin(k*3+i)*36,y=-30+k*(430+(i%5)*70);c.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(k*(260+(i*47)%300)).toFixed(0)})`);c.style.opacity=1-smooth(2.4,3.2,k)})}
/* red enamel plate with a gold bezel */
function enamel(p,x,y,w,h,label,size=84,fillId='satin'){const g=G(p);
  E(g,'rect',{x:x-w/2+8,y:y-h/2+14,width:w,height:h,rx:22,fill:'#000',opacity:.55});
  E(g,'rect',{x:x-w/2,y:y-h/2,width:w,height:h,rx:22,fill:'url(#goldD)'});
  E(g,'rect',{x:x-w/2+12,y:y-h/2+12,width:w-24,height:h-24,rx:14,fill:`url(#${fillId})`,stroke:'#3b2708','stroke-width':2});
  E(g,'path',{d:`M${x-w/2+26} ${y-h/2+26}H${x+w/2-60}`,stroke:'#fff',opacity:.35,'stroke-width':4,'stroke-linecap':'round'});
  if(label)E(g,'text',{x,y:y+size*.34,'text-anchor':'middle',fill:'#fff3dc',stroke:'#3d0105','stroke-width':3,'paint-order':'stroke',style:`${SERIF};font-weight:700;font-size:${size}px;letter-spacing:8px`},label);
  return g}

