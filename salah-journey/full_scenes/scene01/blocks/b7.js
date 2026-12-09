/* 7 · 257 هدف */
shot(T.scored,T.matches,'#0a0608',r=>{
  /* الجون: إطار أمامي بمنظور، وإطار خلفي أصغر ناحية نقطة التلاشي، والشبكة بينهم */
  const VP=[540,800],S=.64,FX0=90,FX1=990,FT=545,FB=1215;
  const sd=d=>1/(1+d*(1/S-1)),L2=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],DP=(F,d)=>{const k=sd(d);return [VP[0]+(F[0]-VP[0])*k,VP[1]+(F[1]-VP[1])*k]};
  const FTL=[FX0,FT],FTR=[FX1,FT],FBL=[FX0,FB],FBR=[FX1,FB],BTL=DP(FTL,1),BTR=DP(FTR,1),BBL=DP(FBL,1),BBR=DP(FBR,1);
  const NU=16,NV=10,ND=6,IMP=[820,705],T0=12.78,ARR=T.scored+.1+.8;
  const s=svg(r,`<defs><linearGradient id="g7-turf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10261a" stop-opacity="0"/><stop offset=".2" stop-color="#10261a" stop-opacity=".88"/><stop offset="1" stop-color="#07120c" stop-opacity="1"/></linearGradient></defs>`);
  /* 1) أرض الملعب: نجيلة غامقة بشرايط قص بمنظور + خط المرمى + أرضية الجون */
  sv(s,'rect',{x:-60,y:900,width:1200,height:1100,fill:'url(#g7-turf)'});
  const gy=[1215,1292,1388,1505,1648,1822,2000];
  gy.slice(0,-1).forEach((y,i)=>{if(i%2===0)sv(s,'rect',{x:-60,y,width:1200,height:gy[i+1]-y,fill:'#fff','fill-opacity':.035})});
  sv(s,'path',{d:'M-60 1215H1140',stroke:'#fff','stroke-opacity':.42,'stroke-width':6});
  sv(s,'path',{d:`M${FX0} ${FB}H${FX1}L${BBR[0]} ${BBR[1]}H${BBL[0]}Z`,fill:'#000','fill-opacity':.38});
  [FX0,FX1].forEach(x=>sv(s,'ellipse',{cx:x,cy:FB+4,rx:34,ry:10,fill:'url(#rz-shadow)'}));
  const sh=groundShadow(s);
  /* أنبوبة معدنية بثلاث طبقات (غامق/فاتح/لمعة) للقطع المايلة */
  const tube=(a,b,w,o=1)=>{const g=sv(s,'g',{opacity:o});
    sv(g,'path',{d:`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`,stroke:'#58534a','stroke-width':w+3,'stroke-linecap':'round'});
    sv(g,'path',{d:`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`,stroke:'#cfc9bb','stroke-width':w,'stroke-linecap':'round'});
    sv(g,'path',{d:`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`,stroke:'#fffdf5','stroke-width':w*.32,'stroke-linecap':'round',transform:`translate(${-w*.18} ${-w*.22})`});return g};
  /* 2) الإطار الخلفي */
  tube(BBL,BBR,8,.85);tube(FBL,BBL,8,.85);tube(FBR,BBR,8,.85);tube(BTL,BBL,8,.9);tube(BTR,BBR,8,.9);tube(BTL,BTR,8,.95);
  /* 3) الشبكة: أربع أسطح (خلف/جنب شمال/جنب يمين/سقف) بتتحرك رؤوسها لما الكورة تخبط، وحوافها مثبتة في الإطار */
  const panel=(nu,nv,P,w,op)=>{const el=sv(s,'path',{fill:'none',stroke:IVORY,'stroke-width':w,'stroke-opacity':op,'stroke-linejoin':'round'});
    const B=[];for(let j=0;j<=nv;j++){const row=[];for(let i=0;i<=nu;i++)row.push(P(i/nu,j/nv));B.push(row)}
    return {el,upd(t){const tau=t-T0,G=B.map((row,j)=>row.map((p,i)=>{if(tau<0)return p;
        const u=i/nu,v=j/nv,e=Math.min(1,5*Math.min(u,1-u,v,1-v)),dx=p[0]-IMP[0],dy=p[1]-IMP[1],dist=Math.hypot(dx,dy);
        const a=46*e*Math.exp(-3.1*tau)*Math.min(1,tau/.07)*Math.exp(-dist*dist/(2*340*340))*Math.cos(tau*22-dist/85);
        return [p[0]-a*.9,p[1]+a*.32]}));
      let d='';G.forEach(row=>{d+='M'+row.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')});
      for(let i=0;i<=nu;i++)d+='M'+G.map(row=>row[i][0].toFixed(1)+' '+row[i][1].toFixed(1)).join('L');
      el.setAttribute('d',d);return G}}};
  const bkp=panel(NU,NV,(u,v)=>L2(L2(BTL,BTR,u),L2(BBL,BBR,u),v),1.3,.26);
  const gIn=sv(s,'g');                                    /* الكورة جوه الجون */
  const left=panel(ND,NV,(u,v)=>DP(L2(FTL,FBL,v),u),1.5,.3),right=panel(ND,NV,(u,v)=>DP(L2(FTR,FBR,v),u),1.5,.3),tpn=panel(NU,ND,(u,v)=>DP(L2(FTL,FTR,u),v),1.5,.36);
  /* 4) القوايم والعارضة الأسطوانية */
  tube(FTL,BTL,9);tube(FTR,BTR,9);
  const post=x=>{sv(s,'rect',{x:x-13,y:FT-13,width:26,height:FB-FT+13,rx:13,fill:'url(#rz-tubeH)'});sv(s,'rect',{x:x-13,y:FT,width:26,height:FB-FT,fill:'url(#rz-shadeY)','fill-opacity':.35});sv(s,'rect',{x:x-6,y:FT+14,width:3.5,height:FB-FT-40,rx:1.7,fill:'#fff','fill-opacity':.45})};
  post(FX0);post(FX1);
  sv(s,'rect',{x:FX0-13,y:FT-13,width:FX1-FX0+26,height:26,rx:13,fill:'url(#rz-tubeV)'});
  sv(s,'rect',{x:FX0-6,y:FT-8,width:FX1-FX0-12,height:3.5,rx:1.7,fill:'#fff','fill-opacity':.5});
  [FX0,FX1].forEach(x=>sv(s,'circle',{cx:x,cy:FT,r:13.5,fill:'url(#rz-orb)','fill-opacity':.55}));
  const gFront=sv(s,'g');                                  /* الكورة قبل ما تدخل */
  const burst=sv(s,'circle',{cx:540,cy:860,r:0,fill:'none',stroke:RED,'stroke-width':26});
  const bl=BALL3D(gFront,'#5fae55');let inside=false;
  const a=tx(r,'سجّل',260,120,`color:${RED}`);
  const n=tx(r,'0',650,380,`color:#fff;line-height:1.1;direction:ltr;text-shadow:0 12px 0 ${RED},0 20px 50px #000`);
  const g=tx(r,'هدف',1230,180,`color:${IVORY}`);
  return t=>{up(a,t,T.scored+.05,-50);const c=out(pr(t,12.45,1.05));n.textContent=Math.round(257*c);
    set(n,1,1+.16*Math.sin(Math.PI*pr(t,13.5,.35)));
    [bkp,left,right,tpn].forEach(q=>q.upd(t));
    /* الكورة: نفس مسار ونفس توقيت الأصل، بس بحجم بيصغر مع العمق وبتلف وليها ظل */
    const p=pr(t,T.scored+.1,.8),k=Math.max(0,t-ARR),tau=t-T0;
    let bx=lerp(1100,820,p),by=lerp(1700,700,p)-Math.sin(p*Math.PI)*180+5;const br=lerp(90,62,p);
    if(tau>0){const e=Math.exp(-3.1*tau)*Math.min(1,tau/.07)*Math.cos(tau*22),sag=18*(1-Math.exp(-4*k));bx-=e*46*.55*.9;by+=e*46*.55*.32+sag}
    const gyb=lerp(1790,1170,p),h=Math.max(0,gyb-by-br),ho=Math.min(1,h/520);
    bl.set(bx,by,br,p*7.5+k*1.2);
    sh.set(bx+h*.1,gyb,br*(1.05+h/700),br*(1.05+h/700)*.27,.7*(1-ho*.75));
    const ins=p>.93;if(ins!==inside){(ins?gIn:gFront).appendChild(bl.g);inside=ins}
    const h2=pr(t,13.5,.6);burst.setAttribute('r',h2*700);burst.style.opacity=h2>0?1-h2:0;
    pop(g,t,13.4,2)}});

