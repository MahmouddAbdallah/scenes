#!/usr/bin/env python3
"""Download the Scene 05 archival photos into assets/photos/.
Run from this folder: python download_scene05_photos.py
The HTML already prefers these local copies and falls back to source URLs.
"""
from pathlib import Path
from urllib.request import Request, urlopen

BASE = Path(__file__).resolve().parent
DEST = BASE / "assets" / "photos"
DEST.mkdir(parents=True, exist_ok=True)
PHOTOS = {
    "schalke-first-leg-ronaldo.jpg": "https://english.ahram.org.eg/Media/News/2014/2/27/2014-635290989746742070-674.jpg",
    "schalke-second-leg-celebration.jpg": "https://english.ahram.org.eg/Media/News/2014/3/19/2014-635308279399421415-942.jpg",
    "schalke-second-leg-action.jpg": "https://english.ahram.org.eg/Media/News/2014/3/19/2014-635308282024265165-426.jpg",
    "schalke-second-leg-team-celebration.jpg": "https://english.ahram.org.eg/Media/News/2014/3/19/2014-635308279401296415-129.jpg",
    "schalke-first-leg-goal.jpg": "https://english.ahram.org.eg/Media/News/2014/2/27/2014-635290989744867238-486.jpg",
    "bayern-first-leg.jpg": "https://english.ahram.org.eg/Media/News/2014/4/24/2014-635339447813003583-300.jpg",
    "lisbon-stadium.jpg": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Final_Champions_League_2014_Lesboa.jpg",
    "final-godin-36.jpg": "https://img.rtve.es/i/?crop=yes&i=1400965052270.JPG&w=800",
    "final-ramos-93.jpg": "https://img.rtve.es/i/?crop=yes&i=1400965053613.jpg&w=800",
    "final-bale-110.jpg": "https://img.rtve.es/i/?crop=yes&h=800&i=1400966615848.JPG",
    "final-bale-celebrate.jpg": "https://img.rtve.es/i/?crop=yes&i=1400966614896.JPG&w=800",
    "final-marcelo-118.jpg": "https://img2.rtve.es/i/?crop=yes&i=1400966735216.jpg&w=800",
    "final-ronaldo-penalty.jpg": "https://img2.rtve.es/i/?crop=yes&i=1400967038452.JPG&w=800",
    "final-ronaldo-celebration.jpg": "https://img2.rtve.es/i/?crop=yes&i=1400967037949.jpg&w=800",
    "la-decima-casillas-cup.jpg": "https://img.rtve.es/i/?crop=yes&i=1400968241800.JPG&w=800",
    "la-decima-team-celebration.jpg": "https://img.rtve.es/i/?crop=yes&i=1400968238238.jpg&w=800",
    "la-decima-cup-close.jpg": "https://img.rtve.es/i/?crop=yes&i=1400968241800.JPG&w=800",
}

for name, url in PHOTOS.items():
    target = DEST / name
    if target.exists() and target.stat().st_size > 10_000:
        print(f"[SKIP] {name} already exists")
        continue
    try:
        req = Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; Scene05PhotoFetcher/1.0)"})
        with urlopen(req, timeout=25) as response:
            data = response.read()
            content_type = response.headers.get("Content-Type", "")
        if not content_type.lower().startswith("image/") or len(data) < 10_000:
            raise ValueError(f"not a usable image ({content_type}, {len(data)} bytes)")
        target.write_bytes(data)
        print(f"[OK] {name} ({len(data)//1024} KB)")
    except Exception as exc:
        print(f"[FAILED] {name}: {exc}")

print(f"\nSaved available files to: {DEST}")
print("The scene can still load remote sources for any image that could not be downloaded.")
