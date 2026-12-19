// بعد ما تعدّل timeline.json أو تحط/تغيّر شعارات في assets/crests: شغّل  node sync.mjs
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

const manifest = scanCrests(path.join(dir, 'assets', 'crests'));
html = withCrests(html, manifest);
fs.writeFileSync(htmlPath, html);
console.log(`تم تحديث film.html (${data.sentences.length} جملة، ${Object.keys(manifest).length} شعار)`);

// ---- تقرير الشعارات ----
const block = /const CARDS = \{([\s\S]*?)\n\};/.exec(html);
const want = block ? [...block[1].matchAll(/^\s*'([\w-]+)':\s*\[/gm)].map(m => m[1]) : [];
// مفتاح الشعار في الفيلم ← اسم الملف الفعلي (CREST_FILE في film.html)؛ من غيره الاسم هو المفتاح نفسه
const aliasBlock = /const CREST_FILE = \{([\s\S]*?)\n\};/.exec(html);
const alias = {};
if (aliasBlock) for (const m of aliasBlock[1].matchAll(/'([\w-]+)':\s*'([^']+)'/g)) alias[m[1]] = m[2];
const file = k => alias[k] || k;
const wantFiles = want.map(file);
const have = Object.keys(manifest);
const missing = want.filter(k => !manifest[file(k)]), extra = have.filter(f => !wantFiles.includes(f));
const MIN_H = 400;   // ارتفاع الجزء المرئي المناسب لـ1080p (أكبر شعار في الفيلم ~330px)؛ للـ4K يفضّل 700+
const low = want.filter(k => manifest[file(k)] && manifest[file(k)].bh*manifest[file(k)].h < MIN_H);
const near = k => want.find(w => w.toLowerCase() === k.toLowerCase().replace(/[_ ]/g, '-')) || '';
console.log(`\nالشعارات: ${want.length - missing.length}/${want.length} موجودة`);
if (missing.length) console.log(`  ناقصة (هتظهر باسم النادي بألوانه لحد ما تتحط): ${missing.join(', ')}`);
if (low.length) console.log(`  دقة منخفضة (أقل من ${MIN_H}px ارتفاع مرئي، هتبان مشوّشة لما تتكبّر): ` +
  low.map(k => `${file(k)}.png ${Math.round(manifest[file(k)].bw*manifest[file(k)].w)}×${Math.round(manifest[file(k)].bh*manifest[file(k)].h)}`).join(', '));
if (extra.length) console.log(`  ملفات اسمها مش مطابق لأي شعار في الفيلم (مش هتظهر): ` +
  extra.map(k => k + '.png' + (near(k) ? ` ← قصدك ${near(k)}.png؟` : '')).join(', '));
const plated = want.filter(k => manifest[file(k)] && manifest[file(k)].L != null && manifest[file(k)].L < 0.11);
if (plated.length) console.log(`  شعارات غامقة (هتقعد على plate فاتح تلقائيًا): ${plated.join(', ')}`);
