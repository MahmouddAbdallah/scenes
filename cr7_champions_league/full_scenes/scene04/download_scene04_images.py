#!/usr/bin/env python3
"""ينزّل صور المشهد 4 في assets/ (الصفحة بتجرّب assets/ الأول وبعدين النت).
الاستخدام:  python download_scene04_images.py   (من جوّه نفس فولدر scene04)"""
import re, os, urllib.request
here = os.path.dirname(os.path.abspath(__file__))
html = open(os.path.join(here, 'scene04.html'), encoding='utf-8').read()
os.makedirs(os.path.join(here, 'assets'), exist_ok=True)
for m in re.finditer(r"sources:\[([^\]]+)\]", html):
    urls = re.findall(r"'([^']+)'", m.group(1))
    local = urls[0].replace('./assets/', '')
    dest = os.path.join(here, 'assets', local)
    if os.path.exists(dest) and os.path.getsize(dest) > 5000:
        print('موجودة', local); continue
    for u in urls[1:]:
        try:
            req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (scene04 image fetch)', 'Referer': 'https://www.theguardian.com/'})
            data = urllib.request.urlopen(req, timeout=40).read()
            if len(data) > 5000:
                open(dest, 'wb').write(data); print('تم', local); break
        except Exception as e:
            print('فشل', local, u[:60], e)
    else:
        print('مفيش مصدر اشتغل لـ', local)
