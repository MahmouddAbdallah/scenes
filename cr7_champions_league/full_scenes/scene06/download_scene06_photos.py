#!/usr/bin/env python3
"""بيحمّل صور المشهد السادس من Wikimedia Commons ويكتب الحقوق لوحده.
الاستخدام: املا الـ COMMONS تحت بعنوان الملف على Commons (مثال: "File:Stadio Giuseppe Meazza.jpg") وشغّل:
    python download_scene06_photos.py
بيكتب: assets/photos/*.jpg  +  assets/photos/credits.js  +  قسم الحقوق في IMAGE_CREDITS.md
(الاسكربت ما اتجرّبش على النت من عندي — الشبكة هناك كانت مقفولة على Commons)
لازم تتأكد بنفسك إن الترخيص يسمح بالاستخدام (CC BY / CC BY-SA / CC0 / Public domain). الاسكربت بيرفض أي ترخيص مش من دول."""
import json, os, re, sys, urllib.parse, urllib.request
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, 'assets', 'photos')
COMMONS = {   # اسم الملف عندنا : عنوان الملف على Commons
 'san-siro-milan.jpg': '',
 'final-2016-ronaldo-penalty-walk.jpg': '',
 'final-2016-ronaldo-penalty-goal.jpg': '',
 'final-2016-real-madrid-trophy.jpg': '',
 'cardiff-national-stadium-2017.jpg': '',
 'final-2017-ronaldo-goal.jpg': '',
 'turin-juventus-stadium.jpg': '',
}
OK = re.compile(r'^(CC BY(-SA)? [0-9.]+|CC BY(-SA)?( [0-9.]+)?( \w+)?|CC0.*|Public domain.*|PD.*)$', re.I)
UA = {'User-Agent': 'scene06-photo-fetch/1.0 (personal video project)'}
def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r: return r.read()
def info(title):
    q = urllib.parse.urlencode({'action': 'query', 'titles': title, 'prop': 'imageinfo', 'iiprop': 'url|extmetadata', 'iiurlwidth': 1920, 'format': 'json'})
    d = json.loads(get('https://commons.wikimedia.org/w/api.php?' + q))
    return next(iter(d['query']['pages'].values()))['imageinfo'][0]
def clean(s): return re.sub(r'<[^>]+>', '', s or '').strip()
def main():
    os.makedirs(OUT, exist_ok=True); creds = {}; rows = []
    for fn, title in COMMONS.items():
        if not title: print('skip (فاضي):', fn); continue
        ii = info(title); md = ii['extmetadata']; lic = clean(md.get('LicenseShortName', {}).get('value'))
        if not OK.match(lic): print('ترخيص مش مسموح:', fn, lic); continue
        author = clean(md.get('Artist', {}).get('value')); page = 'https://commons.wikimedia.org/wiki/' + urllib.parse.quote(title.replace(' ', '_'))
        open(os.path.join(OUT, fn), 'wb').write(get(ii.get('thumburl') or ii['url']))
        creds[fn] = f'{author} · {lic} · Wikimedia Commons'; rows.append(f'| {fn} | {title} | {author} | {lic} | {page} |')
        print('تمام:', fn, lic)
    open(os.path.join(OUT, 'credits.js'), 'w', encoding='utf8').write('window.PHOTO_CREDITS=' + json.dumps(creds, ensure_ascii=False, indent=1) + ';\n')
    if rows:
        p = os.path.join(HERE, 'IMAGE_CREDITS.md'); t = open(p, encoding='utf8').read()
        t = t.split('<!-- AUTO -->')[0] + '<!-- AUTO -->\n| الملف | الصفحة على Commons | المصوّر | الترخيص | الرابط |\n|---|---|---|---|---|\n' + '\n'.join(rows) + '\n'
        open(p, 'w', encoding='utf8').write(t)
main()
