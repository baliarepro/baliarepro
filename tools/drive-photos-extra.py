# Lengkapi foto listing lama sampai maks. 10 dari folder Google Drive-nya (permintaan pemilik 9 Des 2026).
# Kandidat disimpan ke img/extra/<slug>/<n>.jpg (BELUM tampil di website; build tidak memakai folder ini).
# Claude memeriksa kandidat (dokumen, plang nama villa, foto lokasi bangunan, foto buruk) lalu memindahkan yang lolos
# ke img/listing/<slug>/ sebagai foto 4…10. Foto yang sudah ada (1–3) tidak diubah.
# Pakai: python tools/drive-photos-extra.py <bagian>/<jumlah bagian>   (mis. 1/3)  atau  slug1,slug2
import os, re, sys, json, tempfile, shutil, importlib.util
import gdown
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
spec = importlib.util.spec_from_file_location("dp", os.path.join(ROOT, "tools/drive-photos.py"))
dp = importlib.util.module_from_spec(spec); spec.loader.exec_module(dp)
MAX = 10


def live_with_drive():
    s = open(os.path.join(ROOT, "listings.html"), encoding="utf8").read()
    out = []
    for cls, attr, body in re.findall(r'<article class="card([^"]*)"([^>]*)>(.*?)</article>', s, re.S):
        if "sold" in cls or "hidden" in attr:
            continue
        m = re.search(r'href="listing/([a-z0-9-]+)\.html"', body); d = re.search(r'href="(https://drive\.google\.com/[^"]+)"', body)
        if m and d:
            out.append((m.group(1), d.group(1).replace("&amp;", "&")))
    return out


def photos(slug):
    d = os.path.join(ROOT, "img/listing", slug)
    return sorted([os.path.join(d, f) for f in os.listdir(d) if re.search(r"\.(jpe?g|png|webp)$", f, re.I)]) if os.path.isdir(d) else []


def run(slug, url):
    have = photos(slug)
    need = MAX - len(have)
    if need <= 0:
        return "sudah %d foto" % len(have)
    hashes = [dp.dhash(ImageOps.exif_transpose(Image.open(p))) for p in have]
    try:
        entries = gdown.download_folder(url=url, skip_download=True, quiet=True, remaining_ok=True)
    except TypeError:
        entries = gdown.download_folder(url=url, skip_download=True, quiet=True)
    if not entries:
        raise RuntimeError("folder kosong / tidak bisa dibuka")
    files = [e for e in entries if not dp.VIDEO.search(os.path.basename(e.path))]
    shot = lambda e: 1 if re.search(r"screenshot|screen ?shot|tangkapan", os.path.basename(e.path), re.I) else 0
    files.sort(key=lambda e: (shot(e), dp.natkey(os.path.basename(e.path))))
    out = os.path.join(ROOT, "img/extra", slug)
    shutil.rmtree(out, ignore_errors=True); os.makedirs(out)
    tmp = tempfile.mkdtemp(); n = 0; skipped = []
    try:
        for e in files[:30]:
            if n >= need + 3:  # beberapa cadangan untuk dipilih
                break
            dst = os.path.join(tmp, "f")
            try:
                gdown.download(id=e.id, output=dst, quiet=True)
                im = ImageOps.exif_transpose(Image.open(dst)).convert("RGB")
            except Exception as x:
                skipped.append("gagal:" + os.path.basename(e.path)); continue
            if dp.is_doc(im):
                skipped.append("dokumen:" + os.path.basename(e.path)); continue
            h = dp.dhash(im)
            if any(bin(h ^ x).count("1") <= 5 for x in hashes):
                continue
            hashes.append(h)
            if im.width > 1600:
                im = im.resize((1600, round(im.height * 1600 / im.width)), Image.LANCZOS)
            n += 1
            im.save(os.path.join(out, "%02d.jpg" % n), "JPEG", quality=78, optimize=True, progressive=True)
            open(os.path.join(out, "%02d.txt" % n), "w").write(os.path.basename(e.path))
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    if not n:
        shutil.rmtree(out, ignore_errors=True)
    return "%d kandidat (punya %d, butuh %d)%s" % (n, len(have), need, (" · lewati " + ", ".join(skipped[:5])) if skipped else "")


def main():
    arg = sys.argv[1] if len(sys.argv) > 1 else "1/1"
    todo = [x for x in live_with_drive() if len(photos(x[0])) < MAX]
    if re.match(r"^\d+/\d+$", arg):
        k, m = map(int, arg.split("/")); todo = todo[k - 1::m]
    elif "=" in arg:
        # slug=URL-folder-Drive (listing baru yang link Drive-nya tidak ditampilkan di kartu)
        todo = [tuple(p.split("=", 1)) for p in arg.split(",") if "=" in p]
    else:
        want = set(arg.split(",")); todo = [x for x in todo if x[0] in want]
    log = {}
    for slug, url in todo:
        try:
            log[slug] = run(slug, url)
        except Exception as x:
            log[slug] = "GAGAL: " + str(x)[:200]
        print(slug, "→", log[slug], flush=True)
    os.makedirs(os.path.join(ROOT, "img/extra"), exist_ok=True)
    lf = os.path.join(ROOT, "img/extra/log.json")
    old = json.load(open(lf)) if os.path.exists(lf) else {}
    old.update(log); json.dump(old, open(lf, "w"), indent=1, ensure_ascii=False)


if __name__ == "__main__":
    main()
