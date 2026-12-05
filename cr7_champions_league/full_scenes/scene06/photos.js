/* photos.js — كل صور المشهد 6 في مكان واحد.
   الملفات في assets/photos/ جنب الـ HTML (المشهد مكتفي بنفسه).
   file    = اسم الملف المحلي (الأول بيتجرّب)
   tag     = السطر الصغير على الشاشة بيعرّف الصورة (إنجليزي، من غير ترجمة)
   credit  = سطر الحقوق اللي بيظهر تحت الشاشة مع الصورة
   commons = اسم الملف على Wikimedia Commons (للصور الحرة بس) — بيتجرّب لو الملف المحلي مش موجود
   emblem  = الشكل اللي بيتعرض جوّه البرواز لو الصورة مش موجودة (الشاشة بتفضل كاملة، مش فاضية)
   الصورة بتتعرض بنسبة أبعادها الأصلية من غير قص أو مط — غيّر الملف بس، والمقاس بيتحسب لوحده.
   التفاصيل الكاملة للتراخيص في IMAGE_CREDITS.md */
'use strict';
const CF='https://commons.wikimedia.org/wiki/Special:FilePath/';
const PHOTOS={
  sanSiro:{file:'san-siro-milan.jpg',tag:'SAN SIRO · MILAN',emblem:'pitch',
    credit:'Prelvini · CC BY-SA 4.0 · Wikimedia Commons',commons:'Stadio Giuseppe Meazza 6.jpg'},
  penaltyWalk:{file:'final-2016-ronaldo-penalty-walk.jpg',tag:'MILAN · THE RUN-UP',emblem:'ball',
    credit:'Michael Campanella / Getty Images · rights-managed (preview copy)'},
  trophyLift:{file:'final-2016-ronaldo-trophy-lift.jpg',tag:'MILAN · 28 MAY 2016',emblem:'cup',
    credit:'Getty Images · rights-managed (photographer to be confirmed)'},
  cardiff:{file:'cardiff-national-stadium-2017.jpg',tag:'NATIONAL STADIUM OF WALES · CARDIFF',emblem:'pitch',
    credit:'MTrizzino · CC BY-SA 4.0 · Wikimedia Commons',commons:'UEFA Champions League Final Cardiff 2017 adjusted.jpg'},
  cardiffCelebration:{file:'final-2017-ronaldo-first-goal.jpg',tag:'CARDIFF · 3 JUNE 2017',emblem:'ball',
    credit:'Peter Powell / EPA · via The Guardian · permission required'},
  cardiffAerial:{file:'final-2017-ronaldo-second-goal.jpg',tag:'CARDIFF · 3 JUNE 2017',emblem:'ball',
    credit:'Getty Images / The Guardian gallery · rights-managed · permission required'},
  turin:{file:'turin-juventus-stadium.jpg',tag:'JUVENTUS STADIUM · TURIN',emblem:'pitch',
    credit:'Roberto Gearfil Lombardi · CC BY-SA 3.0 IT · Wikimedia Commons',commons:'Inside Juventus Stadium.jpg'}
};
/* ترتيب التحميل: الملف المحلي، وبعده Commons (للصور الحرة بس) */
for(const k in PHOTOS){const p=PHOTOS[k];p.srcs=['assets/photos/'+p.file].concat(p.commons?[CF+encodeURIComponent(p.commons)+'?width=1920']:[])}
function loadPhoto(key){const p=PHOTOS[key];return new Promise(res=>{let i=0,done=false,timer;const img=new Image();
  const next=()=>{clearTimeout(timer);if(done)return;if(i>=p.srcs.length){done=true;res();return}img.src=p.srcs[i++];timer=setTimeout(next,6000)};
  img.onload=()=>{clearTimeout(timer);done=true;p.img=img;res()};img.onerror=next;next()})}
