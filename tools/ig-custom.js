// Posting khusus ke Instagram + (opsional) Facebook Page, Telegram, Story IG/FB — dari folder di repo.
// (permintaan pemilik 22 Des 2026; FB/Telegram/Story/jadwal ditambah 24 Des 2026 untuk ucapan Natal & Tahun Baru)
// Pakai: node tools/ig-custom.js <folder-relatif>   (mis. img/posting/natal-2026)
// Isi folder:
//   *.jpg (bukan story*) = gambar feed, urut nama (1 = foto tunggal, 2–10 = carousel)
//   ig-caption.txt       = caption Instagram (≤2200 karakter, maks. 5 hashtag) — wajib
//   fb-caption.txt       = caption Facebook (opsional; default = ig-caption.txt)
//   tg-caption.txt       = caption Telegram (opsional; default = ig-caption.txt tanpa hashtag, ≤1024)
//   story.jpg            = gambar Story 1080×1920 (opsional)
//   channels.txt         = kanal yang dipakai, mis. "ig fb tg story" (default: "ig")
//   jadwal.txt           = waktu tayang ISO, mis. 2026-12-24T18:00:00+08:00 (opsional; sebelum waktunya dilewati)
// Status: tools/ig-custom-state.json { posted: {folder: {ig, fb, tg, story, fbStory}}, errors }.
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, ".."), BASE = "https://baliareproperty.com/";
const STATE = path.join(ROOT, "tools/ig-custom-state.json");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const read = (f, d) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { return d; } };
const txt = (f) => { try { return fs.readFileSync(f, "utf8").trim(); } catch (e) { return ""; } };
const due = (folder) => { const j = txt(path.join(ROOT, folder, "jadwal.txt")); return !j || Date.now() >= Date.parse(j); };
async function online(urls) {
  for (let i = 0; i < 40; i++) {
    const ok = (await Promise.all(urls.map((u) => fetch(u, { method: "HEAD" }).then((r) => r.ok, () => false)))).every(Boolean);
    if (ok) return; await wait(15000);
  }
  throw new Error("Gambar belum online di Pages");
}
(async () => {
  const folder = (process.argv[2] || "").replace(/^\/+|\/+$/g, "");
  if (process.argv[3] === "due") { process.exit(due(folder) ? 0 : 3); } // dipakai workflow untuk cek jadwal
  const dir = path.join(ROOT, folder), st = read(STATE, { posted: {}, errors: {} });
  if (!folder || !fs.existsSync(path.join(dir, "ig-caption.txt"))) throw new Error("ig-caption.txt tidak ada di " + folder);
  if (!due(folder)) { console.log("Belum waktunya (" + txt(path.join(dir, "jadwal.txt")) + "):", folder); return; }
  let rec = st.posted[folder] || {};
  if (rec.id && !rec.ig) rec = { ig: { id: rec.id, permalink: rec.permalink, at: rec.at } }; // format lama
  st.posted[folder] = rec;
  const ch = (txt(path.join(dir, "channels.txt")) || "ig").toLowerCase().split(/[\s,]+/).filter(Boolean);
  const igCap = txt(path.join(dir, "ig-caption.txt"));
  if (igCap.length > 2200) throw new Error("Caption IG > 2200 karakter");
  if ((igCap.match(/#[\p{L}\p{N}_]+/gu) || []).length > 5) throw new Error("Maks. 5 hashtag");
  const files = fs.readdirSync(dir).filter((f) => /\.jpe?g$/i.test(f) && !/^story/i.test(f)).sort();
  if (!files.length || files.length > 10) throw new Error("Butuh 1–10 gambar JPG feed");
  const v = Date.now().toString(36), urls = files.map((f) => BASE + folder + "/" + f + "?v=" + v);
  const storyUrl = fs.existsSync(path.join(dir, "story.jpg")) ? BASE + folder + "/story.jpg?v=" + v : "";
  await online(storyUrl ? urls.concat(storyUrl) : urls);
  const save = () => fs.writeFileSync(STATE, JSON.stringify(st, null, 2) + "\n");
  const run = async (key, fn) => {
    if (rec[key] || !ch.includes(key === "fbStory" ? "story" : key)) return;
    try { rec[key] = await fn(); delete st.errors[folder + ":" + key]; console.log("✓", key, rec[key].permalink || rec[key].id); }
    catch (e) { st.errors[folder + ":" + key] = { at: new Date().toISOString(), msg: e.message.slice(0, 300) }; console.log("✗", key, e.message); }
    save();
  };
  let IGc = null;
  const ig = async () => { if (!IGc) { const IG = require("./ig-post.js"); IGc = { IG, ...(await IG.connect(read(path.join(ROOT, "tools/ig-state.json"), {}))) }; } return IGc; };
  await run("ig", async () => {
    if (!process.env.IG_TOKEN) throw new Error("Secret IG_TOKEN belum diatur");
    const { IG, igId, token } = await ig(); let creation;
    if (urls.length === 1) creation = (await IG.api("POST", igId + "/media", { image_url: urls[0], caption: igCap }, token)).id;
    else {
      const kids = [];
      for (const u of urls) kids.push((await IG.api("POST", igId + "/media", { image_url: u, is_carousel_item: "true" }, token)).id);
      for (const k of kids) await IG.ready(k, token);
      creation = (await IG.api("POST", igId + "/media", { media_type: "CAROUSEL", children: kids.join(","), caption: igCap }, token)).id;
    }
    await IG.ready(creation, token);
    const pub = await IG.api("POST", igId + "/media_publish", { creation_id: creation }, token);
    let permalink = ""; try { permalink = (await IG.api("GET", pub.id, { fields: "permalink" }, token)).permalink || ""; } catch (e) {}
    return { id: pub.id, permalink, at: new Date().toISOString() };
  });
  await run("story", async () => {
    if (!storyUrl) throw new Error("story.jpg tidak ada");
    const { IG, igId, token } = await ig();
    const c = (await IG.api("POST", igId + "/media", { image_url: storyUrl, media_type: "STORIES" }, token)).id;
    await IG.ready(c, token);
    const pub = await IG.api("POST", igId + "/media_publish", { creation_id: c }, token);
    return { id: pub.id, at: new Date().toISOString() };
  });
  const FB = require("./fb-post.js");
  await run("fb", async () => {
    const pg = await FB.page(); if (!pg) throw new Error("Token Facebook belum diatur");
    const msg = txt(path.join(dir, "fb-caption.txt")) || igCap, ids = [];
    for (const u of urls) ids.push((await FB.api("POST", pg.id + "/photos", { url: u, published: "false" }, pg.token)).id);
    const params = { message: msg }; ids.forEach((id, i) => { params[`attached_media[${i}]`] = JSON.stringify({ media_fbid: id }); });
    const r = await FB.api("POST", pg.id + "/feed", params, pg.token);
    let permalink = ""; try { permalink = (await FB.api("GET", r.id, { fields: "permalink_url" }, pg.token)).permalink_url || ""; } catch (e) {}
    return { id: r.id, permalink, at: new Date().toISOString() };
  });
  await run("fbStory", async () => {
    if (!storyUrl) throw new Error("story.jpg tidak ada");
    const pg = await FB.page(); if (!pg) throw new Error("Token Facebook belum diatur");
    const photo = (await FB.api("POST", pg.id + "/photos", { url: storyUrl, published: "false" }, pg.token)).id;
    const r = await FB.api("POST", pg.id + "/photo_stories", { photo_id: photo }, pg.token);
    return { id: r.post_id || r.id || photo, at: new Date().toISOString() };
  });
  await run("tg", async () => {
    if (!process.env.TELEGRAM_BOT_TOKEN) throw new Error("Secret TELEGRAM_BOT_TOKEN belum diatur");
    let cap = txt(path.join(dir, "tg-caption.txt")) || igCap.split("\n").filter((l) => !/^\s*#/.test(l)).join("\n").replace(/\n{3,}/g, "\n\n").trim();
    if (cap.length > 1024) cap = cap.slice(0, 1020) + "…";
    const chat = process.env.TELEGRAM_CHAT || "@baliareproperty";
    const body = urls.length > 1 ? { method: "sendMediaGroup", b: { chat_id: chat, media: urls.map((u, i) => ({ type: "photo", media: u, ...(i ? {} : { caption: cap }) })) } }
      : { method: "sendPhoto", b: { chat_id: chat, photo: urls[0], caption: cap } };
    const r = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/${body.method}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body.b) });
    const j = await r.json(); if (!j.ok) throw new Error(j.description || r.status);
    const m = Array.isArray(j.result) ? j.result[0] : j.result, user = m.chat && m.chat.username;
    return { id: m.message_id, permalink: user ? `https://t.me/${user}/${m.message_id}` : "", at: new Date().toISOString() };
  });
})().catch((e) => { console.error(e.message); process.exit(1); });
