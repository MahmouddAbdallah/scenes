/* photos.js — كل صور المشهد 7 في مكان واحد (نفس فكرة مشهد 6).
   الصور مش منسوخة جوه الفولدر: بتتحمّل من ../assets/photos/ على الريبو، بنفس الأسماء اللي في scene07_images.json.
   file   = اسم الملف     dim = أبعاده الأصلية (بتتستخدم بس لو الملف مش موجود، علشان الشاشة تفضل بنفس الشكل)
   cap    = أقصى تكبير للصورة (الصغيرة مابتتكبّرش لحد ما تبوظ)
   tag    = السطر اللي بيتعرض جوه البرواز لو الصورة مش موجودة   emblem = الرسمة اللي معاه
   credit = سطر الحقوق الصغير تحت الشاشة. التفاصيل الكاملة في IMAGE_CREDITS.md
   كل صورة بتتعرض بنسبة أبعادها الأصلية من غير قص أو مط. */
'use strict';
const PHOTOS={
  crowd:{file:'juventus_crowd_reaction.jpg',dim:[850,550],tag:'JUVENTUS STADIUM · TURIN',emblem:'pitch',credit:'L’Équipe · copyright reserved (preview)'},
  carvajal:{file:'carvajal_cross_build_up_uefa.jpg',dim:[452,678],cap:1,tag:'DANI CARVAJAL',emblem:'ball',credit:'UEFA · copyright reserved (preview)'},
  kick:{file:'ronaldo_bicycle_kick_main.jpg',dim:[1200,800],tag:'THE OVERHEAD KICK',emblem:'ball',credit:'Boutique.so · rights unconfirmed (preview)'},
  net:{file:'ronaldo_bicycle_goal_net_angle.jpg',dim:[1440,810],tag:'INTO THE NET',emblem:'ball',credit:'The Irish Times · copyright reserved (preview)'},
  ovation:{file:'juventus_standing_ovation.jpg',dim:[1200,640],tag:'STANDING OVATION',emblem:'pitch',credit:'JOE.co.uk · copyright reserved (preview)'},
  celebration:{file:'ronaldo_real_madrid_celebration_2018.jpg',dim:[474,286],cap:1.8,tag:'REAL MADRID · 2018',emblem:'cup',credit:'Anadolu Agency · copyright reserved (preview)'},
  stats:{file:'ronaldo_ucl_15_goals_sixth_season.jpg',dim:[960,1200],tag:'2017/18 · 15 GOALS',emblem:'ball',credit:'@totalcristiano on X · unofficial graphic (preview)'},
  fifth:{file:'ronaldo_fifth_champions_league_title_kyiv.jpg',dim:[1200,900],tag:'KYIV · FIFTH TITLE',emblem:'cup',credit:'Business Insider · copyright reserved (preview)'},
  hundred:{file:'ronaldo_100_ucl_goals_real_madrid.jpg',dim:[820,468],tag:'100 UCL GOALS',emblem:'ball',credit:'Euronews · copyright reserved (preview)'},
  tunnel:{file:'ronaldo_kyiv_final_tunnel_walk.jpg',dim:[720,405],tag:'KYIV 2018',emblem:'pitch',credit:'Emisoras Unidas · copyright reserved (preview)'},
  farewell:{file:'ronaldo_kyiv_last_real_madrid_walk.jpg',dim:[1200,675],tag:'KYIV · MAY 2018',emblem:'pitch',credit:'VAVEL · copyright reserved (preview)'},
  juve:{file:'ronaldo_juventus_unveiling_2018.jpg',dim:[1080,1080],tag:'JUVENTUS · JULY 2018',emblem:'ball',credit:'Spotlight Nepal · source/licence to be confirmed (preview)'}
};
/* الملف المحلي بس (مفيش بدايل حرة للصور دي). لو ما اتحمّلش بيتعرض البرواز بالرسمة. */
for(const k in PHOTOS){const p=PHOTOS[k];p.srcs=['../assets/photos/'+p.file]}
function loadPhoto(key){const p=PHOTOS[key];return new Promise(res=>{let i=0,done=false,timer;const img=new Image();
  const next=()=>{clearTimeout(timer);if(done)return;if(i>=p.srcs.length){done=true;res();return}img.src=p.srcs[i++];timer=setTimeout(next,6000)};
  img.onload=()=>{clearTimeout(timer);done=true;p.img=img;res()};img.onerror=next;next()})}
