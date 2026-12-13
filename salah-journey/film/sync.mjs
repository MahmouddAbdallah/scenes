// بعد ما تعدّل timeline.json: شغّل  node sync.mjs  علشان النسخة المدمجة جوه film.html تتحدّث
// (محتاجه بس لو بتفتح film.html بالضغط عليه مباشرة من غير سيرفر).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.join(dir, 'film.html');
const data = JSON.parse(fs.readFileSync(path.join(dir, 'timeline.json'), 'utf8'));
const html = fs.readFileSync(htmlPath, 'utf8');
const re = /(<script type="application\/json" id="tl">\n)[\s\S]*?(\n<\/script>)/;
if (!re.test(html)) throw new Error('مش لاقي مكان الجدول الزمني جوه film.html');
const json = JSON.stringify(data).replace(/</g, '\\u003c');
fs.writeFileSync(htmlPath, html.replace(re, (_, a, b) => a + json + b));
console.log(`تم تحديث film.html (${data.sentences.length} جملة)`);
