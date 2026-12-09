// Posting khusus ke Threads (permintaan pemilik 8 Des 2026): carousel/gambar dari folder di repo + caption.txt.
// Pakai: node tools/threads-custom.js <folder-relatif> [topik]   (mis. img/posting/total-listing-2026-12 Bali)
// Folder berisi poll.json → posting teks + polling (tanpa gambar).
// Gambar = file *.jpg/*.png di folder (urut nama), dilayani GitHub Pages; menunggu sampai URL bisa dibuka.
// Status: tools/threads-custom-state.json { posted: {folder: {id, permalink, at}}, errors }.
const fs = require("fs"), path = require("path");
const { api, ready, dec, read, post } = require("./threads-post.js");
const ROOT = path.resolve(__dirname, ".."), BASE = "https://baliareproperty.com/";
const STATE = path.join(ROOT, "tools/threads-custom-state.json");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// Posting teks + polling (poll.json: {"options": ["…", "…", …]}).
async function postPoll(uid, token, text, topic, options) {
  const pa = {}; options.forEach((o, i) => { pa["option_" + "abcd"[i]] = o; });
  const creation = (await api("POST", uid + "/threads", { media_type: "TEXT", text, poll_attachment: JSON.stringify(pa), ...(topic ? { topic_tag: topic } : {}) }, token)).id;
  await ready(creation, token);
  const pub = await api("POST", uid + "/threads_publish", { creation_id: creation }, token);
  let permalink = "";
  try { permalink = (await api("GET", pub.id, { fields: "permalink" }, token)).permalink || ""; } catch (e) {}
  return { id: pub.id, permalink, at: new Date().toISOString() };
}
(async () => {
  const folder = (process.argv[2] || "").replace(/^\/+|\/+$/g, ""), topic = process.argv[3] || "Bali";
  const st = read("tools/threads-custom-state.json", { posted: {}, errors: {} });
  if (!folder || !fs.existsSync(path.join(ROOT, folder))) throw new Error("Folder tidak ada: " + folder);
  if (st.posted[folder]) { console.log("Sudah diposting:", st.posted[folder].permalink); return; }
  if (!process.env.THREADS_TOKEN) { console.log("Secret THREADS_TOKEN belum diatur — dilewati."); return; }
  const pollFile = path.join(ROOT, folder, "poll.json");
  const poll = fs.existsSync(pollFile) ? JSON.parse(fs.readFileSync(pollFile, "utf8")) : null;
  if (poll) { // polling hanya untuk posting teks (aturan Threads API): gambar di folder diabaikan
    const opts = poll.options || [];
    if (opts.length < 2 || opts.length > 4 || opts.some((o) => !o || [...o].length > 25)) throw new Error("poll.json: 2–4 opsi, masing-masing 1–25 karakter");
  }
  const files = poll ? [] : fs.readdirSync(path.join(ROOT, folder)).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();
  const text = fs.readFileSync(path.join(ROOT, folder, "caption.txt"), "utf8").trim();
  if (Buffer.byteLength(text) > 500) throw new Error("Caption > 500 byte");
  const v = Date.now().toString(36), urls = files.map((f) => BASE + folder + "/" + f + "?v=" + v);
  for (let i = 0; i < 40; i++) { // tunggu GitHub Pages
    const ok = (await Promise.all(urls.map((u) => fetch(u, { method: "HEAD" }).then((r) => r.ok, () => false)))).every(Boolean);
    if (ok) break; if (i === 39) throw new Error("Gambar belum online di Pages"); await wait(15000);
  }
  const ts = read("tools/threads-state.json", {});
  const token = (ts.token && dec(ts.token)) || process.env.THREADS_TOKEN;
  const me = await api("GET", "me", { fields: "id" }, token);
  try {
    const r = poll ? await postPoll(me.id, token, text, topic, poll.options) : await post(me.id, token, urls, text, topic);
    st.posted[folder] = r; delete st.errors[folder]; console.log("Tayang di Threads:", r.permalink);
  } catch (e) { st.errors[folder] = { at: new Date().toISOString(), msg: e.message }; fs.writeFileSync(STATE, JSON.stringify(st, null, 2) + "\n"); throw e; }
  fs.writeFileSync(STATE, JSON.stringify(st, null, 2) + "\n");
})().catch((e) => { console.error(e.message); process.exit(1); });
