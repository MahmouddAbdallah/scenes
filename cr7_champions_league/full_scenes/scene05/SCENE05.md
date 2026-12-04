# SCENE 05 — لشبونة… الديسيما | 2013–14 (إعادة تصميم بنظام scene01 – 04)

الملفات: `scene05.html` + `scene05-anim.js` (الشاشات والتشغيل) + `scene05-teams.js` (الشعارات وكروت النتايج)
+ `scene05-lib.js` (الخامات، من scene04) + `scene05-flags.js` (من scene04) + `scene05.wav` + `assets/`.
بدّل فولدر scene05 القديم كله. الصوت زي ما هو، وهو الساعة الرئيسية. مفيش ترجمة على الشاشة.

## الشاشات (التوقيتات في كائن `T`)

| الثانية | الشاشة |
|---:|---|
| 0.00 | مرمى دهب والكور بتدخل ورا بعض ← THE ATTACK |
| 5.43 | صورة + عدّاد السنة 2013 ← 2014 + علم البرتغال |
| 7.87 | صورة + لوح دهب: 7 والاسم بيتحفر |
| 13.40 | عدّاد 17 + 17 كورة + 11 ملعب |
| 17.13 | صورة + 17 تحت قبة زجاج بقفل |
| 21.95 | كارت ذهاب شالكه 1–6 بالهدافين |
| 24.70 | كارت إياب شالكه 3–1 |
| 28.03 | الـ11 ماتش بأهداف رونالدو في كل واحد، وماتش بايرن 0 |
| 31.09 | كارت ذهاب بايرن 1–0 |
| 33.25 | كارت إياب بايرن 0–4 |
| 35.46 | ملعب النور |
| 39.41 | جودين 36′ · 0–1 |
| 41.31 | ساعة بتجري من 80 لـ 90+3 |
| 43.70 | راموس 90+3′ · 1–1 |
| 46.20 | بيل 110′ · 2–1 (صورة الهدف وبعدها الاحتفال 47.18) |
| 48.20 | مارسيلو 118′ · 3–1 |
| 50.83 | ركلة رونالدو 120′ · 4–1 |
| 52.87 | كارت النهائي كامل بالهدافين |
| 54.84 | 10 كاسات |
| 56.76 | صورة الكأس + LA DÉCIMA |
| 58.59 | عدّاد 50 ← 67 |
| 62.85 | عدّاد السنين 2002 ← 2014 (12 سنة) |
| 67.11 | صورة + الكأس وعلامة استفهام |
| 70.96 | 2014 ← 2016 · MILANO |

التوقيتات متقاسة من وقفات `scene05.wav` ومن توقيتات النسخة السابقة. توقيتات أهداف النهائي جوّه الجملة
(43.70 · 46.20 · 47.18 · 48.20) منقولة من النسخة السابقة، فراجعها بالسمع.

## التحكم

Enter تشغيل/إعادة · R رجوع · M كتم · F ملء الشاشة
رسائل الـ index: `CR7_START` · `CR7_MUTE` · `CR7_SCENE_ENDED` (مشهد `05`)

## الصور

`python download_scene05_photos.py` بيحطها في `assets/photos/` (نفس الأسماء القديمة). من غيره الصفحة بتحمّلها من النت.
كل صورة بنسبة أبعادها من غير قص أو مط. الحقوق في `IMAGE_CREDITS.md`.
ملحوظة: `la-decima-casillas-cup.jpg` و `la-decima-cup-close.jpg` بينزلوا من نفس الرابط، يعني نفس الصورة.

## الشعارات

- ريال مدريد: `assets/crests/real-madrid.png` زي ما هو.
- شالكه وبايرن وأتلتيكو: نفس رموز SVG بتاعة النسخة السابقة من غير تغيير (رسومات تقريبية، مش الشعارات الرسمية).
  لو حطيت `schalke-04.png` · `bayern-munich.png` · `atletico-madrid.png` في `assets/crests/` بيحلّوا محلها.
  من غيرهم هتلاقي في الـ console تلات رسايل `ERR_FILE_NOT_FOUND` للملفات دي، ودي متوقعة.

## الخطوط

Cormorant Garamond و Cairo محليين في `assets/fonts/` (رخصة OFL).

## المعلومات والمصادر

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
