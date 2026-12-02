'use strict';
/* Scene 06 photo manifest.
   Local licensed replacements in assets/photos/ take priority over remote reference images.
   Remote references are for preview/editing; verify publication rights before using them publicly. */
const COMMONS='https://commons.wikimedia.org/wiki/Special:FilePath/';
const LOCAL=(name)=>['jpg','jpeg','png','webp'].map(ext=>`assets/photos/${name}.${ext}`);
const PHOTO=(tag,name,...remote)=>({tag,srcs:[...LOCAL(name),...remote.filter(Boolean)]});

const PHOTOS={
 open:PHOTO('CAN HE DO IT AGAIN?','milan-2016-hook',
  'https://static.sky.it/images/skysport/it/calcio/champions-league/finali-champions-squadre-stesso-paese/real_atletico_2016.jpg.transform/gallery-horizontal-tablet-2x/3780d40545257b3454cce19026eab25aef8d931b/img.jpg'),
 sansiro:PHOTO('SAN SIRO · MILANO 2016','san-siro-2016',
  'https://www.tudn.com/_next/image?q=75&url=https%3A%2F%2Fst1.uvnimg.com%2F03%2F6d%2Fcd73be25434ba63acac550bb6006%2FGettyImages-534986318.jpg&w=1280'),
 derby:PHOTO('REAL MADRID × ATLÉTICO','milan-derby',
  'https://img.asmedia.epimg.net/resizer/v2/QJXOYYG67JP2VBHJZE52TXX5T4.jpg?auth=319c132f7ae1400562562568ad75bb13263a3b06f2596d6b014f5e075235f6e9&width=1600'),
 shootout:PHOTO('PENALTY SHOOT-OUT · JUANFRAN HITS THE POST','shootout-juanfran',
  'https://img.asmedia.epimg.net/resizer/v2/JNMIS77IY5LONI7CBLIEBAY5ZM.jpg?auth=7c08a2e689b43eadeb522290e408064c6b05e0be525f52e33ec2904d951fc2c0&width=1600'),
 ready:PHOTO('ONE KICK TO WIN IT','ronaldo-penalty-setup',
  'https://static.sky.it/images/skysport/it/calcio/champions-league/finali-champions-squadre-stesso-paese/real_atletico_2016.jpg.transform/gallery-horizontal-tablet-2x/3780d40545257b3454cce19026eab25aef8d931b/img.jpg'),
 penalty:PHOTO('RONALDO · THE DECISIVE KICK','ronaldo-winning-penalty',
  'https://editorial.uefa.com/resources/022d-0e947e673fef-9563b19654f0-1000/cristiano_ronaldo_tucks_in_the_decisive_penalty_as_real_madrid_win_the_shoot-out_5-3.jpeg?purpose=inline'),
 undecima:PHOTO('LA UNDÉCIMA · MILANO 2016','la-undecima',
  'https://img.asmedia.epimg.net/resizer/v2/BIGNFOB3LBPPFGBLOOTEHKRSVI.jpg?auth=e77ab14524feb20898b4863b01a98ea1928137c85becb9c5f5be48b89380dec8&width=1600'),
 notdone:PHOTO('THE TROPHY · NOT DONE YET','real-madrid-title-celebration',
  'https://img.asmedia.epimg.net/resizer/v2/BKOB5TWYRZLDRHAKH4XSLA4DPI.jpg?auth=0ae84928fc9b94f06d21e849d9f218ff2dcd4223b4a0b66db1186eebcacb81a5&width=1600'),
 cardiff:PHOTO('CARDIFF · 3 JUNE 2017','cardiff-final',
  'https://static.dw.com/image/39109244_604.jpg'),
 juve:PHOTO('REAL MADRID × JUVENTUS · CARDIFF','cardiff-juventus',
  'https://cdn.mos.cms.futurecdn.net/xAoEVVGp2Q75nqBUDkrQye.jpg'),
 goal1:PHOTO('20’ · RONALDO OPENS THE SCORING','cardiff-goal-20',
  'https://editorial.uefa.com/resources/0250-0c5117c0071e-fd548f53d93a-1000/format/wide1/cristiano_ronaldo_revels_in_scoring_the_opening_goal_of_the_final_in_the_20th_minute_for_real_madrid.jpeg?imwidth=1600'),
 goal2:PHOTO('64’ · RONALDO’S SECOND GOAL','cardiff-goal-64',
  'https://cdn.mos.cms.futurecdn.net/xAoEVVGp2Q75nqBUDkrQye.jpg'),
 medals:PHOTO('THREE SCORING FINALS','three-scoring-finals',
  'https://media.footballwhispers.com/main/2024/05/ICONSPORT_030049_0022.jpg'),
 final08:PHOTO('MOSCOW · 2008','final-goal-2008',
  'https://media.footballwhispers.com/main/2024/05/ICONSPORT_030049_0022.jpg'),
 final14:PHOTO('LISBON · 2014','final-goal-2014',
  'https://www.footballgate.com/wp-content/uploads/2014/05/cristiano-ronaldo-scoring-the-4-1-champions-league-final-real-madrid-atletico.jpg'),
 final17:PHOTO('CARDIFF · 2017','final-goal-2017',
  'https://cdn.mos.cms.futurecdn.net/xAoEVVGp2Q75nqBUDkrQye.jpg'),
 trophy:PHOTO('FOUR EUROPEAN CROWNS','four-titles',
  'https://img.asmedia.epimg.net/resizer/v2/BKOB5TWYRZLDRHAKH4XSLA4DPI.jpg?auth=0ae84928fc9b94f06d21e849d9f218ff2dcd4223b4a0b66db1186eebcacb81a5&width=1600'),
 serious:PHOTO('BUT NEXT TIME…','next-time',
  'https://cdn.mos.cms.futurecdn.net/xAoEVVGp2Q75nqBUDkrQye.jpg'),
 fans:PHOTO('CARDIFF · THE CROWD','cardiff-crowd',
  'https://cdn.mos.cms.futurecdn.net/xAoEVVGp2Q75nqBUDkrQye.jpg'),
 turin:PHOTO('TORINO · 3 APRIL 2018 · THE OVATION','turin-applause',
  'https://legacymedia.sportsplatform.io/img/images/photos/003/733/634/hi-res-f180d2c6d877913e072ad4d68e82e43a_crop_north.jpg?1522831559=&h=2000&w=3800')
};
