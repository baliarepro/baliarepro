// Posting khusus ke Instagram (permintaan pemilik 22 Des 2026): carousel dari folder di repo + ig-caption.txt.
// Pakai: node tools/ig-custom.js <folder-relatif>   (mis. img/posting/telegram-promo-2026-12)
// Gambar = file *.jpg di folder (urut nama, 2–10 file = carousel, 1 file = foto tunggal), dilayani GitHub Pages; menunggu sampai online.
// Token & akun sama dengan ig-post.js (secret IG_TOKEN / token tersimpan di ig-state.json). Status: tools/ig-custom-state.json.
const fs = require("fs"), path = require("path");
const IG = require("./ig-post.js");
const ROOT = path.resolve(__dirname, ".."), BASE = "https://baliareproperty.com/";
const STATE = path.join(ROOT, "tools/ig-custom-state.json");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const read = (f, d) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { return d; } };
(async () => {
  const folder = (process.argv[2] || "").replace(/^\/+|\/+$/g, "");
  const st = read(STATE, { posted: {}, errors: {} });
  const capFile = path.join(ROOT, folder, "ig-caption.txt");
  if (!folder || !fs.existsSync(capFile)) throw new Error("ig-caption.txt tidak ada di " + folder);
  if (st.posted[folder]) { console.log("Sudah diposting di IG:", st.posted[folder].permalink); return; }
  if (!process.env.IG_TOKEN) { console.log("Secret IG_TOKEN belum diatur — dilewati."); return; }
  const caption = fs.readFileSync(capFile, "utf8").trim();
  if (caption.length > 2200) throw new Error("Caption IG > 2200 karakter");
  if ((caption.match(/#[\p{L}\p{N}_]+/gu) || []).length > 5) throw new Error("Maks. 5 hashtag");
  const files = fs.readdirSync(path.join(ROOT, folder)).filter((f) => /\.jpe?g$/i.test(f)).sort();
  if (!files.length || files.length > 10) throw new Error("Butuh 1–10 gambar JPG");
  const v = Date.now().toString(36), urls = files.map((f) => BASE + folder + "/" + f + "?v=" + v);
  for (let i = 0; i < 40; i++) { // tunggu GitHub Pages
    const ok = (await Promise.all(urls.map((u) => fetch(u, { method: "HEAD" }).then((r) => r.ok, () => false)))).every(Boolean);
    if (ok) break; if (i === 39) throw new Error("Gambar belum online di Pages"); await wait(15000);
  }
  const { igId, token } = await IG.connect(read(path.join(ROOT, "tools/ig-state.json"), {}));
  try {
    let creation;
    if (urls.length === 1) creation = (await IG.api("POST", igId + "/media", { image_url: urls[0], caption }, token)).id;
    else {
      const kids = [];
      for (const u of urls) kids.push((await IG.api("POST", igId + "/media", { image_url: u, is_carousel_item: "true" }, token)).id);
      for (const k of kids) await IG.ready(k, token);
      creation = (await IG.api("POST", igId + "/media", { media_type: "CAROUSEL", children: kids.join(","), caption }, token)).id;
    }
    await IG.ready(creation, token);
    const pub = await IG.api("POST", igId + "/media_publish", { creation_id: creation }, token);
    let permalink = "";
    try { permalink = (await IG.api("GET", pub.id, { fields: "permalink" }, token)).permalink || ""; } catch (e) {}
    st.posted[folder] = { id: pub.id, permalink, at: new Date().toISOString() }; delete st.errors[folder];
    console.log("Tayang di Instagram:", permalink);
  } catch (e) { st.errors[folder] = { at: new Date().toISOString(), msg: e.message }; fs.writeFileSync(STATE, JSON.stringify(st, null, 2) + "\n"); throw e; }
  fs.writeFileSync(STATE, JSON.stringify(st, null, 2) + "\n");
})().catch((e) => { console.error(e.message); process.exit(1); });
