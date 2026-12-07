# رحلة كريستيانو مع دوري الأبطال — المشاهد

الملف ده بيجمع شرح مشاهد 1 لـ 6.
المسارات اللي بتبدأ بـ `../` محسوبة من جوّه فولدر المشهد.

```
full_scenes/
├── Readme.md
├── assets/                     ← مشتركة
│   ├── photos/                 ← صور محلية اختيارية (بتتقدّم على النت)
│   ├── crests/
│   └── flags/flags.js          ← الأعلام (مشهد 4 و 5)
├── download_scene04_images.py
├── download_scene05_photos.py
├── download_scene06_photos.py
├── scene01/ … scene05/
└── scene06/
```

خطوط Cairo و Cormorant Garamond لسه في `scene05/assets/fonts/`، ومعاها `scene05/scene05-lib.js`، علشان مشهد 6 بيحمّلهم من هناك (يعني ماتمسحش فولدر scene05).

المحتويات: [مشهد 1](#scene01) · [مشهد 2](#scene02) · [مشهد 3](#scene03) · [مشهد 4](#scene04) · [مشهد 5](#scene05) · [مشهد 6](#scene06) · [مصادر الصور والرخص](#credits)

---

<a id="scene01"></a>

## مشهد 1

**SCENE 01 — بنفس نظام مشاهد Leo**

حط `scene01.html` مكان القديم في `cr7_champions_league/full_scenes/scene01/`.
الصوت `scene01.wav` زي ما هو، وهو اللي بيحرّك التوقيتات.

صور محلية (اختياري، بتتقدّم على النت): في `../assets/photos/`: `ronaldo-marseille-2009-goal.jpg` `ronaldo-madrid-2009-angle.jpg` `ronaldo-united-action.jpg` `ronaldo-united-nov-2008.jpg` `ronaldo-madrid-2015.jpg` `ronaldo-madrid-2016.jpg` `ronaldo-2018.jpg` `young-ronaldo.jpg`

| الثانية | الشاشة                      |
| ------: | --------------------------- |
|     0.0 | مرمى دهبي، كورة تدخل، 140   |
|     4.0 | 183 ملعب صغير               |
|     8.6 | صورة + CRISTIANO RONALDO    |
|    10.9 | صورة + #1 + ختم "صعب تتكرر" |
|    17.3 | حيطة الخمس كاسات            |
|    21.0 | جووول / CR7                 |
|    25.3 | من أول يوم؟ تتشطب           |
|    29.5 | الطريق للقمة                |
|    31.7 | رجوع بالزمن، العدّادات لصفر |
|    39.3 | الحكاية من أولها            |

التحكم: Enter تشغيل/إعادة · R رجوع · M كتم · F ملء الشاشة

---

<a id="scene02"></a>

## مشهد 2

**SCENE 02 — سبع وعشرين ماتش من غير هدف**

حط محتوى الفولدر مكان القديم في `cr7_champions_league/full_scenes/scene02/`.
`scene02.wav` زي ما هو من غير أي تعديل، وهو اللي بيحرّك التوقيتات.

صور محلية (اختياري، بتتقدّم على النت) في `../assets/photos/`:
`young-ronaldo.jpg` · `ronaldo-united-action.jpg` · `ronaldo-young-portrait.jpg` · `ronaldo-celtic-2008.jpg` · `moscow-2008-final.jpg`

#### الشاشات (التوقيتات في كائن `T`، متقاسة من الصوت)

| الثانية | الشاشة                                               |
| ------: | ---------------------------------------------------- |
|    0.00 | صورة البداية + عدّاد دهب بيلف لحد 000 (يقف عند 1.25) |
|    2.78 | ساعة رملية، ميدالية الصفر، ولوحة المواسم 2003 ← 2005 |
|    7.94 | لوحة 2003 بتتقلّب                                    |
|    9.46 | الصورة + CRISTIANO RONALDO                           |
|   11.20 | تيشيرت 7 + الكاس + شعار يونايتد (12.52)              |
|   14.84 | الحذاء الدهبي تحت القبة، وختم «لسه.» (16.60)         |
|   18.24 | الصورة + ميدالية «سريع» (19.45) و«مهارات» (20.35)    |
|   21.76 | ملعب مجسّم: مراوغة بين المدافعين وفلاشات جمهور       |
|   24.58 | المرمى: تلات تسديدات ضايعة                           |
|   27.90 | كورة مقفول عليها + عدّاد «رقم الماتش» بيلف           |
|   32.95 | 27                                                   |
|   34.70 | 26 ماتش بيتملّوا (35.80) والعدّاد صفر (37.20)        |
|   39.20 | أول هدف (39.80): يونايتد 7–1 روما                    |
|   41.55 | صورة 2008 + أعمدة دهب صاعدة                          |
|   43.92 | عملة بتتقلب من WINGER لـ FINISHER (45.55)            |
|   48.16 | خريطة أوروبا مجسّمة: من مانشستر لموسكو (50.46)       |
|   51.48 | صورة النهائي + 2008 (آخر كادر بيفضل ثابت)            |

التحكم: Enter تشغيل/إعادة · R رجوع · M كتم · F ملء الشاشة
رسائل الـ index: `CR7_START` · `CR7_MUTE` · `CR7_SCENE_ENDED` (مشهد `02`)

#### المعلومات اللي على الشاشة

- أول ماتش في دور المجموعات: 1 أكتوبر 2003 ضد شتوتجارت — https://www.champions-journal.com/500/ronaldo-re-united
- أول هدف بعد 26 ماتش، 10 أبريل 2007، يونايتد 7–1 روما (سجّل هدفين في الماتش ده) — https://strettynews.com/2024/04/10/17-years-since-cristiano-ronaldo-first-champions-league-goal/
- نهائي 2008: 21 مايو، ملعب لوجنيكي في موسكو — https://en.wikipedia.org/wiki/2008_UEFA_Champions_League_final
- الأعمدة الصاعدة رمزية، مش أرقام.
- الخريطة من بيانات Natural Earth، وبحدود الدول الحالية.
- شعارين يونايتد وروما منقولين من ملفات scene03 ومدمجين جوه الـ HTML.

#### 1) التعليق الصوتي — Expression Tags

[slow] [curiosity] العدّاد وصل لصفر... والغريب إنه فضل صفر فترة أطول مما تتخيل.

[short pause]

[storytelling] سنة 2003، كريستيانو رونالدو بدأ رحلته في دوري أبطال أوروبا مع مانشستر يونايتد.

[reflective] وقتها ماكانش الهداف المرعب اللي نعرفه النهارده... كان جناح شاب، سريع، ومليان مهارات، بيحب يراوغ ويمتع الجمهور، لكن التسجيل ماكانش قوته الأساسية.

[serious] والأغرب إن أول هدف ليه في البطولة اتأخر لحد الماتش رقم 27!

[short pause] [emphasis] تخيلوا... 26 ماتش، والعدّاد لسه واقف على صفر!

[awe] لكن السنين اللي جاية هتغيّر رونالدو تمامًا... وهتحوّله من جناح موهوب لهداف مرعب.

[short pause] [curiosity] وأول محطة كبيرة في طريقه للقمة... كانت في موسكو، سنة 2008.

#### 2) النص بدون تأثيرات — نسخة `index.html`

العدّاد وصل لصفر... والغريب إنه فضل صفر فترة أطول مما تتخيل. سنة 2003، كريستيانو رونالدو بدأ رحلته في دوري أبطال أوروبا مع مانشستر يونايتد. وقتها ماكانش الهداف المرعب اللي نعرفه النهارده... كان جناح شاب، سريع، ومليان مهارات، بيحب يراوغ ويمتع الجمهور، لكن التسجيل ماكانش قوته الأساسية. والأغرب إن أول هدف ليه في البطولة اتأخر لحد الماتش رقم 27! تخيلوا... 26 ماتش، والعدّاد لسه واقف على صفر! لكن السنين اللي جاية هتغيّر رونالدو تمامًا... وهتحوّله من جناح موهوب لهداف مرعب. وأول محطة كبيرة في طريقه للقمة... كانت في موسكو، سنة 2008.

#### 3) التوجيه الصوتي

- **البداية:** فضول واستغراب، مع تركيز واضح على كلمة «صفر» وعلى طول فترة الانتظار.
- **سنة 2003:** سرد هادئ كأننا بنفتح ألبوم صور أرشيفي.
- **وصف الجناح الشاب:** إعجاب خفيف وسرعة في الإيقاع، لكن من غير ما يتحول الصوت لحماس مبالغ فيه.
- **رقم 27:** تشديد واضح على الرقم، ثم وقفة قصيرة.
- **26 ماتش:** دهشة هادئة؛ سيب الرقم ياخد لحظته.
- **السنين اللي جاية:** ارفع النبرة تدريجيًا.
- **موسكو 2008:** اقفل الجملة بنبرة ترقّب، وسيب المشهد التالي يبدأ من نفس الإحساس.

#### الصور والرخص

الصور يتم تحميلها من Wikimedia Commons، مع بدائل محلية اختيارية داخل `../assets/photos/`. أضفت اسم المصوّر والرخصة داخل بيانات الصورة، وتظهر نسبة الصورة الحالية أسفل الكادر.

| الملف                                         | الاستخدام                                                    | صاحب الصورة / الرخصة     |
| --------------------------------------------- | ------------------------------------------------------------ | ------------------------ |
| `Cristiano_Ronaldo.jpg`                       | رونالدو مع مانشستر يونايتد، 2006                             | AtilaTheHun · CC BY 2.0  |
| `Ronaldo_-_Manchester_United_vs_Chelsea.jpg`  | لقطة لعب مع يونايتد، 29 أبريل 2006                           | Ray Booysen · CC BY 2.0  |
| `C_ronaldo_cropped.png`                       | بورتريه أرشيفي                                               | Ray Booysen · CC BY 2.0  |
| `Cristiano_Ronaldo_-_Celtic_2008.jpg`         | يونايتد ضد سيلتيك، 21 أكتوبر 2008                            | Gordon Flood · CC BY 2.0 |
| `2008_Champions_League_final_second_half.jpg` | هجمة لمانشستر يونايتد في نهائي موسكو ضد تشيلسي، 21 مايو 2008 | nathan17 · CC BY 2.0     |

روابط صفحات الصور:

- https://commons.wikimedia.org/wiki/File:Cristiano_Ronaldo.jpg
- https://commons.wikimedia.org/wiki/File:Ronaldo_-_Manchester_United_vs_Chelsea.jpg
- https://commons.wikimedia.org/wiki/File:C_ronaldo_cropped.png
- https://commons.wikimedia.org/wiki/File:Cristiano_Ronaldo_-_Celtic_2008.jpg
- https://commons.wikimedia.org/wiki/File:2008_Champions_League_final_second_half.jpg

**ملاحظة تاريخية:** «27 مباراة» تخص مباريات دوري الأبطال من مرحلة البطولة نفسها، ولا تشمل التصفيات. أول هدف له في هذه المرحلة كان أمام روما يوم 10 أبريل 2007، وسجّل هدفين في فوز مانشستر يونايتد 7–1.

---

<a id="scene03"></a>

## مشهد 3

**SCENE 03 — موسكو… وبعدها روما (إعادة تصميم بنفس نظام scene01 / scene02)**

الملفات: `scene03.html` (كل الكود جوّاه، زي scene02) + `scene03.wav` + `../assets/crests/`.
الصوت زي ما هو من غير أي تعديل، وهو الساعة الرئيسية للحركة. `scene03-fx.js` و `INSTALL.txt` القدام اتدمجوا في الـHTML ومبقوش لازمين.

صور محلية (اختياري، بتتقدّم على النت) في `../assets/photos/`:
`moscow-2008-final.jpg` · `s3-stadium.jpg` · `s3-celebration.jpg` · `s3-header.jpg` · `s3-penalty-setup.jpg` · `s3-penalty-ronaldo.jpg` · `s3-trophy-2008.jpg` · `s3-rome-action.jpg` · `s3-rome-medals.jpg` · `s3-rome-defeat.jpg` · `ronaldo-united-nov-2008.jpg` · `s3-madrid.jpg`
(لو مش موجودة بتتحمّل من نفس الروابط القديمة. كل صورة بنسبة أبعادها الأصلية من غير قص أو مط.)
الشعارات من `../assets/crests/` زي ما هي، متحطة على ميداليات دهب.

#### الشاشات (التوقيتات في كائن `T`، متقاسة من الصوت)

| الثانية | الشاشة                                                                                   |
| ------: | ---------------------------------------------------------------------------------------- |
|    0.00 | نفس آخر كادر في scene02 (صورة موسكو + 2008) ← «موسكو» تدخل جنب الرقم، نبضة عند 1.40      |
|    3.43 | شاشة قلب دهب بخط نبض بيسرّع (نهائي كله أعصاب) + صورة الملعب                              |
|    6.03 | الصورة + CRISTIANO RONALDO، وعند 7.50 ميدالية 42 هدف في الموسم (عدّاد + 42 جوهرة بتنوّر) |
|    9.25 | إكليل غار + ميدالية 8 + 8 كور دهب بتنزل على الرف (هدّاف البطولة)                         |
|   13.08 | شعار يونايتد (13.08) وشعار تشيلسي (14.10) على قواعد دهب + VS                             |
|   16.35 | المرمى: الكورة بتطير للرأسية، 26′ عند 17.25 + صورة الرأسية                               |
|   18.53 | ساعة إيقاف دهب بتجري لـ120 دقيقة، السكور 1–1، رونالدو 26′ ولامبارد 45′                   |
|   20.83 | نقطة الجزاء والكورة والمرمى + صورة الركلات                                               |
|   23.33 | قفاز دهب يصدّ الكورة (24.30) + ختم MISSED + صورة ركلة رونالدو                            |
|   26.03 | لوحة الركلات الـ14 كلها (دهب = دخلت، X أحمر = ضاعت) وعدّاد النتيجة بيتحدّث               |
|   29.62 | الركلة الأخيرة: القفاز يصدّ (31.20)، 6 – 5، كونفيتي + صورة الكأس                         |
|   32.40 | الكأس تنزل على القاعدة (33.90)، 2008                                                     |
|   36.90 | عدّاد 2008 ← 2009 + صورة روما                                                            |
|   40.20 | كوليزيوم دهب بيتبني دور دور، شعار روما، وعند 43.38 الإضاءة تبرد (نهاية مختلفة)           |
|   45.48 | شعار برشلونة + عدّادين 2 – 0 (46.40) + إيتو 10′ وميسي 70′ + الصورة                       |
|   48.05 | ختم LOST ← الكأس تطلع (49.40) ← تقع والقاعدة تتشرّخ (50.90) + الصورة                     |
|   52.75 | علامة استفهام دهب داخل ميدالية + الصورة                                                  |
|   56.73 | لافتة طريق: MANCHESTER ناحية، وعلامة استفهام ناحية تانية                                 |
|   60.30 | شعار يونايتد على القاعدة، بيتنزع (61.45)، ومسح ضوء من الأحمر للأبيض (61.90)              |
|   62.55 | شعار ريال مدريد + صورة + 2009 (63.20)، وآخر كادر بيفضل ثابت للمشهد 4                     |

التحكم: Enter تشغيل/إعادة · R رجوع · M كتم · F ملء الشاشة
رسالة الـ index: `CR7_SCENE_ENDED` (مشهد `03`)

#### المعلومات اللي على الشاشة (اتراجعت)

- نهائي 2008: 21 مايو 2008، ملعب لوجنيكي، موسكو — يونايتد 1–1 تشيلسي بعد الوقت الإضافي، وركلات الترجيح 6–5 ليونايتد.
- رونالدو سجّل بالرأس في الدقيقة 26، ولامبارد عادل في الدقيقة 45.
- ترتيب الركلات الـ14 متطابق مع التقرير الرسمي: يونايتد (تيفيز، كاريك، **رونالدو ضاعت**، هارجريفز، ناني، أندرسون، جيجز) وتشيلسي (باليك، بيليتي، لامبارد، كول، **تيري ضاعت**، كالو، **أنيلكا صدّها فان دير سار**).
- رونالدو هدّاف دوري الأبطال 2007/08 بـ8 أهداف، و42 هدف في كل المسابقات في الموسم.
- المباراة كانت أول نهائي إنجليزي بالكامل، وكأس 2008 هو التالت ليونايتد (1968، 1999، 2008) وأول واحد لرونالدو.
- نهائي روما: 27 مايو 2009، ستاديو أوليمبيكو — برشلونة 2–0 يونايتد (إيتو 10′، ميسي 70′).

المصادر: UEFA.com (تقرير النهائي + إحصائيات الموسم) · ESPN (تفاصيل المباراة والركلات) · Wikipedia (النهائيين).

#### اللي اتصلّح عن النسخة القديمة

1. `scene03-fx.js` كان كاتب هدف لامبارد **45+1′**؛ تقرير UEFA الرسمي مسجّله **45′**، فكتبتها 45′.
2. اللافتة «أول لقب أوروبي» جنب كأس 2008 كانت مضلّلة (يونايتد كسب أوروبا قبل كده سنة 1968 و1999). دلوقتي مكتوب «His first Champions League trophy» لرونالدو، و«third European Cup» ليونايتد.
3. آخر كادر في scene02 دلوقتي صورة موسكو + 2008 من غير دبوس، فالمشهد بيبدأ من نفس الكادر بالظبط.
4. أعلام الدول اتشالت علشان الشاشات تفضل من غير زحمة.

#### الصور والرخص

نفس الصور والمصادر القديمة (أسماء المصوّرين في سطر الـcredit تحت). الصور مش متضمّنة في الـzip، بتتحمّل من النت أو حطّها في `../assets/photos/` بالأسماء اللي فوق.

### ملاحظة تركيب قديمة (من INSTALL.txt)

محفوظة للتاريخ بس: `scene03-fx.js` اتدمج بعدها جوّه الـ HTML (شوف فوق).

> فك الـ zip فوق الريبو (نفس المسارات) وخلاص:
> cr7_champions_league/full_scenes/scene03/scene03.html (معدّل — فيه سطر تحميل scene03-fx.js)
> cr7_champions_league/full_scenes/scene03/scene03-fx.js (الإضافات الجديدة)
> الصوت والتوقيتات ما اتغيروش.

---

<a id="scene04"></a>

## مشهد 4

**SCENE 04 — الحيطة | 2010–2013 (إعادة تصميم بنظام scene01 / 02 / 03)**

الملفات: `scene04.html` + `scene04.js` (الشاشات) + `scene04-lib.js` (الخامات، من scene03) + `../assets/flags/flags.js` + `scene04.wav` + `../assets/`.
بدّل فولدر scene04 القديم كله. `scene04-anim.js` و `scene04-fx.js` و `README.txt` القدام مبقوش لازمين.
الصوت زي ما هو، وهو الساعة الرئيسية.

#### الشاشات (التوقيتات في كائن `T`، متقاسة من الصوت)

| الثانية | الشاشة                                                             |
| ------: | ------------------------------------------------------------------ |
|    0.00 | صورة الوصول + شعار ريال بيلف + علم إسبانيا والبرتغال + 2009        |
|    5.26 | الكاس، وبوابة دهب بتنزل تقفل عليها                                 |
|    8.76 | صورة ليون + علم فرنسا + 2010                                       |
|   10.80 | كارت النتيجة 1–1، المجموع 1–2، ختم OUT                             |
|   13.08 | «أصعب السنين»: صورة + 2011 / 2012 / 2013                           |
|   16.70 | حيطة طوب دهب + 3 ميداليات سنين + أعلام                             |
|   23.34 | برشلونة: المجموع 1–3                                               |
|   24.80 | بايرن: المجموع 3–3                                                 |
|   26.70 | ركلات الترجيح 1–3 + قفاز بيصد                                      |
|   28.40 | دورتموند: المجموع 3–4                                              |
|   30.74 | 3 كروت EXIT                                                        |
|   32.02 | الكاس بتبعد والكورة بتقع من على السلم                              |
|   34.70 | كور بتدخل المرمى ورا بعض                                           |
|   38.58 | إكليل + عدّاد 12 (يوصل عند 41.10) + 12 كورة                        |
|   41.65 | أعمدة عملات: رونالدو 12 · ليفاندوفسكي 10                           |
|   43.55 | عدّاد 50 + صورة الهدف رقم 50                                       |
|   45.92 | أهداف كل موسم في مدريد 7 · 6 · 10 · 12، والإجمالي من 15 لـ 50      |
|   50.70 | 3 محاولات بتخبط في درع حوالين الكاس                                |
|   52.98 | ساعة رملية                                                         |
|   55.26 | عدّاد السنة 2013 ← 2014                                            |
|   58.12 | الحيطة بتتبني، الكورة بتكسرها (60.55)، الكاس + علم البرتغال + 2014 |

التحكم: Enter تشغيل/إعادة · R رجوع · M كتم · F ملء الشاشة
رسائل الـ index: `CR7_START` · `CR7_MUTE` · `CR7_SCENE_ENDED` (مشهد `04`)

#### الشعارات

- ريال مدريد وبرشلونة: ملفات `../assets/crests/` زي ما هي.
- ليون وبايرن ودورتموند: **مفيش ملفات ليهم في الريبو**، فالميدالية بتعرض اسم النادي بس. حط
  `lyon.png` · `bayern-munich.png` · `borussia-dortmund.png` في `../assets/crests/` وهيظهروا لوحدهم.

#### الصور

`python download_scene04_images.py` (من فولدر `full_scenes`) بيحطها في `assets/photos/`. من غيره الصفحة بتحمّلها من النت.
كل صورة بنسبة أبعادها من غير قص أو مط. الحقوق في قسم «مصادر الصور والرخص» تحت (صور Guardian محمية، استأذن قبل النشر).

#### المعلومات اللي على الشاشة

- ليون، دور الـ16: 1–1 في مدريد يوم 10 مارس 2010 (رونالدو 6′، بيانيتش 75′)، والمجموع 2–1 لليون.
- نصف النهائي: 2011 برشلونة (المجموع 3–1) · 2012 بايرن (3–3، ركلات 3–1) · 2013 دورتموند (4–3).
- 2012/13: رونالدو 12 هدف، بفارق هدفين عن ليفاندوفسكي.
- أهداف رونالدو: 15 مع يونايتد، وبعدين 7 · 6 · 10 · 12 مع مدريد = 50 بنهاية 2012/13 (من غير الأدوار التمهيدية).

المصادر:

- https://www.espn.co.uk/football/report/_/gameId/285592
- https://africa.espn.com/football/report/_/gameId/340833
- https://www.uefa.com/uefachampionsleague/news/0252-0cdc68c5ee7f-854c7d82fcc8-1000--record-breaking-ronaldo-takes-scoring-honours
- https://www.ronaldostats.site/en/champions-league (توزيع الأهداف على المواسم، موقع غير رسمي)

#### اللي اتغيّر في المعلومات عن النسخة القديمة

- **«50+» بقت «50»:** بنهاية 2012/13 كان رصيده 50 بالظبط (51 لو حسبنا الأدوار التمهيدية)، وهدف دورتموند يوم 24 أبريل 2013 هو الخمسين.
  الصوت بيقول «وعدّى حاجز الـ50»، ودي مش دقيقة بالظبط.

### ملاحظة تركيب قديمة (من README.txt)

محفوظة للتاريخ بس: الشرح اللي فوق (SCENE04.md) أحدث منها.

> حط الملفات دي في فولدر scene04 وبدّل القديم:
> scene04.html (اتعدّل سطر واحد: بيحمّل scene04-anim.js)
> scene04-anim.js (جديد: الأنيميشنز والأعلام والعدّادات)
> SCENE04.md (شرح التحديث)
> scene04-fx.js والصور (assets) و scene04.wav فاضلين زي ما هم — الصوت والتوقيتات ما اتلمسوش.

---

<a id="scene05"></a>

## مشهد 5

**SCENE 05 — لشبونة… الديسيما | 2013–14 (إعادة تصميم بنظام scene01 – 04)**

الملفات: `scene05.html` + `scene05-anim.js` (الشاشات والتشغيل) + `scene05-teams.js` (الشعارات وكروت النتايج)

- `scene05-lib.js` (الخامات، من scene04) + `../assets/flags/flags.js` + `scene05.wav` + `../assets/` + `assets/fonts/`.
  بدّل فولدر scene05 القديم كله. الصوت زي ما هو، وهو الساعة الرئيسية. مفيش ترجمة على الشاشة.

#### الشاشات (التوقيتات في كائن `T`)

| الثانية | الشاشة                                              |
| ------: | --------------------------------------------------- |
|    0.00 | مرمى دهب والكور بتدخل ورا بعض ← THE ATTACK          |
|    5.43 | صورة + عدّاد السنة 2013 ← 2014 + علم البرتغال       |
|    7.87 | صورة + لوح دهب: 7 والاسم بيتحفر                     |
|   13.40 | عدّاد 17 + 17 كورة + 11 ملعب                        |
|   17.13 | صورة + 17 تحت قبة زجاج بقفل                         |
|   21.95 | كارت ذهاب شالكه 1–6 بالهدافين                       |
|   24.70 | كارت إياب شالكه 3–1                                 |
|   28.03 | الـ11 ماتش بأهداف رونالدو في كل واحد، وماتش بايرن 0 |
|   31.09 | كارت ذهاب بايرن 1–0                                 |
|   33.25 | كارت إياب بايرن 0–4                                 |
|   35.46 | ملعب النور                                          |
|   39.41 | جودين 36′ · 0–1                                     |
|   41.31 | ساعة بتجري من 80 لـ 90+3                            |
|   43.70 | راموس 90+3′ · 1–1                                   |
|   46.20 | بيل 110′ · 2–1 (صورة الهدف وبعدها الاحتفال 47.18)   |
|   48.20 | مارسيلو 118′ · 3–1                                  |
|   50.83 | ركلة رونالدو 120′ · 4–1                             |
|   52.87 | كارت النهائي كامل بالهدافين                         |
|   54.84 | 10 كاسات                                            |
|   56.76 | صورة الكأس + LA DÉCIMA                              |
|   58.59 | عدّاد 50 ← 67                                       |
|   62.85 | عدّاد السنين 2002 ← 2014 (12 سنة)                   |
|   67.11 | صورة + الكأس وعلامة استفهام                         |
|   70.96 | 2014 ← 2016 · MILANO                                |

التوقيتات متقاسة من وقفات `scene05.wav` ومن توقيتات النسخة السابقة. توقيتات أهداف النهائي جوّه الجملة
(43.70 · 46.20 · 47.18 · 48.20) منقولة من النسخة السابقة، فراجعها بالسمع.

#### التحكم

Enter تشغيل/إعادة · R رجوع · M كتم · F ملء الشاشة
رسائل الـ index: `CR7_START` · `CR7_MUTE` · `CR7_SCENE_ENDED` (مشهد `05`)

#### الصور

`python download_scene05_photos.py` (من فولدر `full_scenes`) بيحطها في `assets/photos/` (نفس الأسماء القديمة). من غيره الصفحة بتحمّلها من النت.
كل صورة بنسبة أبعادها من غير قص أو مط. الحقوق في قسم «مصادر الصور والرخص» تحت.
ملحوظة: `la-decima-casillas-cup.jpg` و `la-decima-cup-close.jpg` بينزلوا من نفس الرابط، يعني نفس الصورة.

#### الشعارات

- ريال مدريد: `../assets/crests/real-madrid.png` زي ما هو.
- شالكه وبايرن وأتلتيكو: نفس رموز SVG بتاعة النسخة السابقة من غير تغيير (رسومات تقريبية، مش الشعارات الرسمية).
  لو حطيت `schalke-04.png` · `bayern-munich.png` · `atletico-madrid.png` في `../assets/crests/` بيحلّوا محلها.
  من غيرهم هتلاقي في الـ console تلات رسايل `ERR_FILE_NOT_FOUND` للملفات دي، ودي متوقعة.

#### الخطوط

Cormorant Garamond و Cairo محليين في `assets/fonts/` (رخصة OFL).

#### المعلومات والمصادر

اللي اتغيّر عن النسخة القديمة: علامة × في مسار بايرن كانت في آخر الـ11 ماتش، والصح إن ذهاب بايرن هو الماتش رقم 9 من ماتشاته.
هدف راموس بقى مكتوب 90+3′ بدل 93′.

- ذهاب شالكه 26/2/2014: 1–6 — https://datencenter.dfb.de/en/data-center/champions-league/2013-2014/round-of-sixteen/fc-schalke-04-real-madrid-1813264
- إياب شالكه 18/3/2014: 3–1 — https://www.espn.com/soccer/report/_/gameId/383632
- ذهاب بايرن 23/4/2014: 1–0 — https://www.espn.com/soccer/report/_/gameId/391815
- إياب بايرن 29/4/2014: 0–4 — https://dfb.de/en/data-center/champions-league/2013-2014/2/2209052
- النهائي 24/5/2014: 4–1 بعد الوقت الإضافي — https://africa.espn.com/football/report/_/gameId/392450
- 67 هدف: 66 بعد إياب بايرن + هدف النهائي — https://www.si.com/soccer/2014/04/29/cristiano-ronaldo-champions-league-record-real-madrid-celebration
- توزيع الأهداف على الماتشات — https://www.uefa.com/uefachampionsleague/news/0250-0c51075c534f-0eadb76fa6cf-1000--ronaldo-sets-new-european-cup-goal-record/
  و https://uefa.com/uefachampionsleague/news/025a-0ea7afff94fb-bde8be084a86-1000--road-to-the-final-madrid
  و https://www.sportsmole.co.uk/football/real-madrid/champions-league/match-analysis/match-analysis-copenhagen-0-2-real-madrid_123483.html
- الرقم القياسي 17 لسه قائم بعد موسم 2025/26 (أقرب واحد مبابي 15) — https://bolavip.com/en/soccer/ronaldos-champions-league-record-still-safe-as-mbappe-finishes-2025-26-ucl-with-15-goals

---

<a id="scene06"></a>

## مشهد 6

**SCENE 06 — ميلانو وكارديف | 2016–17 (64.70 ث)**

الملفات: `scene06.html` + `scene06-anim.js` (الشاشات والتوقيتات) + `scene06-teams.js` (الشعارات وكروت النتايج) + `scene06.wav` (ما اتلمسش).
بيحمّل من برّه الفولدر: `../scene05/scene05-lib.js` (الخامات) و `../scene05/assets/fonts/` (الخطوط) و `../assets/flags/flags.js` و `../assets/crests/` و `../assets/photos/`.
التحكم: Enter ابدأ/إعادة · R ريسِت · M كتم · F ملء الشاشة. في آخر الصوت بيبعت `CR7_SCENE_ENDED` (مشهد `06`) للـ index. مفيش ترجمة على الشاشة.

#### الشاشات (التوقيتات في كائن `T`، متقاسة من وقفات `scene06.wav`)

| الثانية | الشاشة                                                             |
| ------: | ------------------------------------------------------------------ |
|    0.00 | 10 كاسات + الحادية عشرة فاضية "؟" (من 1.22)                        |
|    5.42 | صورة سان سيرو + عدّاد 2016 + 28 MAY + علم إيطاليا (MILANO من 7.32) |
|    8.32 | ريال × أتلتيكو + لوحتا 2014 · 2016 (II من 11.50)                   |
|   14.38 | مرمى + 1–1                                                         |
|   16.66 | سلّم الركلات: ريال ✓✓✓✓ — أتلتيكو ✓✓✓✗ والخامسة مستنية             |
|   23.68 | 5–3                                                                |
|   25.70 | صورة الكأس + 10 ← 11                                               |
|   29.32 | عدّاد 2016 ← 2017                                                  |
|   32.36 | صورة كارديف + CARDIFF · 3 JUNE 2017                                |
|   34.26 | يوفنتوس × ريال (VS من 35.90)                                       |
|   38.00 | مرمى + 2                                                           |
|   40.28 | كارت 4–1 بالهدافين                                                 |
|   44.58 | نجمة ثم 3 لوحات: 2008 · 2014 · 2017 (من 46.68)                     |
|   50.68 | كأسين 2016 · 2017                                                  |
|   52.30 | عدّاد 67 ← 105                                                     |
|   55.06 | عدّاد 2017 ← 2018 (APRIL من 58.02)                                 |
|   58.96 | صورة استاد يوفنتوس + تورينو + موجات                                |

قياس الوقفات من الـ wav طابق كل التوقيتات دي. الصور ليها دخول مختلف لكل واحدة (ستارة، قزحية، سقوط، صعود، قلب، قطري، شيش) مربوط ببداية الجملة.

#### الصور

الترتيب: `../assets/photos/<الاسم>` الأول، وبعدها رابط المصدر الخارجي للصورة. صور Commons الأربع بتتحمّل من Wikimedia، ولقطات المباريات المحمية بتتحمّل من روابطها المرجعية كمعاينة؛ احفظ النسخ عالية الدقة محليًا فقط بعد الحصول على الترخيص. كل صورة بنسبة أبعادها من غير قص أو مط. لو المصدر الخارجي ما استجابش، حط النسخة المرخّصة في `assets/photos/` بالاسم المكتوب.

| الملف المحلي                          | الشاشة | الملف على Commons                                                                                                                                                                                 | الترخيص                                              |
| ------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `san-siro-milan.jpg`                  | 5.42   | Stadio Giuseppe Meazza 6.jpg — Prelvini                                                                                                                                                           | CC BY-SA 4.0                                         |
| `final-2016-real-madrid-trophy.jpg`   | 25.70  | Sergio Ramos desde el balcón de la Presidencia de la Comunidad de Madrid con la Úndecima Copa de Europa.jpg — Cristina Cifuentes / D. Sinova (Comunidad de Madrid)                                | CC BY 2.0                                            |
| `cardiff-national-stadium-2017.jpg`   | 32.36  | UEFA Champions League Final Cardiff 2017 adjusted.jpg — MTrizzino (اسم المؤلف من سجل الرفع، راجعه في صفحة الملف)                                                                                  | CC BY-SA 4.0                                         |
| `turin-juventus-stadium.jpg`          | 58.96  | Inside Juventus Stadium.jpg — Roberto Gearfil Lombardi                                                                                                                                            | CC BY-SA 3.0 IT                                      |
| `final-2016-ronaldo-penalty-walk.jpg` | 16.66  | [Getty #535187584](https://www.gettyimages.no/detail/news-photo/cristiano-ronaldo-of-real-madrid-prepares-to-take-his-news-photo/535187584) — Michael Campanella                                  | Rights-managed · permission required                 |
| `final-2016-ronaldo-penalty-goal.jpg` | 23.68  | [Getty #537561146](https://www.gettyimages.ie/detail/news-photo/cristiano-ronaldo-of-real-madrid-scores-the-winning-penalty-news-photo/537561146) — VI-Images                                     | Rights-managed · permission required                 |
| `final-2017-ronaldo-first-goal.jpg`   | 40.28  | [The Guardian gallery](https://www.theguardian.com/football/gallery/2017/jun/04/juventus-real-madrid-champions-league-final-in-pictures) — Peter Powell / EPA (Ronaldo celebrates the 20′ opener) | Copyrighted editorial photo · permission required    |
| `final-2017-ronaldo-second-goal.jpg`  | 42.68  | [The Guardian gallery](https://www.theguardian.com/football/gallery/2017/jun/04/juventus-real-madrid-champions-league-final-in-pictures) — Matthias Hangst / Getty Images (Ronaldo's 64′ goal)    | Rights-managed editorial photo · permission required |

صورة الكأس من استقبال الفريق في بويرتا ديل سول يوم 29/5/2016 (تاني يوم النهائي)، مش من الملعب، وده مكتوب في الكابشن. صورة كارديف هي حفل الافتتاح جوه الاستاد. الأربع صفحات اتراجعت من نتايج بحث Commons ومن غير ما أقدر أفتح الصور نفسها عندي.
سطر الحقوق بيظهر تحت الشاشة مع كل صورة (الـ BY و BY-SA محتاجين نسب).

#### الشعارات والأعلام

- ريال مدريد وأتلتيكو: `../assets/crests/real-madrid.png` و `atletico.png` زي ما هم (شعار أتلتيكو اللي في الملف هو الحالي من 2017، مش اللي كان ساعة النهائيين).
- يوفنتوس: مفيش ملف، فمرسوم SVG تقريبي (مش الرسمي).
- الأعلام: `../assets/flags/flags.js`، وعلم إيطاليا (مش موجود فيه) مضاف في `scene06-teams.js` بألوان العلم الرسمية.

#### المعلومات والمصادر (اتراجعت)

- نهائي ميلانو 28/5/2016، سان سيرو: 1–1 بعد الوقت الإضافي، راموس 15′ وكاراسكو 79′، ركلات 5–3 (فاسكيز، مارسيلو، بيل، راموس، رونالدو؛ خوانفران في القائم)، اللقب الحادي عشر — https://www.uefa.com/uefachampionsleague/match/2015789--real-madrid-vs-atletico/postmatch/report/ و https://www.espn.com/soccer/match/_/gameId/447229
- نهائي كارديف 3/6/2017: يوفنتوس 1–4 ريال، رونالدو 20′ و64′، ماندجوكيتش 27′، كاسيميرو 61′، أسينسيو 90′ — https://www.realmadrid.com/en-US/news/football/first-team/latest-news/sixth-anniversary-of-the-duodecima و https://www.skysports.com/football/juventus-vs-real-madrid/report/371636
- أول لاعب يسجّل في 3 نهائيات دوري أبطال (2008 · 2014 · 2017) وإجمالي 105 هدف بعد النهائي — https://www.uefa.com/uefachampionsleague/news/0250-0c5117c008df-de0901ea6dae-1000/ و https://global.espn.com/football/story/_/id/37523846/real-madrid-cristiano-ronaldo-nets-600th-career-goal-was-very-good . ملحوظة: ماحدّش قبله سجّل في 3 نهائيات **دوري أبطال**، لكن دي ستيفانو سجّل في 5 نهائيات كأس أوروبا (1956–60)، فالأدق «أول لاعب في دوري الأبطال».
- 67 هدف قبل 2014-15 (مشهد 5) + 10 + 16 + 12 = 105 — https://www.uefa.com/uefachampionsleague/news/0250-0c5117b83e40-049fee5ad8db-1000--ronaldo-overtakes-messi-to-finish-as-top-scorer
- تورينو 3/4/2018: يوفنتوس 0–3 ريال، والجمهور وقف يصفّق للمقصّية — https://www.uefa.com/uefachampionsleague/match/2021701--juventus-vs-real-madrid/postmatch/report/ و https://www.skysports.com/football/juventus-vs-real-madrid/report/388720

---

<a id="credits"></a>

## مصادر الصور والرخص

مشهد 2 و 3: جدول الصور وروابطها لمشهد 2 في [قسمه](#scene02)، وملاحظة صور مشهد 3 في [قسمه](#scene03). أسماء مصوّرين صور مشهد 1 و 3 ظاهرة في سطر الـ credit جوّه الـ HTML.

### مشهد 4

**Scene 04 — Image credits and reuse notes**

The HTML uses the following match-specific photographs. Run `python download_scene04_images.py` from `full_scenes` to save local copies in `assets/photos/`; the scene checks those local files first and falls back to the source URLs.

| Local file           | What it shows                                                       | Credit / source                                                       |
| -------------------- | ------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `arrival.jpg`        | Cristiano Ronaldo at Real Madrid in 2010                            | Dagmara Gurdziel / RC Lens; Wikimedia Commons permission record (VRT) |
| `lyon.jpg`           | Ronaldo surrounded by Jérémy Toulalan and Aly Cissokho, 10 Mar 2010 | Alejandro Ramos; CC BY-SA 2.0, Wikimedia Commons                      |
| `lyon_close.jpg`     | Real Madrid–Lyon, 10 Mar 2010                                       | Jan S0L0; CC BY-SA 2.0, Wikimedia Commons                             |
| `barcelona.jpg`      | Ronaldo takes a shot in the 27 Apr 2011 Champions League semi-final | Dani Pozo / AFP / Getty Images; The Guardian gallery                  |
| `bayern_penalty.jpg` | Manuel Neuer saves Ronaldo's penalty in the 25 Apr 2012 shoot-out   | Daniel Ochoa de Olza / AP; The Guardian gallery                       |
| `bayern_after.jpg`   | Ronaldo and Real Madrid players react after the shoot-out           | Shaun Botterill / Getty Images; The Guardian gallery                  |
| `dortmund.jpg`       | Ronaldo takes on Lukasz Piszczek in Dortmund, 24 Apr 2013           | Patrik Stollarz / AFP / Getty Images; The Guardian gallery            |
| `fifty_goal.jpg`     | Ronaldo celebrates his 50th Champions League goal                   | Lars Baron / Bongarts / Getty Images; The Guardian gallery            |

###### Source pages

- https://commons.wikimedia.org/wiki/File:Cristiano_Ronaldo,_2010.jpg
- https://commons.wikimedia.org/wiki/File:Toulalan_Ronaldo_Cissokho_Madrid-Lyon_20100310_231217.jpg
- https://commons.wikimedia.org/wiki/File:Madrid-Lyon_20100310_231640_(4424118305).jpg
- https://www.theguardian.com/football/gallery/2011/apr/27/real-madrid-barcelona-in-pictures
- https://www.theguardian.com/football/gallery/2012/apr/25/real-madrid-bayern-munich-pictures
- https://www.theguardian.com/football/gallery/2013/apr/24/champions-league-borussia-dortmund

**Rights:** Wikimedia images are under their file-page licenses; comply with the attribution and ShareAlike conditions. Guardian images are editorial photographs with rights held by their respective photographers/agencies; the source page is credited for reference, but this package does not grant a reuse license. Obtain the required permission before public release, as planned.

###### Flags

Flag artwork from the `flag-icons` library (MIT License, © Panayiotis Lipiridis), embedded in `assets/flags/flags.js`.

### مشهد 5

**Scene 05 — Photo sources and rights**

The scene now uses **real match photographs**, not generic stadium shots or generated substitutes. Each photograph is mapped to the relevant narration beat in `scene05/scene05-anim.js` and is preloaded before it is displayed. The HTML tries a local copy in `../assets/photos/` first, then the original image URL, then a backup source where available.

###### Exact image-to-narration mapping

| Audio time | Spoken moment                   | Photo used                                                                         |
| ---------: | ------------------------------- | ---------------------------------------------------------------------------------- |
|      00:00 | Opening: “ده كان هجوم”          | Ronaldo in action against Schalke, first leg                                       |
|      00:05 | 2013–14 season                  | Ronaldo and Bale celebrating in the Schalke second leg                             |
|      00:13 | 17 goals in 11 matches          | Ronaldo goal/action moment from the Schalke tie; 17-goal graphic remains on-screen |
|      00:21 | Two goals in each Schalke match | First-leg goal-mouth photo, then a second-leg celebration photo at 00:24.95        |
|      00:28 | The only blank, against Bayern  | First-leg Real Madrid–Bayern match photo from 23 April 2014                        |
|      00:35 | Lisbon final                    | Actual Estádio da Luz panorama                                                     |
|      00:39 | Atlético lead                   | Diego Godín and Atlético celebrating the opening goal                              |
|   00:43.70 | Ramos equalizes                 | Real Madrid celebrating Ramos's 93rd-minute equalizer                              |
|   00:46.20 | Bale puts Madrid ahead          | Bale's extra-time header                                                           |
|   00:48.20 | Marcelo makes it 3–1            | Marcelo celebrating the third goal                                                 |
|   00:50.55 | Ronaldo's penalty               | Ronaldo's penalty moment, 120th minute                                             |
|   00:52.72 | The 4–1 celebration             | Ronaldo celebrating after the penalty                                              |
|   00:54.84 | La Décima                       | Iker Casillas lifting the trophy                                                   |
|   00:58.59 | 67 career goals                 | The Real Madrid team celebrating the title                                         |
|   01:02.85 | The dream finally comes true    | Trophy celebration frame                                                           |
|   01:07.11 | “Can he do it again?”           | Return to the captain and cup, held as a bridge to Milan 2016                      |

###### Photo sources

##### Schalke and Bayern

1. **Schalke 1–6 Real Madrid, first leg (26 February 2014)** — Reuters match photograph of Cristiano Ronaldo scoring, hosted by Ahram Online. The same gallery also includes a separate frame from the match.
   - [Ahram Online — UEFA Champions League photo gallery](https://english.ahram.org.eg/NewsContentMulti/95379/Multimedia.aspx)
   - [Ronaldo scoring against Schalke](https://english.ahram.org.eg/Media/News/2014/2/27/2014-635290989746742070-674.jpg)
   - [First-leg goal-mouth frame](https://english.ahram.org.eg/Media/News/2014/2/27/2014-635290989744867238-486.jpg)
2. **Real Madrid 3–1 Schalke, second leg (18 March 2014)** — AP/Reuters action and celebration photographs, hosted by Ahram Online.
   - [Ahram Online — second-leg photo gallery](https://english.ahram.org.eg/NewsContentMulti/97038/Multimedia.aspx)
   - [Ronaldo and Bale celebrating](https://english.ahram.org.eg/Media/News/2014/3/19/2014-635308279399421415-942.jpg)
   - [Second-leg team celebration](https://english.ahram.org.eg/Media/News/2014/3/19/2014-635308279401296415-129.jpg)
   - [Second-leg match action](https://english.ahram.org.eg/Media/News/2014/3/19/2014-635308282024265165-426.jpg)
3. **Real Madrid 1–0 Bayern, first leg (23 April 2014)** — Reuters action photo from the first leg, hosted by Ahram Online. Ronaldo did not score in this match.
   - [Ahram Online — Bayern first-leg photo gallery](https://english.ahram.org.eg/NewsContentMulti/99730/Multimedia.aspx)
   - [Match photograph](https://english.ahram.org.eg/Media/News/2014/4/24/2014-635339447813003583-300.jpg)

##### Lisbon final — 24 May 2014

These image files are served by RTVE's photo archive; credits below follow the captions in RTVE's gallery.

4. **Godín / Atlético's opening goal** — Reuters, Sergio Perez.
   - [RTVE photo gallery, image 21](https://www.rtve.es/fotogalerias/las-mejores-imagenes-de-la-final-de-la-champions-entre-real-madrid-y-atletico/136855/real-madrid-vs-atletico-madrid/21/)
   - [Direct image](https://img.rtve.es/i/?crop=yes&i=1400965052270.JPG&w=800)
5. **Ramos equalizer celebration** — EFE, Lavandeira Jr.
   - [RTVE photo gallery, image 19](https://www.rtve.es/fotogalerias/las-mejores-imagenes-de-la-final-de-la-champions-entre-real-madrid-y-atletico/136855/real-madrid-atletico-madrid/19/)
   - [Direct image](https://img.rtve.es/i/?crop=yes&i=1400965053613.jpg&w=800)
6. **Bale's extra-time goal** — Reuters, Paul Hanna.
   - [RTVE photo gallery, image 14](https://www.rtve.es/fotogalerias/las-mejores-imagenes-de-la-final-de-la-champions-entre-real-madrid-y-atletico/136855/491655011/14/)
   - [Direct image](https://img.rtve.es/i/?crop=yes&h=800&i=1400966615848.JPG)
7. **Bale's celebration** — Reuters, Kai Pfaffenbach.
   - [RTVE photo gallery, image 12](https://www.rtve.es/fotogalerias/las-mejores-imagenes-de-la-final-de-la-champions-entre-real-madrid-y-atletico/136855/real-madrids-bale-celebrates-after-scoring-goal-against-atletico-madrid-during-their-champions-league-final-soccer-match-at-the-luz-stadium-in-lisbon/12/)
   - [Direct image](https://img.rtve.es/i/?crop=yes&i=1400966614896.JPG&w=800)
8. **Marcelo's third goal celebration** — AFP, Miguel Riopa.
   - [RTVE photo gallery, image 15](https://www.rtve.es/fotogalerias/las-mejores-imagenes-de-la-final-de-la-champions-entre-real-madrid-y-atletico/136855/491655011/15/)
   - [Direct image](https://img2.rtve.es/i/?crop=yes&i=1400966735216.jpg&w=800)
9. **Ronaldo penalty** — Reuters, Michael Dalder.
   - [RTVE photo gallery, image 10](https://www.rtve.es/fotogalerias/las-mejores-imagenes-de-la-final-de-la-champions-entre-real-madrid-y-atletico/136855/real-madrids-ronaldo-scores-penalty-against-atletico-madrid-during-their-champions-league-final-soccer-match-at-the-luz-stadium-in-lisbon/10/)
   - [Direct image](https://img2.rtve.es/i/?crop=yes&i=1400967038452.JPG&w=800)
10. **Ronaldo after scoring** — AFP, Franck Fife.

- [RTVE photo gallery, image 11](https://www.rtve.es/fotogalerias/las-mejores-imagenes-de-la-final-de-la-champions-entre-real-madrid-y-atletico/136855/491655011/11/)
- [Direct image](https://img2.rtve.es/i/?crop=yes&i=1400967037949.jpg&w=800)

11. **Casillas lifts the cup** — Reuters, Michael Dalder.

- [RTVE photo gallery, image 2](https://www.rtve.es/fotogalerias/las-mejores-imagenes-de-la-final-de-la-champions-entre-real-madrid-y-atletico/136855/491655011/2/)
- [Direct image](https://img.rtve.es/i/?crop=yes&i=1400968241800.JPG&w=800)

12. **Team celebration** — AFP, Francisco Leong.

- [RTVE photo gallery, image 2](https://www.rtve.es/fotogalerias/las-mejores-imagenes-de-la-final-de-la-champions-entre-real-madrid-y-atletico/136855/491655011/2/)
- [Direct image](https://img.rtve.es/i/?crop=yes&i=1400968238238.jpg&w=800)

##### Stadium frame

13. **Estádio da Luz / 2014 final venue** — Biser Todorov, **CC BY-SA 4.0**, Wikimedia Commons.

- [Wikimedia Commons file page](https://commons.wikimedia.org/wiki/File:Final_Champions_League_2014_Lesboa.jpg)
- [Direct image](https://upload.wikimedia.org/wikipedia/commons/6/6b/Final_Champions_League_2014_Lesboa.jpg)

###### Copyright and permission

The RTVE-hosted photographs retain their underlying Reuters, AP, AFP, or EFE rights. Ahram Online is a host/publication, not the rights holder for those agency photographs. The Wikimedia stadium image is CC BY-SA 4.0 and requires attribution plus share-alike compliance for adaptations. **Do not treat any Reuters/AP/AFP/EFE image as cleared for YouTube or commercial use.** Request permission or a licence from the relevant rights holder before publishing. The user intends to request permissions; this file preserves the exact credits and source pages to make that easier.

###### Local copies

No third-party image binaries are redistributed in this ZIP. The HTML loads the exact archival images from their source URLs. To create a local/offline copy on a computer with internet access, run this from `full_scenes`:

```bash
python download_scene05_photos.py
```

The script saves the files under `assets/photos/`; the scene already checks those local paths first. If an image URL changes or permission requires a replacement, change only the relevant `PHOTOS` entry in `scene05-anim.js`.

###### Flags and fonts

Flag artwork from `flag-icons` (MIT, © Panayiotis Lipiridis), embedded in `assets/flags/flags.js`. Cormorant Garamond and Cairo are bundled under the SIL Open Font License (`scene05/assets/fonts/`).

### مشهد 6

الصور الأربعة والتراخيص في جدول «الصور» في [قسم مشهد 6](#scene06). نسب الحقوق بتظهر على الشاشة تحت كل صورة، والترخيص اتراجع من صفحة كل ملف على Commons.

### مشهد 7

🎙️ 1. النص مع Expression Tags
[curiosity] عمرك شوفت جمهور فريق واقف بيصفق للاعب من الفريق المنافس؟ [short pause] مش بعد الماتش... لأ، بعد ما سجّل في مرماهم!

[short pause] [storytelling] الحكاية دي حصلت في تورينو، في أبريل 2018... في ماتش ريال مدريد ويوفنتوس.

[building excitement] عرضية من داني كارفاخال... ورونالدو يطلع في الهوا... ويضربها مقصية خرافية!

[short pause] [awe] الكورة تدخل الجون... لكن المفاجأة كانت في اللي حصل بعدها!

[emphasis] جمهور يوفنتوس نفسه وقف يصفق لرونالدو! تخيل إن جمهور الفريق اللي بتلعب ضده يقوم من مكانه علشان يحييك!

[reflective] واللحظة دي ماكانتش مجرد هدف حلو... دي كانت لحظة خلت العالم كله يعترف بقيمة رونالدو.

[enthusiasm] والموسم ده كمان كان استثنائي... رونالدو سجل 15 هدف في دوري الأبطال، وكان هداف البطولة للسنة السادسة على التوالي!

[short pause] [excited] وبعدها في نهائي كييف، ريال مدريد كسب ليفربول 3-1، ورونالدو حقق اللقب الخامس في مشواره بدوري الأبطال!

[awe] وفي فبراير من نفس السنة، كان وصل لـ100 هدف في دوري الأبطال بقميص ريال مدريد لوحده!

[serious] رونالدو وقتها كان حقق كل حاجة تقريبًا... خمس بطولات، وأرقام قياسية، وإنجازات صعب تتكرر.

[short pause] [slow] لكن اللي محدش كان متوقعه... إنه بعد كل النجاح ده، ياخد قرار مفاجئ!

[emphasis] كريستيانو قرر يسيب ريال مدريد... بعد تسع سنين مليانين إنجازات! 2. النص بدون تأثيرات — لتحديث index.html
عمرك شوفت جمهور فريق واقف بيصفق للاعب من الفريق المنافس؟ مش بعد الماتش... لأ، بعد ما سجّل في مرماهم! الحكاية دي حصلت في تورينو، في أبريل 2018... في ماتش ريال مدريد ويوفنتوس. عرضية من داني كارفاخال... ورونالدو يطلع في الهوا... ويضربها مقصية خرافية! الكورة تدخل الجون... لكن المفاجأة كانت في اللي حصل بعدها! جمهور يوفنتوس نفسه وقف يصفق لرونالدو! تخيل إن جمهور الفريق اللي بتلعب ضده يقوم من مكانه علشان يحييك! واللحظة دي ماكانتش مجرد هدف حلو... دي كانت لحظة خلت العالم كله يعترف بقيمة رونالدو. والموسم ده كمان كان استثنائي... رونالدو سجل 15 هدف في دوري الأبطال، وكان هداف البطولة للسنة السادسة على التوالي! وبعدها في نهائي كييف، ريال مدريد كسب ليفربول 3-1، ورونالدو حقق اللقب الخامس في مشواره بدوري الأبطال! وفي فبراير من نفس السنة، كان وصل لـ100 هدف في دوري الأبطال بقميص ريال مدريد لوحده! رونالدو وقتها كان حقق كل حاجة تقريبًا... خمس بطولات، وأرقام قياسية، وإنجازات صعب تتكرر. لكن اللي محدش كان متوقعه... إنه بعد كل النجاح ده، ياخد قرار مفاجئ! كريستيانو قرر يسيب ريال مدريد... بعد تسع سنين مليانين إنجازات! 3. توجيه الأداء الصوتي

- الـHook: فضول ودهشة، وكأنك بتحكي موقف مش طبيعي حصل فعلًا.
- المقصية: ارفع الحماس تدريجيًا، واعمل وقفة قبل كلمة «مقصية خرافية».
- تصفيق الجمهور: نبرة إعجاب وانبهار، مع التركيز على جملة «جمهور يوفنتوس نفسه وقف يصفق».
- الإنجازات: نبرة فخر وحماس، مع التشديد على أرقام 15 و5 و100.
- النهاية: اهدى تدريجيًا، وخلي قرار الرحيل ييجي بنبرة مفاجأة.

4. اقتراح للمونتاج
   8
1. الـHook: شاشة سوداء، نسمع صوت تصفيق الجمهور، وبعدها تظهر مدرجات يوفنتوس.
1. المقصية: اعرض عرضية كارفاخال، وبعدها المقصية بالحركة البطيئة، وسيب صوت الجمهور الحقيقي يظهر.
1. تصفيق الجمهور: ركّز على وجوه الجماهير وهي بتصفق، مع لقطة رونالدو وهو بيحيي المدرجات.
1. أرقام الموسم: أظهر الأرقام بالتتابع: 15 GOALS ثم 6 YEARS ثم 100 REAL MADRID GOALS.
1. نهائي كييف: اعرض الاحتفال باللقب الخامس، مع ظهور 5TH UCL TITLE.
1. قرار الرحيل: لقطة رونالدو وهو ماشي في نفق الملعب بالقميص الأبيض، والموسيقى تهدى تدريجيًا.
   مهم من هنا ورايح: هخلي النص كله بالمصري البسيط، حتى توجيهات الأداء والمونتاج، وهراعي إن كل جملة تكون سهلة على Google AI Studio في القراءة والنطق.

### مشهد 8

🎙️ 1. النص مع Expression Tags
[curiosity] بس بعد ما ساب ريال مدريد... هل رونالدو قدر يكمل بنفس القوة؟ ولا العدّاد كان خلاص قرب يقف؟

[short pause]

[storytelling] رونالدو راح يوفنتوس، وهناك سجل 14 هدف في دوري الأبطال، ومن أهم لحظاته الهاتريك اللي عمله قدام أتلتيكو مدريد سنة 2019، بعد ما يوفنتوس كان خسر ماتش الذهاب بهدفين!

[excited] رونالدو سجل 3 أهداف، وقلب النتيجة، وخلّى يوفنتوس يكمل المشوار!

[serious] لكن رغم كل ده، دوري الأبطال فضلت بعيدة عنه... خرج قدام أياكس، وبعدها ليون، وبعدها بورتو.

[short pause] [reflective] وبعدها رجع مانشستر يونايتد من جديد... ورجع معاه الحماس والذكريات.

[enthusiasm] وفي أول ماتش ليه بعد العودة، احتاج 13 دقيقة بس علشان يرجع يسجل من جديد!

[awe] ورغم كل المحطات دي، عدّاد رونالدو فضل بيزيد... لحد ما وصل لـ140 هدف في دوري أبطال أوروبا!

[short pause] [slow] 140 هدف... 5 بطولات... و183 ماتش!

[serious] رحلة بدأت من الصفر سنة 2003، ووصلت لرقم محدش قدر يقرب منه بسهولة.

[short pause] [curiosity] لكن السؤال اللي فاضل... هل هيظهر لاعب يقدر يكسر الرقم ده؟ وهل هنشوف حد يوصل لـ140 هدف من جديد؟ 2. النص بدون تأثيرات — لتحديث index.html
بس بعد ما ساب ريال مدريد... هل رونالدو قدر يكمل بنفس القوة؟ ولا العدّاد كان خلاص قرب يقف؟ رونالدو راح يوفنتوس، وهناك سجل 14 هدف في دوري الأبطال، ومن أهم لحظاته الهاتريك اللي عمله قدام أتلتيكو مدريد سنة 2019، بعد ما يوفنتوس كان خسر ماتش الذهاب بهدفين! رونالدو سجل 3 أهداف، وقلب النتيجة، وخلّى يوفنتوس يكمل المشوار! لكن رغم كل ده، دوري الأبطال فضلت بعيدة عنه... خرج قدام أياكس، وبعدها ليون، وبعدها بورتو. وبعدها رجع مانشستر يونايتد من جديد... ورجع معاه الحماس والذكريات. وفي أول ماتش ليه بعد العودة، احتاج 13 دقيقة بس علشان يرجع يسجل من جديد! ورغم كل المحطات دي، عدّاد رونالدو فضل بيزيد... لحد ما وصل لـ140 هدف في دوري أبطال أوروبا! 140 هدف... 5 بطولات... و183 ماتش! رحلة بدأت من الصفر سنة 2003، ووصلت لرقم محدش قدر يقرب منه بسهولة. لكن السؤال اللي فاضل... هل هيظهر لاعب يقدر يكسر الرقم ده؟ وهل هنشوف حد يوصل لـ140 هدف من جديد؟ 3. توجيه الأداء الصوتي

- الـHook: فضول واضح، وكأنك بتسأل المشاهد هل رونالدو انتهى ولا لسه عنده حاجة يقدمها.
- يوفنتوس: نبرة حماسية، خصوصًا عند ذكر الهاتريك أمام أتلتيكو مدريد.
- الخروج من البطولة: اخفض الحماس شوية، وخلي فيه إحساس بالإحباط.
- العودة لمانشستر: نبرة فيها حنين وحماس، كأننا بنرجع لبداية الحكاية.
- 140 هدف: قل الرقم ببطء وفخر، واعمل وقفة صغيرة بين كل رقم والتاني.
- السؤال الأخير: نبرة هادئة ومليانة فضول، وسيب مساحة بعد السؤال علشان المشاهد يفكر فيه.

4. اقتراح للمونتاج
   9
1. الـHook: اعرض رونالدو وهو بيغادر ريال مدريد، وبعدها يظهر قميص يوفنتوس مع صوت انتقال قوي.
1. يوفنتوس: اعرض لقطات رونالدو مع يوفنتوس، ثم الهاتريك أمام أتلتيكو مدريد. أظهر الرقم HAT-TRICK مع كل هدف.
1. الخروج الأوروبي: اعرض لقطات سريعة للخروج أمام أياكس وليون وبورتو، مع خفض الموسيقى تدريجيًا.
1. العودة لمانشستر: اعرض لحظة تقديم رونالدو من جديد بقميص يونايتد، ثم لقطة هدفه في أول مباراة عودة، مع ظهور WELCOME BACK.
1. الرقم النهائي: اجمع أبرز أهدافه في دوري الأبطال، والعداد يبدأ من صفر ويصعد تدريجيًا إلى 140.
1. ختام الرحلة: اعرض الأرقام الثلاثة على الشاشة:
   140
   هدف
   5
   بطولات
   183
   ماتش
   CRISTIANO RONALDO
   140 GOALS
   UEFA CHAMPIONS LEAGUE
1. النهاية: بعد السؤال الأخير، خلّي العدّاد يثبت على 140، وتتحول الصورة تدريجيًا لملعب فاضي، مع موسيقى الافتتاح بنسخة هادية، وبعدها يظهر عنوان الفيديو.

اللمسة الإخراجية: بلاش تقفل الفيديو بسرعة بعد السؤال. اترك ثانية صمت، وخلي الرقم 140 ثابت على الشاشة، علشان المشاهد يستوعب حجم الرحلة اللي تابعها.
index(2).html
ملحوظة مهمة: حافظت على تسلسل وأرقام السيناريو الأصلي. لكن جملة الـ13 دقيقة محتاجة مراجعة قبل التسجيل؛ لأن توقيت أول هدف لرونالدو في مباراة عودته لمانشستر يونايتد لا يطابق هذه المدة بحسب سجل المباراة.
