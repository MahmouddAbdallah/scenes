/* 12 · ولا في أنفيلد */
const cross=(cy,rad)=>{const d=`M${540-rad} ${cy-rad}L${540+rad} ${cy+rad}M${540+rad} ${cy-rad}L${540-rad} ${cy+rad}`;
  return `<path id="x2" d="${d}" stroke="#0a0608" stroke-opacity=".6" stroke-width="66" stroke-linecap="round" fill="none"/><path id="x" d="${d}" stroke="${RED}" stroke-width="40" stroke-linecap="round" fill="none"/>`};
/* استاد بمنظور 3D حقيقي: كاميرا عالية، نجيلة مخططة، مدرجات بصفوف جمهور، وكشافات. الرسم مرة واحدة على canvas */
function drawAnfield(cv){
  const Q=2,Y0=520;cv.width=1080*Q;cv.height=820*Q;
  const c=cv.getContext('2d');c.scale(Q,Q);c.translate(0,-Y0);
  const F=1245,HY=452,HC=64,P=(X,Y,Z)=>[540+F*X/Z,HY+F*(HC-Y)/Z];
  const poly=(pts)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath()};
  const Z0=117.5,Z1=222.5,HW=34,lights=[];
  /* هالة سماء خفيفة */
  let g=c.createRadialGradient(540,900,30,540,900,380);g.addColorStop(0,'rgba(150,170,215,.16)');g.addColorStop(1,'rgba(150,170,215,0)');c.fillStyle=g;c.fillRect(0,520,1080,820);
  /* المدرجات: كل صف شكل حرف U حوالين الملعب */
  const R=26,rowPath=u=>{const XR=42+30*u,Zc=232+30*u,Y=1+26*u,pts=[];
    for(let z=105;z<Zc;z+=.95)pts.push([-XR,Y,z]);for(let x=-XR;x<XR;x+=.95)pts.push([x,Y,Zc]);for(let z=Zc;z>105;z-=.95)pts.push([XR,Y,z]);return pts};
  const shirts=['#d3102f','#c20e2a','#e0213c','#a80c24','#d3102f','#cf1b35','#d3102f','#c20e2a','#f1ece0','#e4ded0','#1d1d24','#2a2a33','#e8c24a','#8d9099','#2c4a8f'];
  const skin=['#e0b08a','#c58b64','#8d5a3a','#f1c7a0'];
  for(let r=R-1;r>=0;r--){const u=r/(R-1),pts=rowPath(u),gap=u>.46&&u<.54;
    /* سطح المدرج */
    const inner=pts.map(p=>P(p[0],p[1],p[2])),o=rowPath(Math.min(1,u+1/(R-1))).map(p=>P(p[0],p[1],p[2]));
    c.fillStyle=gap?'#1b1c21':`rgb(${58-u*18|0},${18-u*6|0},${26-u*8|0})`;
    c.beginPath();inner.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));for(let i=o.length-1;i>=0;i--)c.lineTo(o[i][0],o[i][1]);c.closePath();c.fill();
    if(gap){c.strokeStyle='rgba(201,195,176,.35)';c.lineWidth=1.2;c.beginPath();inner.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();continue}
    c.globalAlpha=.62+.38*(1-u);
    pts.forEach((p,j)=>{const along=Math.abs(p[0])>=42+30*u-.5?p[2]:p[0]+200;if(((along%21)+21)%21<1.5)return;
      const k=r*1000+j;if(rnd(k)<.05)return;const q=P(p[0],p[1],p[2]),s=F/p[2];
      c.fillStyle=shirts[Math.floor(rnd(k+.3)*shirts.length)];c.fillRect(q[0]-.28*s,q[1]-.9*s,.56*s,.9*s);
      c.fillStyle=skin[Math.floor(rnd(k+.7)*4)];c.beginPath();c.arc(q[0],q[1]-1.05*s,.17*s,0,6.29);c.fill()});
    c.globalAlpha=1}
  /* حافة السقف */
  c.strokeStyle='rgba(190,198,208,.55)';c.lineWidth=2;c.beginPath();rowPath(1).forEach((p,i)=>{const q=P(p[0],p[1]+1.2,p[2]);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.stroke();
  /* النجيلة: شرايط قص بمنظور */
  const NS=14,dz=(Z1-Z0)/NS;
  for(let k=0;k<NS;k++){const za=Z0+k*dz,zb=za+dz;poly([P(-HW,0,za),P(HW,0,za),P(HW,0,zb),P(-HW,0,zb)]);c.fillStyle=k%2?'#2f8a3b':'#38983f';c.fill()}
  c.save();poly([P(-HW,0,Z0),P(HW,0,Z0),P(HW,0,Z1),P(-HW,0,Z1)]);c.clip();
  g=c.createRadialGradient(540,960,20,540,960,430);g.addColorStop(0,'rgba(255,255,225,.16)');g.addColorStop(1,'rgba(0,0,0,.34)');c.fillStyle=g;c.fillRect(0,780,1080,380);c.restore();
  /* خطوط الملعب */
  c.strokeStyle='rgba(255,255,255,.9)';c.lineCap='round';c.lineJoin='round';
  const L3=(pts,w=.28)=>{for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],zm=Z0+(a[1]+b[1])/2;c.lineWidth=Math.max(1,w*F/zm);const A=P(a[0],0,Z0+a[1]),B=P(b[0],0,Z0+b[1]);c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke()}};
  const rect=(x0,z0,x1,z1)=>L3([[x0,z0],[x1,z0],[x1,z1],[x0,z1],[x0,z0]]);
  rect(-34,0,34,105);L3([[-34,52.5],[34,52.5]]);
  const circ=(cx,cz,rad,a0,a1,n=40)=>{const pts=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;pts.push([cx+rad*Math.sin(a),cz+rad*Math.cos(a)])}return pts};
  L3(circ(0,52.5,9.15,0,6.29,60));
  rect(-20.15,0,20.15,16.5);rect(-9.16,0,9.16,5.5);rect(-20.15,88.5,20.15,105);rect(-9.16,99.5,9.16,105);
  L3(circ(0,11,9.15,-.93,.93,16).filter(p=>p[1]>=16.5));L3(circ(0,94,9.15,Math.PI-.93,Math.PI+.93,16).filter(p=>p[1]<=88.5));
  /* المرمى */
  [[0,-1],[105,1]].forEach(([zz,dir])=>{const Z=Z0+zz;const A=P(-3.66,0,Z),B=P(3.66,0,Z),C=P(3.66,2.44,Z),D=P(-3.66,2.44,Z),zb=Z+dir*2.2,E=P(-3.66,2.44,zb),Fp=P(3.66,2.44,zb),G=P(3.66,0,zb),H=P(-3.66,0,zb);
    c.fillStyle='rgba(235,235,235,.2)';poly([A,B,G,H]);c.fill();poly([D,C,Fp,E]);c.fill();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=.8;poly([B,C,Fp,G]);c.stroke();
    c.strokeStyle='#fff';c.lineWidth=Math.max(1.6,.14*F/Z);c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(D[0],D[1]);c.lineTo(C[0],C[1]);c.lineTo(B[0],B[1]);c.stroke()});
  /* لوحات الإعلانات حوالين الملعب */
  const cols=['#c8102e','#e9e5da','#1a1a1f'],board=(a,b,lerpFn)=>{};
  for(let i=0;i<10;i++){const x0=-37+i*7.4,x1=x0+7.4;[Z1+3,Z0-3].forEach(Z=>{c.fillStyle=cols[i%3];poly([P(x0,0,Z),P(x1,0,Z),P(x1,1.1,Z),P(x0,1.1,Z)]);c.fill()})}
  for(let i=0;i<15;i++){const za=Z0-3+i*7.6,zb=za+7.6;[-37,37].forEach(X=>{c.fillStyle=cols[i%3];poly([P(X,0,za),P(X,0,zb),P(X,1.1,zb),P(X,1.1,za)]);c.fill()})}
  /* الكشافات */
  [[-64,238,47],[64,238,47],[-82,168,44],[82,168,44]].forEach(([X,Z,Y])=>{const top=P(X,Y,Z),base=P(X,26,Z),s=F/Z;
    c.strokeStyle='#707782';c.lineWidth=Math.max(2,.9*s*.35);c.beginPath();c.moveTo(base[0],base[1]);c.lineTo(top[0],top[1]+4*s*.35);c.stroke();
    const w=9*s,h=4.6*s;c.fillStyle='#262a31';c.fillRect(top[0]-w/2,top[1]-h/2,w,h);
    for(let i=0;i<4;i++)for(let j=0;j<3;j++){const lx=top[0]-w/2+(i+.5)*w/4,ly=top[1]-h/2+(j+.5)*h/3;g=c.createRadialGradient(lx,ly,0,lx,ly,w/9);g.addColorStop(0,'#fff');g.addColorStop(1,'rgba(255,240,200,.1)');c.fillStyle=g;c.beginPath();c.arc(lx,ly,w/9,0,6.29);c.fill()}
    lights.push({x:top[0],y:top[1],s:s,w})});
  /* تعتيم أعلى المدرجات */
  g=c.createLinearGradient(0,600,0,820);g.addColorStop(0,'rgba(0,0,0,.35)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,520,1080,300);
  return lights;
}
shot(T.anfield,T.europe,'#0b0a0a',r=>{
  const cv=document.createElement('canvas');cv.style.cssText='left:0;top:520px;width:1080px;height:820px';r.appendChild(cv);
  const lights=drawAnfield(cv);
  const s=svg(r,'');
  const lg=sv(s,'g',{style:'mix-blend-mode:screen'}),LS=[];
  lights.forEach((L,i)=>{const tx0=540,ty0=960,id='bm'+i;
    const gr=sv(sv(lg,'defs'),'linearGradient',{id,gradientUnits:'userSpaceOnUse',x1:L.x,y1:L.y,x2:tx0,y2:ty0});
    [[0,.34],[1,0]].forEach(([o,a])=>sv(gr,'stop',{offset:o,'stop-color':'#fff4d2','stop-opacity':a}));
    const beam=sv(lg,'path',{d:`M${L.x-L.w/2} ${L.y}L${L.x+L.w/2} ${L.y}L${tx0+160} ${ty0+120}L${tx0-160} ${ty0+120}Z`,fill:`url(#${id})`});
    const rg=sv(sv(lg,'defs'),'radialGradient',{id:'gl'+i});[[0,'#fffbe8',.95],[.25,'#ffe9b0',.55],[1,'#ffe9b0',0]].forEach(([o,c2,a])=>sv(rg,'stop',{offset:o,'stop-color':c2,'stop-opacity':a}));
    const glow=sv(lg,'circle',{cx:L.x,cy:L.y,r:L.w*1.7,fill:`url(#gl${i})`});LS.push({beam,glow})});
  /* فلاشات كاميرات الجمهور */
  const FL=[];for(let i=0;i<30;i++){const side=i%3,x=side==0?320+rnd(i+5)*440:side==1?75+rnd(i+5)*120:885+rnd(i+5)*120,y=side==0?665+rnd(i+9)*110:880+rnd(i+9)*90;
    FL.push(sv(s,'circle',{cx:x.toFixed(0),cy:y.toFixed(0),r:2.6+rnd(i)*1.6,fill:'#fff',opacity:0}))}
  s.insertAdjacentHTML('beforeend',cross(930,270));
  const a=tx(r,'الحكاية ما ابتدتش',260,90);
  const b=tx(r,'في أنفيلد',1320,150,`color:${IVORY}`);
  return t=>{up(a,t,T.anfield+.25,-50);const o=out(pr(t,T.anfield,.5)),dim=1-.42*out(pr(t,25.45,.4));
    cv.style.opacity=o*dim;
    const on=pr(t,T.anfield+.15,.8);
    LS.forEach((q,i)=>{const f=on<1?.35+.65*rnd(Math.floor(t*28)+i*7):.93+.07*Math.sin(t*9+i*2),v=on*f*dim;q.beam.style.opacity=v;q.glow.style.opacity=v});
    FL.forEach((e,i)=>{const w=Math.sin(t*(2.3+rnd(i+2)*2.2)+i*9);e.style.opacity=o*dim*(w>.93?1:0)});
    pop(b,t,24.9);
    const x=s.querySelector('#x'),x2=s.querySelector('#x2'),p=pr(t,25.45,.25),tr=`translate(540 930) scale(${lerp(1.8,1,out(p))}) translate(-540 -930)`;
    [x,x2].forEach(e=>{e.style.opacity=p;e.setAttribute('transform',tr)})}});

