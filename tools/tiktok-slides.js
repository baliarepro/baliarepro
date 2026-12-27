// Video TikTok dari gambar carousel (permintaan pemilik 28 Des 2026: berita mingguan & posting khusus juga ke TikTok).
// Aplikasi TikTok masih sandbox (draft tidak sampai ke HP), jadi video + caption disimpan di img/tiktok/ untuk diunggah manual
// dari tab Status admin ("Video TikTok siap unggah", daftar di img/tiktok/index.json).
//   node tools/tiktok-slides.js weekly                 → carousel mingguan terbaru (img/ig-weekly/<tanggal>/) → img/tiktok/mingguan-<tanggal>.mp4
//   node tools/tiktok-slides.js folder <dir> [nama]    → folder posting khusus (*.jpg, bukan story*) + ig-caption.txt → img/tiktok/posting-<nama>.mp4
//   node tools/tiktok-slides.js index                  → tulis ulang img/tiktok/index.json saja
// Video 1080×1920 (gambar 4:5 di tengah, latar gambar yang sama diburamkan), ±3,5 dtk per gambar, geser halus, audio senyap (pilih lagu di TikTok).
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const ROOT = path.resolve(__dirname, ".."), OUT = path.join(ROOT, "img/tiktok"), TMP = "/tmp/tt-slides";
const PER = 3.6, FADE = 0.5;

function capClean(c) { // link tidak bisa diklik di caption TikTok → arahkan ke bio
  return c.replace(/https?:\/\/\S+/g, "").replace(/baliareproperty\.com \(link di bio\)/g, "baliareproperty.com (link di bio)")
    .split("\n").map((l) => l.replace(/\s+$/, "")).join("\n").replace(/\n{3,}/g, "\n\n").trim().slice(0, 2200);
}
function render(imgs, name, caption) {
  fs.rmSync(TMP, { recursive: true, force: true }); fs.mkdirSync(TMP, { recursive: true }); fs.mkdirSync(OUT, { recursive: true });
  const frames = imgs.map((f, i) => {
    const o = path.join(TMP, i + ".jpg");
    execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", f, "-filter_complex",
      "[0]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=40:2,eq=brightness=-0.15[bg];[0]scale=1080:-2[fg];[bg][fg]overlay=0:(H-h)/2", "-q:v", "3", o]);
    return o;
  });
  const n = frames.length, per = n === 1 ? 6 : PER, dur = n * per - (n - 1) * FADE, args = ["-loglevel", "error", "-y"];
  frames.forEach((f) => args.push("-loop", "1", "-t", String(per), "-i", f));
  args.push("-f", "lavfi", "-t", String(dur), "-i", "anullsrc=r=44100:cl=stereo");
  let fc = "", last = "[0]";
  for (let i = 1; i < n; i++) { const lab = i === n - 1 ? "[v]" : `[x${i}]`; fc += `${last}[${i}]xfade=transition=slideleft:duration=${FADE}:offset=${(i * (per - FADE)).toFixed(2)}${lab};`; last = lab; }
  if (n === 1) fc = "[0]null[v];";
  fc += "[v]format=yuv420p[vo]";
  const mp4 = path.join(OUT, name + ".mp4");
  args.push("-filter_complex", fc, "-map", "[vo]", "-map", `${n}:a`, "-c:v", "libx264", "-preset", "veryfast", "-crf", "21", "-r", "30", "-c:a", "aac", "-shortest", "-movflags", "+faststart", mp4);
  execFileSync("ffmpeg", args);
  fs.writeFileSync(path.join(OUT, name + ".txt"), capClean(caption) + "\n");
  console.log("Video TikTok:", path.relative(ROOT, mp4), `(${n} gambar, ±${dur.toFixed(0)} dtk)`);
}
function index() { // daftar untuk admin, terbaru dulu
  if (!fs.existsSync(OUT)) return;
  const list = fs.readdirSync(OUT).filter((f) => f.endsWith(".mp4")).map((f) => {
    const b = f.slice(0, -4), st = fs.statSync(path.join(OUT, f));
    let at = st.mtime.toISOString(); try { at = execFileSync("git", ["log", "-1", "--format=%cI", "--", "img/tiktok/" + f], { cwd: ROOT }).toString().trim() || at; } catch (e) {}
    const cap = fs.existsSync(path.join(OUT, b + ".txt")) ? fs.readFileSync(path.join(OUT, b + ".txt"), "utf8").trim() : "";
    return { file: "img/tiktok/" + f, name: b, kind: /^mingguan-/.test(b) ? "mingguan" : /^posting-/.test(b) ? "posting" : "listing", at, mb: +(st.size / 1048576).toFixed(1), caption: cap };
  }).sort((a, b) => (b.at > a.at ? 1 : -1));
  fs.writeFileSync(path.join(OUT, "index.json"), JSON.stringify(list, null, 1) + "\n");
}
function prune(prefix, keep) {
  if (!fs.existsSync(OUT)) return;
  fs.readdirSync(OUT).filter((f) => f.startsWith(prefix) && f.endsWith(".mp4")).sort().reverse().slice(keep)
    .forEach((f) => { fs.rmSync(path.join(OUT, f)); fs.rmSync(path.join(OUT, f.slice(0, -4) + ".txt"), { force: true }); });
}
const [mode, a1, a2] = process.argv.slice(2);
if (mode === "weekly") {
  const W = path.join(ROOT, "img/ig-weekly"), d = fs.readdirSync(W).filter((x) => /^\d{4}-\d\d-\d\d$/.test(x)).sort().pop();
  const meta = JSON.parse(fs.readFileSync(path.join(W, d, "meta.json"), "utf8"));
  const imgs = fs.readdirSync(path.join(W, d)).filter((f) => /^\d+\.jpg$/.test(f)).sort((x, y) => parseInt(x) - parseInt(y)).map((f) => path.join(W, d, f));
  const name = "mingguan-" + d;
  if (fs.existsSync(path.join(OUT, name + ".mp4"))) console.log("Sudah ada:", name); else render(imgs, name, meta.caption || "");
  prune("mingguan-", 3); index();
} else if (mode === "folder") {
  const dir = path.resolve(ROOT, a1), name = "posting-" + (a2 || path.basename(dir));
  const imgs = fs.readdirSync(dir).filter((f) => /\.jpe?g$/i.test(f) && !/^story/i.test(f)).sort().map((f) => path.join(dir, f));
  const cap = ["tt-caption.txt", "ig-caption.txt", "caption.txt"].map((f) => path.join(dir, f)).find((f) => fs.existsSync(f));
  if (!imgs.length) throw new Error("Tidak ada gambar di " + a1);
  if (fs.existsSync(path.join(OUT, name + ".mp4"))) console.log("Sudah ada:", name); else render(imgs, name, cap ? fs.readFileSync(cap, "utf8") : "");
  prune("posting-", 3); index();
} else if (mode === "index") index();
else { console.log("Pakai: weekly | folder <dir> [nama] | index"); process.exit(1); }
