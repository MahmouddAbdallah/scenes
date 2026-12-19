// بيقرأ ملفات الشعارات PNG من assets/crests (من غير أي مكتبة) ويطلّع لكل ملف:
//   w,h          أبعاد الملف بالبكسل
//   bx,by,bw,bh  حدود الجزء المرئي (كنسب من الملف) علشان الهوامش الشفافة ما تأثرش على حجم الشعار
//   L            متوسط السطوع (0 غامق … 1 فاتح): الشعار الغامق بيتحط على plate فاتح في الفيلم
// بيستخدمه sync.mjs (يدمج الجدول جوه film.html) و serve.mjs (يحدّثه تلقائيًا مع كل تحميل للصفحة).
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const LIN = Array.from({length: 256}, (_, i) => { const c = i/255; return c <= .04045 ? c/12.92 : Math.pow((c + .055)/1.055, 2.4); });
const ALPHA_MIN = 20;          // أقل شفافية تعتبر "مرئية" (من 255)
const SAMPLES = 250000;        // عدد عيّنات حساب متوسط السطوع (كفاية جدًا ومش بطيء)

function parse(buf) {
  if (buf.length < 33 || !buf.subarray(0, 8).equals(SIG)) return null;
  let pos = 8, hdr = null, plte = null, trns = null;
  const idat = [];
  while (pos + 8 <= buf.length) {
    const len = buf.readUInt32BE(pos), type = buf.toString('ascii', pos + 4, pos + 8), data = buf.subarray(pos + 8, pos + 8 + len);
    pos += 12 + len;
    if (type === 'IHDR') hdr = {w: data.readUInt32BE(0), h: data.readUInt32BE(4), depth: data[8], ct: data[9], il: data[12]};
    else if (type === 'PLTE') plte = data;
    else if (type === 'tRNS') trns = data;
    else if (type === 'IDAT') idat.push(data);
    else if (type === 'IEND') break;
  }
  return hdr ? {hdr, plte, trns, idat: Buffer.concat(idat)} : null;
}

// بيفك فلاتر PNG ويرجّع البكسلات الخام (صف بعد صف)
function unfilter(raw, w, h, bpp, stride) {
  const px = Buffer.alloc(stride*h);
  for (let y = 0; y < h; y++) {
    const f = raw[y*(stride + 1)], src = y*(stride + 1) + 1, dst = y*stride, up = dst - stride;
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? px[dst + x - bpp] : 0, b = y ? px[up + x] : 0, c = x >= bpp && y ? px[up + x - bpp] : 0;
      let v = raw[src + x];
      if (f === 1) v += a;
      else if (f === 2) v += b;
      else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      px[dst + x] = v & 255;
    }
  }
  return px;
}

function analyze(png) {
  const {hdr, plte, trns, idat} = png, {w, h, depth, ct, il} = hdr;
  const base = {w, h, bx: 0, by: 0, bw: 1, bh: 1, L: null};
  const samples = {0: 1, 2: 3, 3: 1, 4: 2, 6: 4}[ct];
  if (il || !samples || (ct === 3 && !plte)) return base;       // PNG متداخل (interlaced) نادر: نكتفي بالأبعاد
  const bpp = Math.max(1, Math.ceil(samples*depth/8)), stride = Math.ceil(w*samples*depth/8);
  let raw;
  try { raw = zlib.inflateSync(idat); } catch { return base; }
  if (raw.length < (stride + 1)*h) return base;
  const px = unfilter(raw, w, h, bpp, stride);
  const max = (1 << Math.min(depth, 8)) - 1;
  const smp = (y, i) => {                        // i = رقم العيّنة داخل الصف
    if (depth === 8) return px[y*stride + i];
    if (depth === 16) return px[y*stride + i*2];  // البايت الأعلى كفاية
    const bit = i*depth;
    return (px[y*stride + (bit >> 3)] >> (8 - depth - (bit & 7))) & max;
  };
  const to8 = v => depth < 8 ? Math.round(v*255/max) : v;
  // بيرجّع [r,g,b,a] للبكسل (x,y)
  const rgba = (x, y) => {
    if (ct === 6) { const i = x*4; return [smp(y, i), smp(y, i + 1), smp(y, i + 2), smp(y, i + 3)]; }
    if (ct === 2) { const i = x*3; return [smp(y, i), smp(y, i + 1), smp(y, i + 2), 255]; }
    if (ct === 4) { const g = to8(smp(y, x*2)); return [g, g, g, smp(y, x*2 + 1)]; }
    if (ct === 0) { const g = to8(smp(y, x)); return [g, g, g, 255]; }
    const k = smp(y, x);
    return [plte[k*3], plte[k*3 + 1], plte[k*3 + 2], trns && k < trns.length ? trns[k] : 255];
  };
  const alpha = (x, y) => ct === 6 ? smp(y, x*4 + 3) : ct === 4 ? smp(y, x*2 + 1) : ct === 3 ? rgba(x, y)[3] : 255;
  const rowHas = y => { for (let x = 0; x < w; x++) if (alpha(x, y) >= ALPHA_MIN) return true; return false; };
  // حدود الجزء المرئي: بنمشي من كل طرف لحد أول بكسل مرئي (مش محتاجين نعدّي على الصورة كلها)
  let y0 = 0, y1 = h - 1;
  while (y0 < h && !rowHas(y0)) y0++;
  if (y0 >= h) return base;                      // الصورة كلها شفافة
  while (y1 > y0 && !rowHas(y1)) y1--;
  let x0 = 0, x1 = w - 1;
  const colHas = x => { for (let y = y0; y <= y1; y++) if (alpha(x, y) >= ALPHA_MIN) return true; return false; };
  while (x0 < w && !colHas(x0)) x0++;
  while (x1 > x0 && !colHas(x1)) x1--;
  // متوسط السطوع (موزون بالشفافية) من عيّنة موزّعة على الجزء المرئي بس
  const bw = x1 - x0 + 1, bh = y1 - y0 + 1, step = Math.max(1, Math.round(Math.sqrt(bw*bh/SAMPLES)));
  let ws = 0, ls = 0;
  for (let y = y0; y <= y1; y += step) {
    for (let x = x0; x <= x1; x += step) {
      const [r, g, b, a] = rgba(x, y);
      if (a < ALPHA_MIN) continue;
      const wt = a/255;
      ws += wt; ls += (.2126*LIN[r] + .7152*LIN[g] + .0722*LIN[b])*wt;
    }
  }
  const r4 = n => Math.round(n*10000)/10000;
  return {w, h, bx: r4(x0/w), by: r4(y0/h), bw: r4(bw/w), bh: r4(bh/h), L: ws ? Math.round(ls/ws*1000)/1000 : null};
}

// ملف امتداده .png بس محتواه WebP (زي كأس دوري الأبطال): المتصفح بيعرضه عادي، فبنقرا أبعاده بس (من غير قص الهوامش)
function sniffWebp(buf) {
  if (buf.length < 30 || buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') return null;
  const t = buf.toString('ascii', 12, 16);
  let w, h;
  if (t === 'VP8X') { w = 1 + buf.readUIntLE(24, 3); h = 1 + buf.readUIntLE(27, 3); }
  else if (t === 'VP8L') { const b = buf.readUInt32LE(21); w = 1 + (b & 0x3fff); h = 1 + ((b >> 14) & 0x3fff); }
  else if (t === 'VP8 ') { w = buf.readUInt16LE(26) & 0x3fff; h = buf.readUInt16LE(28) & 0x3fff; }
  else return null;
  return {w, h, bx: 0, by: 0, bw: 1, bh: 1, L: null};
}

const cache = new Map();   // ملف → نتيجة التحليل (بتتجدد لو الملف اتغيّر)
export function scanCrests(dir) {
  const out = {};
  if (!fs.existsSync(dir)) return out;
  for (const f of fs.readdirSync(dir).sort()) {
    if (!/\.png$/i.test(f)) continue;
    const file = path.join(dir, f);
    try {
      const st = fs.statSync(file), hit = cache.get(file);
      let res;
      if (hit && hit.m === st.mtimeMs && hit.s === st.size) res = hit.res;
      else {
        const buf = fs.readFileSync(file), png = parse(buf);
        res = png ? analyze(png) : sniffWebp(buf);
        cache.set(file, {m: st.mtimeMs, s: st.size, res});
      }
      if (res) out[f.replace(/\.png$/i, '')] = res;
      else console.warn(`ملف مش PNG سليم: ${f}`);
    } catch (e) { console.warn(`تعذّر قراءة ${f}: ${e.message}`); }
  }
  return out;
}

/* بيحط الجدول جوه film.html مكان <script id="crests"> */
export const CRESTS_RE = /(<script type="application\/json" id="crests">\n)[\s\S]*?(\n<\/script>)/;
export function withCrests(html, manifest) {
  if (!CRESTS_RE.test(html)) return html;
  return html.replace(CRESTS_RE, (_, a, b) => a + JSON.stringify(manifest) + b);
}
