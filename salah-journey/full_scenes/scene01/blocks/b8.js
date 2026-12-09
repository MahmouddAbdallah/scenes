/* 8 · 442 ماتش — 442 ملعب صغير (26 × 17) بيظهروا مع العداد */
shot(T.matches,T.after,`linear-gradient(#f4ecdc,#e6d8bd)`,r=>{
  const s=svg(r,`<defs><linearGradient id="p442sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <g id="p442"><rect width="26" height="18" rx="2.2" fill="#1c4f29"/><rect x=".7" y=".7" width="24.6" height="16.6" rx="1.6" fill="#2f8a3d"/>
    ${[1,3,5].map(k=>`<rect x="${(.7+k*4.1).toFixed(1)}" y=".7" width="4.1" height="16.6" fill="#3f9f4b"/>`).join('')}
    <path d="M2.2 2.2H23.8V15.8H2.2Z M13 2.2V15.8 M2.2 5.6H6.2V12.4H2.2 M23.8 5.6H19.8V12.4H23.8" fill="none" stroke="#f4f7ef" stroke-width=".7" stroke-linejoin="round"/>
    <circle cx="13" cy="9" r="2.4" fill="none" stroke="#f4f7ef" stroke-width=".7"/><circle cx="13" cy="9" r=".6" fill="#f4f7ef"/>
    <rect x=".7" y=".7" width="24.6" height="7" rx="1.6" fill="url(#p442sh)"/></g></defs>`);
  /* ظل خفيف تحت كل ملعب عشان يبان مرفوع شوية عن الورق */
  const U=[],X=i=>160+(25-i%26)*29.4,Y=i=>1030+Math.floor(i/26)*29;
  for(let i=0;i<442;i++){sv(s,'rect',{x:X(i)+1,y:Y(i)+2.4,width:26,height:18,rx:2.4,fill:'#3a2a10','fill-opacity':.16})}
  for(let i=0;i<442;i++)U.push(sv(s,'use',{href:'#p442',x:X(i),y:Y(i),opacity:.1}));
  /* وقت ظهور كل ملعب = اللحظة اللي العداد بيعدّي فيها رقمه */
  const TR=U.map((_,i)=>14.3+1.15*(1-Math.cbrt(1-(i+.5)/442))),ST=new Int8Array(442);
  const a=tx(r,'في',445,80,'color:#0a0608;text-shadow:none');
  const n=tx(r,'0',545,340,`color:${RED};line-height:1.1;direction:ltr;text-shadow:0 8px 0 #0a0608`);
  const m=tx(r,'ماتش',875,100,'color:#0a0608;text-shadow:none;line-height:1.3');
  return t=>{up(a,t,T.matches+.02,30);const c=pr(t,14.3,1.15),v=Math.round(442*out(c));n.textContent=v;set(n,1,1+.14*Math.sin(Math.PI*pr(t,15.42,.3)));
    U.forEach((q,i)=>{const age=t-TR[i];
      if(age<0){if(ST[i]!==0){ST[i]=0;q.removeAttribute('transform');q.setAttribute('opacity',.1)}}
      else if(age<.3){ST[i]=1;const k=1+.7*Math.pow(1-age/.3,2);q.setAttribute('opacity',clamp(.1+age/.12));q.setAttribute('transform',`translate(${X(i)+13} ${Y(i)+9}) scale(${k.toFixed(3)}) translate(${-X(i)-13} ${-Y(i)-9})`)}
      else if(ST[i]!==2){ST[i]=2;q.removeAttribute('transform');q.setAttribute('opacity',1)}});
    pop(m,t,15.4,1.8)}});

