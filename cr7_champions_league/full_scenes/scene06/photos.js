/* صور المشهد السادس
   صور اللاعبين: حط الملف في assets/photos/ بنفس الاسم المكتوب هنا وهتظهر لوحدها بمقاسها الأصلي.
   صور الملاعب: لينكات Wikimedia Commons (محتاجة نت)، ولو حطيت ملف محلي بنفس الاسم هو اللي هيظهر. */
const COMMONS='https://commons.wikimedia.org/wiki/Special:FilePath/';
const local=n=>`assets/photos/${n}.jpg`;
/* خلفيات الملاعب: [من ثانية، لحد ثانية] */
const BACKDROPS=[
 {at:[4.44,13.14],tag:'SAN SIRO · MILANO',src:[local('san-siro'),COMMONS+'Stadio_San_Siro.jpg',COMMONS+'San_siro_stadium.jpg']},
 {at:[28.64,34.75],tag:'CARDIFF · 2017',src:[local('cardiff-stadium'),COMMONS+'UEFA_Champions_League_Final_Cardiff_2017.jpg',COMMONS+'Millennium_Stadium_inside.jpg']},
 {at:[56.89,99],tag:'JUVENTUS STADIUM · TORINO',src:[local('juventus-stadium'),COMMONS+'Inside_Juventus_Stadium.jpg',COMMONS+'Inside_Juventus_Stadium_(2).jpg']}
];
/* كروت صور اللحظات */
const CARDS=[
 {name:'milan',at:[7,9.5],tag:'FINAL · MILANO 2016'},
 {name:'penalty',at:[17.6,20.6],tag:'THE LAST KICK'},
 {name:'undecima',at:[25.2,28.5],tag:'LA UNDÉCIMA'},
 {name:'cardiff',at:[30.6,34.6],tag:'REAL MADRID × JUVENTUS'},
 {name:'goal1',at:[35.6,36.9],tag:'20’ · FIRST GOAL'},
 {name:'goal2',at:[39.4,40.6],tag:'64’ · SECOND GOAL'},
 {name:'celebration',at:[44.2,46.5],tag:'THREE SCORING FINALS'},
 {name:'turin',at:[58.4,99],tag:'TORINO · 2018'}
];
