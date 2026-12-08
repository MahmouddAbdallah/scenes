/* photos.js — صور المشهد 8. بتتحمّل من ../assets/photos/ بأسماء scene08_images.json.
   dim = الأبعاد التقريبية (بتتستخدم بس لو الملف مش موجود، علشان الشاشة تفضل بنفس الشكل). الصورة الحقيقية بتتعرض بأبعادها الأصلية من غير قص أو مط.
   tag/emblem = اللي بيتعرض جوه البرواز لو الصورة ناقصة. credit = سطر الحقوق الصغير. التفاصيل في IMAGE_CREDITS.md */
'use strict';
const PHOTOS={
  farewell:{file:'scene08_01_real_madrid_farewell.jpg',dim:[844,1000],tag:'REAL MADRID · KYIV 2018',emblem:'ball',credit:'Anton Zaitsev / soccer.ru · CC BY-SA 3.0'},
  present:{file:'scene08_02_juventus_presentation.jpg',dim:[1200,800],tag:'JUVENTUS · JULY 2018',emblem:'ball',credit:'Tuttosport · rights unconfirmed (preview)'},
  action:{file:'scene08_03_juventus_action_2019.jpg',dim:[1200,800],tag:'JUVENTUS · 2019',emblem:'ball',credit:'Anton Zaitsev / Soccer.ru · CC BY-SA 3.0'},
  hat:{file:'scene08_04_atletico_hat_trick_2019.jpg',dim:[1200,800],tag:'JUVENTUS 3–0 ATLÉTICO',emblem:'ball',credit:'Sport-Express · rights unconfirmed (preview)'},
  ajax:{file:'scene08_05_ajax_elimination_2019.jpg',dim:[1200,800],tag:'AJAX · APRIL 2019',emblem:'ball',credit:'Reuters via TUDN · rights reserved (preview)'},
  lyon:{file:'scene08_06_lyon_elimination_2020.jpg',dim:[1200,800],tag:'LYON · AUGUST 2020',emblem:'ball',credit:'Antonio Calanni / AP · rights reserved (preview)'},
  porto:{file:'scene08_07_porto_elimination_2021.jpg',dim:[1200,800],tag:'PORTO · MARCH 2021',emblem:'ball',credit:'Sports Illustrated · rights unconfirmed (preview)'},
  united:{file:'scene08_08_manchester_united_return.jpg',dim:[1200,800],tag:'OLD TRAFFORD · 2021',emblem:'ball',credit:'Wikimedia Commons · CC BY-SA 4.0 (see IMAGE_CREDITS.md)'},
  first:{file:'manchester_first_goal.jpg',dim:[612,429],cap:1.8,tag:'MANCHESTER UNITED · 2021',emblem:'ball',credit:'Tom Purslow / Manchester United via Getty Images · rights reserved (preview)'},
  record:{file:'scene08_10_uefa_140_goals_award.jpg',dim:[1200,630],tag:'UEFA · ALL-TIME TOP SCORER',emblem:'cup',credit:'Sportnieuws · rights unconfirmed (preview)'},
  five:{file:'scene08_11_five_champions_league_titles.jpg',dim:[1200,800],tag:'FIVE TITLES',emblem:'cup',credit:'FourFourTwo · rights unconfirmed (preview)'},
  stadium:{file:'scene08_12_empty_stadium_night.jpg',dim:[1200,800],tag:'NIGHT · EMPTY STADIUM',emblem:'pitch',credit:'Shutterstock via Sporting News · stock image (preview)'}
};
for(const k in PHOTOS){const p=PHOTOS[k];p.srcs=['../assets/photos/'+p.file]}
function loadPhoto(key){const p=PHOTOS[key];return new Promise(res=>{let i=0,done=false,timer;const img=new Image();
  const next=()=>{clearTimeout(timer);if(done)return;if(i>=p.srcs.length){done=true;res();return}img.src=p.srcs[i++];timer=setTimeout(next,6000)};
  img.onload=()=>{clearTimeout(timer);done=true;p.img=img;res()};img.onerror=next;next()})}
