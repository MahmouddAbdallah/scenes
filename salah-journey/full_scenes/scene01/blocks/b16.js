/* 16 · عيل صغير عنده 14 سنة */
shot(T.kid,T.dream,`linear-gradient(${ORANGE} 0,#ff9a3d 62%,#2a1407 62.1%,${WARM})`,r=>{
  const s=svg(r,'');
  const sh=groundShadow(s),bl=BALL3D(s,'#ff9a3d');
  const a=tx(r,'عيل صغير',250,140,`color:${WARM};text-shadow:none`);
  const n=tx(r,'14',430,430,'color:#fff;line-height:1.1;direction:ltr;text-shadow:0 14px 0 #8a3200');
  const l=tx(r,'سنة',1290,170,`color:${ORANGE}`);
  return t=>{pop(a,t,T.kid+.35,1.6);pop(n,t,30.95,2.4);pop(l,t,31.55,1.8);
    const d=t-T.kid,h=Math.abs(Math.sin(d*4.6))*180,x=lerp(160,540,out(pr(t,T.kid,1.1))),hn=h/180;
    bl.set(x,1105-h,85,d*3.4);
    sh.set(x+hn*16,1196,104*(1-.3*hn),20*(1-.3*hn),.85*(1-.55*hn))}});

