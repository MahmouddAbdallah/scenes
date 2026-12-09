/* ═══════ واقعية: تدرجات مشتركة + كورة 3D بتلف فعلاً + ظل على الأرض ═══════ */
const NSV='http://www.w3.org/2000/svg';
const sv=(p,tag,a={})=>{const n=document.createElementNS(NSV,tag);for(const k in a)n.setAttribute(k,a[k]);p.appendChild(n);return n};
const RZ=(()=>{
  const root=document.createElementNS(NSV,'svg');root.setAttribute('width','0');root.setAttribute('height','0');root.style.cssText='position:absolute;left:0;top:0;pointer-events:none';
  document.getElementById('stage').appendChild(root);
  const defs=sv(root,'defs');
  const grad=(type,id,attrs,stops)=>{const g=sv(defs,type,Object.assign({id},attrs));stops.forEach(([o,c,a=1])=>sv(g,'stop',{offset:o,'stop-color':c,'stop-opacity':a}));return g};
  /* معدن فضي: خطوط فاتحة/غامقة حادة هي اللي بتدّي إحساس الانعكاس (نفس فكرة كاس CR7 بس فضي) */
  const SILVER=[[0,'#2f333a'],[.08,'#aab0ba'],[.17,'#ffffff'],[.25,'#c9ced6'],[.39,'#59606b'],[.52,'#d5dae2'],[.63,'#ffffff'],[.71,'#cfd4dc'],[.85,'#656c77'],[.93,'#c3c8d0'],[1,'#2f333a']];
  grad('linearGradient','rz-silver',{},SILVER);
  grad('linearGradient','rz-shadeY',{x1:0,y1:0,x2:0,y2:1},[[0,'#fff',.28],[.3,'#fff',0],[.75,'#000',.15],[1,'#000',.5]]);
  grad('linearGradient','rz-mal',{},[[0,'#04180f'],[.16,'#1f6a4c'],[.33,'#0d3a29'],[.5,'#2f8f66'],[.68,'#0a2d20'],[.84,'#1b5f44'],[1,'#03130c']]);
  grad('radialGradient','rz-orb',{cx:.36,cy:.3,r:.75},[[0,'#ffffff'],[.35,'#dfe3ea'],[.75,'#7d848f'],[1,'#31363e']]);
  grad('radialGradient','rz-shadow',{},[[0,'#000',.85],[.55,'#000',.42],[1,'#000',0]]);
  grad('linearGradient','rz-sheen',{x1:0,y1:0,x2:1,y2:0},[[0,'#fff',0],[.5,'#fff',.6],[1,'#fff',0]]);
  /* أنابيب الجون (قايم وعارضة): أغمق على الحرف وأفتح في النص */
  const TUBE=[[0,'#58534a'],[.12,'#cdc7b8'],[.3,'#fffdf6'],[.46,'#e7e2d4'],[.7,'#9d978a'],[.9,'#bdb7a8'],[1,'#4f4a42']];
  grad('linearGradient','rz-tubeH',{x1:0,y1:0,x2:1,y2:0},TUBE);
  grad('linearGradient','rz-tubeV',{x1:0,y1:0,x2:0,y2:1},TUBE);
  return {root,defs,grad};
})();

/* الكورة: 12 خماسي + 30 خياطة بين المسدسات متحسبين في 3D ومتدورين حوالين محور، فبتلف بجد */
const BALL3D=(()=>{
  const PHI=(1+Math.sqrt(5))/2,nrm=v=>{const l=Math.hypot(v[0],v[1],v[2]);return [v[0]/l,v[1]/l,v[2]/l]};
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const slerp=(a,b,t)=>{const w=Math.acos(Math.min(1,dot(a,b))),s=Math.sin(w);if(s<1e-6)return a;const k1=Math.sin((1-t)*w)/s,k2=Math.sin(t*w)/s;return [a[0]*k1+b[0]*k2,a[1]*k1+b[1]*k2,a[2]*k1+b[2]*k2]};
  const V=[];[-1,1].forEach(a=>[-1,1].forEach(b=>V.push(nrm([0,a,b*PHI]),nrm([a,b*PHI,0]),nrm([b*PHI,0,a]))));
  const NB=V.map((v,i)=>{const nb=V.map((w,j)=>j!==i&&dot(v,w)>.4?j:-1).filter(j=>j>=0);
    const ref=Math.abs(v[0])<.9?[1,0,0]:[0,1,0],e1=nrm(crs(v,ref)),e2=crs(v,e1);
    nb.sort((p,q)=>Math.atan2(dot(V[p],e2),dot(V[p],e1))-Math.atan2(dot(V[q],e2),dot(V[q],e1)));return nb});
  const tp=(i,j,k)=>nrm([0,1,2].map(m=>V[i][m]+(V[j][m]-V[i][m])*k));          /* نقطة على ثلث الضلع (رأس الخماسي) */
  const PEN=V.map((v,i)=>{const A=NB[i].map(j=>tp(i,j,1/3)),pts=[];
    for(let k=0;k<5;k++){const a=A[k],b=A[(k+1)%5];[0,.25,.5,.75].forEach(f=>pts.push(slerp(a,b,f)))}return {c:v,pts}});
  const SEAM=[];V.forEach((v,i)=>NB[i].forEach(j=>{if(i<j){const a=tp(i,j,1/3),b=tp(i,j,2/3);SEAM.push([a,slerp(a,b,1/3),slerp(a,b,2/3),b])}}));
  const rot=(ax,a)=>{const c=Math.cos(a),s=Math.sin(a),t=1-c,[x,y,z]=ax;return [t*x*x+c,t*x*y-s*z,t*x*z+s*y,t*x*y+s*z,t*y*y+c,t*y*z-s*x,t*x*z-s*y,t*y*z+s*x,t*z*z+c]};
  const mul=(A,B)=>{const R=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)R.push(A[i*3]*B[j]+A[i*3+1]*B[3+j]+A[i*3+2]*B[6+j]);return R};
  const R0=mul(rot([0,1,0],.6),rot([1,0,0],.45)),AXIS=nrm([.55,.78,.3]);
  const pj=(M,p)=>{let x=M[0]*p[0]+M[1]*p[1]+M[2]*p[2],y=M[3]*p[0]+M[4]*p[1]+M[5]*p[2];const z=M[6]*p[0]+M[7]*p[1]+M[8]*p[2];
    if(z<0){const l=Math.hypot(x,y)||1;x/=l;y/=l}return [x,y,z]};
  const f3=n=>n.toFixed(3);
  let uid=0;
  return function make(parent,bounce='#e8e2d4'){
    const id='bl'+(uid++),g=sv(parent,'g'),d=sv(g,'defs');
    const rg=(n,a,stops)=>{const e=sv(d,'radialGradient',Object.assign({id:n+id},a));stops.forEach(([o,c,op=1])=>sv(e,'stop',{offset:o,'stop-color':c,'stop-opacity':op}))};
    rg('b',{cx:.36,cy:.32,r:.8},[[0,'#ffffff'],[.45,'#f4f2ec'],[.8,'#d9d5cc'],[1,'#a9a49a']]);
    rg('s',{cx:.33,cy:.29,r:1},[[0,'#0a0a14',0],[.42,'#0a0a14',.05],[.74,'#0a0a18',.4],[1,'#04040c',.8]]);
    rg('n',{cx:.76,cy:.94,r:.55},[[0,bounce,.6],[1,bounce,0]]);
    rg('p',{},[[0,'#fff',.95],[.5,'#fff',.35],[1,'#fff',0]]);
    sv(sv(d,'clipPath',{id:'c'+id}),'circle',{r:1});
    sv(g,'circle',{r:1,fill:`url(#b${id})`});
    const pat=sv(g,'g',{'clip-path':`url(#c${id})`});
    const pents=PEN.map(()=>sv(pat,'path',{fill:'#1a191c',stroke:'#0c0b0d','stroke-width':.02,'stroke-linejoin':'round'}));
    const seams=sv(pat,'path',{fill:'none',stroke:'#948f88','stroke-width':.024,'stroke-linecap':'round','stroke-linejoin':'round'});
    sv(g,'circle',{r:1,fill:`url(#s${id})`});sv(g,'circle',{r:1,fill:`url(#n${id})`});
    sv(g,'ellipse',{cx:-.36,cy:-.42,rx:.25,ry:.13,fill:`url(#p${id})`,transform:'rotate(-38 -.36 -.42)'});
    sv(g,'circle',{cx:-.44,cy:-.5,r:.045,fill:'#fff',opacity:.9});
    sv(g,'circle',{r:.99,fill:'none',stroke:'#000','stroke-opacity':.28,'stroke-width':.025});
    return {g,set(x,y,r,spin){
      g.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${r.toFixed(2)})`);
      const M=mul(rot(AXIS,spin),R0);
      PEN.forEach((p,i)=>{if(M[6]*p.c[0]+M[7]*p.c[1]+M[8]*p.c[2]<-.45){pents[i].setAttribute('d','');return}
        pents[i].setAttribute('d','M'+p.pts.map(q=>{const u=pj(M,q);return f3(u[0])+' '+f3(u[1])}).join('L')+'Z')});
      seams.setAttribute('d',SEAM.map(s=>{const u=s.map(q=>pj(M,q));return u.every(w=>w[2]<0)?'':'M'+u.map(w=>f3(w[0])+' '+f3(w[1])).join('L')}).join(''));
    }};
  };
})();
/* ظل ناعم على الأرض: بيكبر ويخف كل ما الكورة تعلى */
const groundShadow=parent=>{const e=sv(parent,'ellipse',{fill:'url(#rz-shadow)'});return {e,set(x,y,rx,ry,o){e.setAttribute('cx',x.toFixed(1));e.setAttribute('cy',y.toFixed(1));e.setAttribute('rx',rx.toFixed(1));e.setAttribute('ry',ry.toFixed(1));e.style.opacity=o.toFixed(3)}}};

