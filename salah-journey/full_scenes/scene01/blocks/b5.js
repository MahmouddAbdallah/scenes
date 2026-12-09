/* 5 · الدوري الإنجليزي مرتين */
/* كاس فضي معدني: جسم بتدرجات حادة (انعكاسات)، تاج، مقابض، وقاعدة مالاكيت. نقطة الأصل = منتصف أسفل القاعدة */
const TROPHY=()=>{
  const bowl='M-20 -128C-24 -160-78 -176-92 -250L-92 -312H92L92 -250C78 -176 24 -160 20 -128Z';
  const hd=(k)=>`M${86*k} -296C${150*k} -300 ${150*k} -214 ${80*k} -196`;
  const lay=(d,ws)=>ws.map(([w,c])=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`).join('');
  const W=[[17,'#262a31'],[13,'#8c939e'],[8,'#e2e6ec'],[2.6,'#fff']];
  const arch=(k,x0,x1)=>lay(`M${x0*k} -330C${x0*k} -368 ${x1*k} -378 0 -384`,[[13,'#262a31'],[9.5,'#9aa1ac'],[5,'#e8ebf0'],[1.6,'#fff']]);
  return `<g id="tp-body">
   <path d="M-96 -2Q-96 0-92 0H92Q96 0 96-2V-22H-96Z" fill="url(#rz-mal)"/><rect x="-96" y="-30" width="192" height="9" rx="2.5" fill="url(#rz-silver)"/>
   <path d="M-70 -30L-60 -78H60L70 -30Z" fill="url(#rz-mal)"/><path d="M-70 -30L-60 -78H60L70 -30Z" fill="url(#rz-shadeY)" fill-opacity=".5"/>
   <rect x="-66" y="-87" width="132" height="9" rx="2.5" fill="url(#rz-silver)"/>
   <path d="M-15 -87C-12 -100-14 -112-20 -128H20C14 -112 12 -100 15 -87Z" fill="url(#rz-silver)"/>
   <ellipse cx="0" cy="-104" rx="25" ry="9" fill="url(#rz-silver)"/><ellipse cx="0" cy="-107" rx="18" ry="3" fill="#fff" fill-opacity=".45"/>
   ${lay(hd(-1),W)}${lay(hd(1),W)}
   <path d="${bowl}" fill="url(#rz-silver)"/><path d="${bowl}" fill="url(#rz-shadeY)"/>
   <path d="M-89 -252Q0 -238 89 -252V-230Q0 -216 -89 -230Z" fill="#7c838e" fill-opacity=".8"/>
   <path d="M-86 -241Q0 -227 86 -241" fill="none" stroke="#2c3037" stroke-width="2.2" stroke-dasharray="1.5 6" stroke-linecap="round"/>
   <path d="M-54 -292C-62 -240-44 -192-14 -154" fill="none" stroke="#fff" stroke-width="7" stroke-opacity=".8" stroke-linecap="round"/>
   <path d="M60 -286C66 -250 56 -214 40 -186" fill="none" stroke="#fff" stroke-width="3" stroke-opacity=".45" stroke-linecap="round"/>
   <ellipse cx="0" cy="-312" rx="92" ry="15" fill="url(#rz-silver)"/><ellipse cx="0" cy="-311" rx="82" ry="11" fill="#14161a"/>
   <path d="M-78 -314Q0 -300 78 -314" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.6"/>
   <path d="M-66 -318Q0 -302 66 -318V-332Q0 -316 -66 -332Z" fill="url(#rz-silver)"/>
   ${arch(-1,66,22)}${arch(1,66,22)}${arch(-1,34,13)}${arch(1,34,13)}
   <circle cx="0" cy="-394" r="13" fill="url(#rz-orb)"/><circle cx="-4" cy="-398" r="3.2" fill="#fff"/>
  </g>`};
shot(T.league,T.ucl,`radial-gradient(circle at 50% 45%,#8d0b20,#1a0509 62%,#080405)`,r=>{
  const title=tx(r,'الدوري الإنجليزي',230,96);
  const n=tx(r,'0',420,400,`color:${IVORY};line-height:1.1;direction:ltr`);
  const bowlPath='M-20 -128C-24 -160-78 -176-92 -250L-92 -312H92L92 -250C78 -176 24 -160 20 -128Z';
  const mk=(x,id)=>`<g id="${id}"><g transform="translate(${x} 1245)">
    <ellipse cx="0" cy="2" rx="150" ry="20" fill="#fff" fill-opacity=".1"/><ellipse cx="0" cy="1" rx="112" ry="10" fill="url(#rz-shadow)"/>
    <g mask="url(#tp-ref)"><use href="#tp-body" transform="scale(1 -1)" opacity=".28"/></g>
    <use href="#tp-body"/><rect class="sw" x="-40" y="-330" width="46" height="250" fill="url(#rz-sheen)" clip-path="url(#tp-clip)" transform="translate(-300 0) skewX(-16)"/></g></g>`;
  const s=svg(r,`<defs>${TROPHY()}<clipPath id="tp-clip"><path d="${bowlPath}"/></clipPath>
    <linearGradient id="tp-rg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="110"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <mask id="tp-ref" maskUnits="userSpaceOnUse" x="-220" y="0" width="440" height="110"><rect x="-220" y="0" width="440" height="110" fill="url(#tp-rg)"/></mask></defs>`+mk(750,'c1')+mk(330,'c2'));
  const y1=tx(r,'2019–20',1290,56,'left:625px;width:250px;direction:ltr'),y2=tx(r,'2024–25',1290,56,'left:205px;width:250px;direction:ltr');
  const m=tx(r,'مرتين',1380,110,`color:${RED}`);
  return t=>{up(title,t,T.league+.05,-60);const k1=T.league+.45,k2=8.85;
    n.textContent=t<k1?0:t<k2?1:2;set(n,1,1+.3*(1-out(pr(t,t<k2?k1:k2,.3))));
    [[s.querySelector('#c1'),k1,y1],[s.querySelector('#c2'),k2,y2]].forEach(([c,at,y])=>{const p=pr(t,at,.4);c.setAttribute('transform',`translate(0 ${(1-back(p))*-260})`);c.style.opacity=clamp(p*3);up(y,t,at+.15,40);
      const q=pr(t,at+.35,1.1),w=c.querySelector('.sw');w.setAttribute('transform',`translate(${lerp(-110,170,q).toFixed(1)} 0) skewX(-16)`);w.style.opacity=q>0&&q<1?1:0});
    pop(m,t,k2,2)}});

