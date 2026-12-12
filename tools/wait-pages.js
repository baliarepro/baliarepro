// Tunggu sampai GitHub Pages menyajikan gambar posting terbaru (img/ig/...) sebelum diposting.
// Masalah 12 Des 2026: workflow Instagram berjalan tepat setelah "Build website" meng-commit gambar baru,
// tetapi Pages belum selesai deploy (±1–2 menit), sehingga Instagram/Threads mengambil gambar LAMA
// (mis. harga lama setelah harga turun). Skrip ini membandingkan sha1 file lokal dengan file online
// untuk gambar img/ig yang berubah di beberapa commit terakhir; maks. ±8 menit, lalu lanjut saja.
const fs = require("fs");
const crypto = require("crypto");
const { execSync } = require("child_process");

const SITE = "https://baliareproperty.com/";
const MAX_MS = 8 * 60 * 1000;

function changedFiles() {
  try { execSync("git fetch -q --deepen=15 origin main", { stdio: "ignore" }); } catch (e) {}
  let out = "";
  try { out = execSync("git log -15 --name-only --format= -- img/ig", { encoding: "utf8" }); } catch (e) { return []; }
  return [...new Set(out.split("\n").map((s) => s.trim()).filter((f) => /\.jpe?g$/i.test(f) && fs.existsSync(f)))];
}

const sha = (buf) => crypto.createHash("sha1").update(buf).digest("hex");

async function remoteSha(file) {
  try {
    const r = await fetch(SITE + file + "?cb=" + Date.now(), { cache: "no-store" });
    if (!r.ok) return null;
    return sha(Buffer.from(await r.arrayBuffer()));
  } catch (e) { return null; }
}

(async () => {
  let files = changedFiles();
  if (!files.length) { console.log("wait-pages: tidak ada gambar img/ig yang baru berubah"); return; }
  const want = Object.fromEntries(files.map((f) => [f, sha(fs.readFileSync(f))]));
  console.log("wait-pages: memeriksa " + files.length + " gambar");
  const t0 = Date.now();
  while (files.length && Date.now() - t0 < MAX_MS) {
    const left = [];
    for (let i = 0; i < files.length; i += 8) {
      const part = files.slice(i, i + 8);
      const res = await Promise.all(part.map(remoteSha));
      part.forEach((f, j) => { if (res[j] !== want[f]) left.push(f); });
    }
    files = left;
    if (!files.length) break;
    console.log("wait-pages: " + files.length + " gambar belum online (mis. " + files[0] + "), tunggu 20 dtk");
    await new Promise((r) => setTimeout(r, 20000));
  }
  if (files.length) console.log("wait-pages: batas waktu habis, lanjut posting (" + files.length + " gambar belum cocok)");
  else console.log("wait-pages: semua gambar sudah online (" + Math.round((Date.now() - t0) / 1000) + " dtk)");
  // Beri jeda kecil agar CDN di depan Pages ikut segar.
  await new Promise((r) => setTimeout(r, 15000));
})();
