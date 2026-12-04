"""بينزّل صور المشهد الرابع في assets/photos/ (مكانه في full_scenes)."""
import re, pathlib, urllib.request

here = pathlib.Path(__file__).resolve().parent
js = (here / "scene04" / "scene04.js").read_text(encoding="utf-8")
GU = "https://i.guim.co.uk/img/static/sys-images/Guardian/Pix/pictures/"
Q = "?crop=none&dpr=1&s=none&width=1600"
FP = "https://commons.wikimedia.org/wiki/Special:FilePath/"
photos = {
    "arrival.jpg": "https://upload.wikimedia.org/wikipedia/commons/6/61/Cristiano_Ronaldo%2C_2010.jpg",
    "lyon.jpg": FP + "Toulalan_Ronaldo_Cissokho_Madrid-Lyon_20100310_231217.jpg?width=1600",
    "lyon_close.jpg": FP + "Madrid-Lyon_20100310_231640_%284424118305%29.jpg?width=1600",
}
for name, path in re.findall(r"gu\('([^']+)','([^']+)'\)", js):
    photos[name] = GU + path + Q

(here / "assets" / "photos").mkdir(parents=True, exist_ok=True)
for name, url in photos.items():
    target = here / "assets" / "photos" / name
    if target.exists():
        print("موجودة:", name)
        continue
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "scene04-downloader/1.0"})
        target.write_bytes(urllib.request.urlopen(req, timeout=40).read())
        print("اتحمّلت:", name)
    except Exception as e:
        print("فشلت:", name, e)
