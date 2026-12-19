// بعد ما تعدّل timeline.json أو plan.json أو تحط/تغيّر شعارات في assets/crests: شغّل  node sync.mjs
// علشان النسخة المدمجة جوه film.html تتحدّث (محتاجه بس لو بتفتح film.html بالضغط عليه مباشرة من غير سيرفر).
// وبيطبع تقرير الشعارات: الموجود والناقص والمنخفض الدقة والملفات اللي اسمها مش مطابق.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { scanCrests, withCrests } from './crests.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.join(dir, 'film.html');
const tlText = fs.readFileSync(path.join(dir, 'timeline.json'), 'utf8').trim();
const data = JSON.parse(tlText);   // للتأكد إنه JSON سليم قبل ما يتدمج
let html = fs.readFileSync(htmlPath, 'utf8');
const re = /(<script type="application\/json" id="tl">\n)[\s\S]*?(\n<\/script>)/;
if (!re.test(html)) throw new Error('مش لاقي مكان الجدول الزمني جوه film.html');
const json = tlText.replace(/</g, '\\u003c');   // بنفس تنسيق الملف (جملة في كل سطر) علشان الـdiff يفضل نضيف
html = html.replace(re, (_, a, b) => a + json + b);
const planText = fs.readFileSync(path.join(dir, 'plan.json'), 'utf8').trim();
JSON.parse(planText);
const reP = /(<script type="application\/json" id="plan">\n)[\s\S]*?(\n<\/script>)/;
html = html.replace(reP, (_, a, b) => a + planText.replace(/</g, '\\u003c') + b);

const manifest = scanCrests(path.join(dir, '..', 'assets', 'crests'));
html = withCrests(html, manifest);
fs.writeFileSync(htmlPath, html);
console.log(`تم تحديث film.html (${data.sentences.length} جملة، ${Object.keys(manifest).length} شعار)`);

// ---- تقرير الشعارات ----
const block = /const CARDS = \{([\s\S]*?)\n\};/.exec(html);
const want = block ? [...block[1].matchAll(/^\s*'([\w-]+)':\s*\[/gm)].map(m => m[1]) : [];
const have = Object.keys(manifest);
const missing = want.filter(k => !manifest[k]), extra = have.filter(k => !want.includes(k));
const MIN_H = 400;   // ارتفاع الجزء المرئي المناسب لـ1080p (أكبر شعار في الفيلم ~330px)؛ للـ4K يفضّل 700+
const low = have.filter(k => want.includes(k) && manifest[k].bh*manifest[k].h < MIN_H);
const near = k => want.find(w => w.toLowerCase() === k.toLowerCase().replace(/[_ ]/g, '-')) || '';
console.log(`\nالشعارات: ${want.length - missing.length}/${want.length} موجودة`);
if (missing.length) console.log(`  ناقصة (هتظهر باسم النادي بألوانه لحد ما تتحط): ${missing.join(', ')}`);
if (low.length) console.log(`  دقة منخفضة (أقل من ${MIN_H}px ارتفاع مرئي، هتبان مشوّشة لما تتكبّر): ` +
  low.map(k => `${k}.png ${Math.round(manifest[k].bw*manifest[k].w)}×${Math.round(manifest[k].bh*manifest[k].h)}`).join(', '));
if (extra.length) console.log(`  ملفات اسمها مش مطابق لأي شعار في الفيلم (مش هتظهر): ` +
  extra.map(k => k + '.png' + (near(k) ? ` ← قصدك ${near(k)}.png؟` : '')).join(', '));
const plated = have.filter(k => want.includes(k) && manifest[k].L != null && manifest[k].L < 0.11);
if (plated.length) console.log(`  شعارات غامقة (هتقعد على plate فاتح تلقائيًا): ${plated.join(', ')}`);
