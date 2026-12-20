// Salin posting Instagram ke Threads (Meta Threads API, graph.threads.com).
// Semua yang sudah tayang di Instagram — listing (tools/ig-state.json → posted) dan carousel mingguan
// (tools/ig-weekly-state.json → posts) — diposting juga ke Threads dengan gambar yang sama, caption ringkas ≤500 karakter.
// Dijalankan setelah langkah posting di .github/workflows/instagram.yml dan instagram-weekly.yml.
// Butuh secret THREADS_TOKEN (token long-lived Threads). Tanpa secret: keluar diam-diam.
// Status: tools/threads-state.json { posted: {slug}, weekly: {tanggal}, token (terenkripsi), tokenRefreshedAt, errors }.
const fs = require("fs");
// Penanda versi gambar per jalan: mencegah Instagram/Threads/Facebook/Telegram mengambil gambar lama dari cache CDN
// (mis. setelah harga turun, gambar slide baru tetapi URL sama) — perbaikan 8 Des 2026.
const IMG_V = Date.now().toString(36);
const path = require("path");
const crypto = require("crypto");
const { parseCard } = require("./ig-images.js");

const ROOT = path.resolve(__dirname, "..");
const BASE = "https://baliareproperty.com/";
const API = "https://graph.threads.com/v1.0/";
// Penanda sumber kunjungan (permintaan pemilik 19 Des 2026): klik dari posting Threads — termasuk yang tampil di IG/FB — tercatat "threads" di statistik pengunjung.
const UTM = "?utm_source=threads&utm_medium=social";
const utm = (t) => t.replace(/https:\/\/baliareproperty\.com\/[^\s)]*/g, (u) => /utm_/.test(u) ? u : u + (u.includes("?") ? "&" : "?") + UTM.slice(1));
const STATE = path.join(ROOT, "tools/threads-state.json");
const MAX_PER_RUN = 2;
// Putar ulang (permintaan pemilik 18 Des 2026): bila tidak ada listing baru / harga turun, listing tampil & belum terjual
// yang paling lama tidak tayang di Threads (min. REPOST_DAYS hari) diposting ulang dengan baris "✅ MASIH TERSEDIA".
// 1 per jalan, maks. REPOST_PER_DAY per hari WITA, hanya pada jalan terjadwal/manual (bukan setelah build). Dicatat di state.reposts.
const REPOST_DAYS = 10, REPOST_PER_DAY = 2;
const wita = (t) => new Date(Date.parse(t) + 8 * 36e5).toISOString().slice(0, 10);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const read = (f, d) => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, f), "utf8")); } catch (e) { return d; } };
const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const tglIndo = (d) => { const [y, m, dd] = d.split("-").map(Number); return `${dd} ${BULAN[m - 1]} ${y}`; };

// Batas Threads 500 karakter (emoji dihitung sebagai byte UTF-8) → pakai byte UTF-8 agar aman.
const bytes = (s) => Buffer.byteLength(s, "utf8");
function fit(head, body, tail) {
  // head & tail wajib; baris body dibuang dari belakang bila terlalu panjang
  let lines = body.slice();
  const join = () => [head, ...lines, tail].filter(Boolean).join("\n");
  while (lines.length && bytes(join()) > 500) lines.pop();
  let t = join();
  while (bytes(t) > 500) t = t.slice(0, -2);
  return t;
}

// ---------- Topik Threads (1 per posting, lewat parameter topic_tag) ----------
// Sejak 11 Nov 2026 atas permintaan pemilik: topik luas "Bali" / "Real Estate" (sebelumnya #PropertiBali).
// Villa → Bali (pembaca ekspat & gaya hidup); tanah, rumah, komersial → Real Estate; berita & edukasi mingguan → Bali.
const topicFor = (t) => (t.kind === "weekly" ? "Bali" : t.l && t.l.type === "villa" ? "Bali" : "Real Estate");

function dealWord(t) { const s = /disewakan|\bsewa\b|for lease|for rent/i.test(t), j = /dijual/i.test(t); return /over kontrak/i.test(t) ? "OVER KONTRAK" : s && j ? "DIJUAL / DISEWAKAN" : s ? "DISEWAKAN" : "DIJUAL"; }
// ---------- Caption ----------
function listingText(l, drop, again) {
  const d = parseCard(l.html);
  const main = d.prices.find((p) => p.hl) || d.prices[d.prices.length - 1];
  const pick = ["Luas tanah", "Luas bangunan", "Kamar tidur", "Sertifikat", "Legalitas", "ITR", "ITR / Zonasi", "Zona", "Zonasi", "Posisi", "View"];
  const specs = pick.map((k) => d.specs.find((s) => s[0] === k)).filter(Boolean).slice(0, 4);
  const head = drop ? `🔻 HARGA TURUN · ${l.title}\n📍 ${l.eyebrow}, Bali` : again ? `✅ MASIH TERSEDIA · ${l.title}\n📍 ${l.eyebrow}, Bali` : `🏝️ ${dealWord(l.title)} · ${l.title}\n📍 ${l.eyebrow}, Bali`;
  const body = [];
  if (drop && drop.from) body.push(`Sebelumnya ${drop.from.replace(/\s+/g, " ")} → sekarang ${drop.to.replace(/\s+/g, " ")}`);
  if (main) body.push(`💰 ${main.label}: ${main.value}`);
  if (specs.length) body.push(specs.map((s) => `${s[0]}: ${s[1]}`).join(" · "));
  d.points.slice(0, 2).forEach((p) => body.push(`✓ ${p}`));
  const tail = `\nDetail, foto & PDF: ${BASE}listing/${l.slug}.html${UTM}\nWA Bagoes: +62 812 868 080`;
  return fit(head, body, tail);
}

function weeklyText(date, w) {
  if (w.kind === "news") {
    const { NEWS } = require("./news-content.js");
    const items = w.items.map((s) => NEWS.find((n) => n.slug === s)).filter(Boolean);
    const head = `📰 Berita Properti Bali Minggu Ini · ${tglIndo(date)}`;
    const body = items.map((n, i) => `${i + 1}. ${n.id.title}`);
    const tail = `\nBaca lengkap: ${BASE}news.html${UTM}\nRingkasan berita, bukan nasihat investasi.`;
    return fit(head, body, tail);
  }
  const { EDU } = require("./ig-edu-content.js");
  const e = EDU.find((x) => x.slug === w.items[0]);
  if (!e) return `Aturan properti di Bali\n${BASE}`;
  const head = `📘 ${e.title}`;
  const body = e.slides.map((s) => `• ${s.h}: ${s.pts[0]}`);
  const tail = `\n${e.note}\nTanah & villa dijual di Bali: ${BASE}\nWA: +62 812 868 080`;
  return fit(head, body, tail);
}

// ---------- Token ----------
const key = () => crypto.createHash("sha256").update("bap-th:" + process.env.THREADS_TOKEN).digest();
function enc(t) {
  const iv = crypto.randomBytes(12), c = crypto.createCipheriv("aes-256-gcm", key(), iv);
  const data = Buffer.concat([c.update(t, "utf8"), c.final()]);
  return { iv: iv.toString("base64"), tag: c.getAuthTag().toString("base64"), data: data.toString("base64") };
}
function dec(o) {
  try {
    const d = crypto.createDecipheriv("aes-256-gcm", key(), Buffer.from(o.iv, "base64"));
    d.setAuthTag(Buffer.from(o.tag, "base64"));
    return Buffer.concat([d.update(Buffer.from(o.data, "base64")), d.final()]).toString("utf8");
  } catch (e) { return null; }
}

async function api(method, p, params, token) {
  const body = new URLSearchParams({ ...(params || {}), access_token: token });
  const r = method === "GET" ? await fetch(API + p + "?" + body) : await fetch(API + p, { method, body });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error(`${method} ${p}: ${(j.error && j.error.message) || r.status}`);
  return j;
}
async function ready(id, token) {
  for (let i = 0; i < 20; i++) {
    await wait(i ? 6000 : 3000);
    let s;
    try { s = (await api("GET", id, { fields: "status,error_message" }, token)); } catch (e) { await wait(30000); return; }
    if (s.status === "FINISHED" || s.status === "PUBLISHED") return;
    if (s.status === "ERROR" || s.status === "EXPIRED") throw new Error("Container " + id + ": " + (s.error_message || s.status));
  }
  throw new Error("Container " + id + " belum siap");
}

async function post(uid, token, urls, text, topic) {
  try { return await postOnce(uid, token, urls, text, topic); }
  catch (e) { // bila topik dengan spasi ditolak, coba tanpa spasi
    if (topic && /\s/.test(topic) && /topic/i.test(e.message)) return postOnce(uid, token, urls, text, topic.replace(/\s+/g, ""));
    throw e;
  }
}
async function postOnce(uid, token, urls, text, topic) {
  const tt = topic ? { topic_tag: topic } : {};
  let creation;
  if (urls.length === 1) {
    creation = (await api("POST", uid + "/threads", { media_type: "IMAGE", image_url: urls[0], text, ...tt }, token)).id;
  } else {
    const kids = [];
    for (const u of urls.slice(0, 20)) kids.push((await api("POST", uid + "/threads", { media_type: "IMAGE", image_url: u, is_carousel_item: "true" }, token)).id);
    for (const k of kids) await ready(k, token);
    creation = (await api("POST", uid + "/threads", { media_type: "CAROUSEL", children: kids.join(","), text, ...tt }, token)).id;
  }
  await ready(creation, token);
  const pub = await api("POST", uid + "/threads_publish", { creation_id: creation }, token);
  let permalink = "";
  try { permalink = (await api("GET", pub.id, { fields: "permalink" }, token)).permalink || ""; } catch (e) {}
  return { id: pub.id, permalink, at: new Date().toISOString() };
}

// --only=listings (default, dari instagram.yml) atau --only=weekly (dari instagram-weekly.yml).
// Keduanya menulis file status berbeda agar dua workflow tidak bentrok saat commit.
const ONLY = ((process.argv.find((a) => a.startsWith("--only=")) || "--only=listings").slice(7));
const WSTATE = path.join(ROOT, "tools/threads-weekly-state.json");

async function main() {
  const state = read("tools/threads-state.json", {});
  state.posted = state.posted || {}; state.errors = state.errors || {};
  const wstate = read("tools/threads-weekly-state.json", null) || { weekly: state.weekly || {}, errors: {} };
  delete state.weekly;
  const save = () => {
    if (ONLY === "weekly") fs.writeFileSync(WSTATE, JSON.stringify(wstate, null, 2) + "\n");
    else fs.writeFileSync(STATE, JSON.stringify(state, null, 2) + "\n");
  };
  if (!process.env.THREADS_TOKEN) { console.log("Secret THREADS_TOKEN belum diatur — posting Threads dilewati."); return; }

  let token = (state.token && dec(state.token)) || process.env.THREADS_TOKEN;
  const me = await api("GET", "me", { fields: "id,username" }, token);
  console.log("Akun Threads: @" + me.username);
  // Perpanjang token tiap 7 hari (berlaku 60 hari sejak diperpanjang; token harus berumur ≥24 jam). Hanya di mode listings.
  if (ONLY !== "weekly") {
    if (!state.tokenSeenAt) { state.tokenSeenAt = new Date().toISOString(); save(); }
    const since = Date.parse(state.tokenRefreshedAt || state.tokenSeenAt);
    if (Date.now() - since > 7 * 864e5) {
      try {
        const r = await (await fetch(`https://graph.threads.com/refresh_access_token?grant_type=th_refresh_token&access_token=${encodeURIComponent(token)}`)).json();
        if (r.access_token) { token = r.access_token; state.token = enc(token); state.tokenRefreshedAt = new Date().toISOString(); console.log("Token Threads diperpanjang."); }
        else console.log("Refresh token Threads dilewati:", (r.error && r.error.message) || "tanpa token");
      } catch (e) { console.log("Refresh token Threads gagal:", e.message); }
      save();
    }
  }

  const todo = [];
  // Carousel mingguan dulu (lebih jarang & bergantung waktu)
  if (ONLY === "weekly") {
    const wk = read("tools/ig-weekly-state.json", {}).posts || {};
    for (const date of Object.keys(wk).sort()) if (!wstate.weekly[date]) todo.push({ kind: "weekly", date, w: wk[date] });
  } else {
  // Listing yang sudah tayang di Instagram, urut waktu posting IG
  const ig = read("tools/ig-state.json", {}).posted || {};
  const { listings } = require("./ig-post.js");
  const live = new Map(listings().filter((l) => !l.hidden && !l.sold).map((l) => [l.slug, l]));
  // Harga turun (listing-meta.json) → diposting ulang dulu dengan baris "🔻 HARGA TURUN"
  state.drops = state.drops || {};
  const meta = read("tools/listing-meta.json", {});
  for (const [slug, m] of Object.entries(meta)) {
    const d = m.drop; if (!d || !live.has(slug) || !state.posted[slug]) continue;
    const sent = Math.max(Date.parse(state.posted[slug].at || 0) || 0, Date.parse((state.drops[slug] || {}).at || 0) || 0);
    if (Date.now() - Date.parse(d.at) <= 30 * 864e5 && Date.parse(d.ts || d.at + "T00:00:00+08:00") > sent) todo.push({ kind: "listing", slug, l: live.get(slug), drop: d });
  }
  Object.entries(ig).sort((a, b) => (a[1].at || "").localeCompare(b[1].at || ""))
    .forEach(([slug]) => { if (!state.posted[slug] && live.has(slug)) todo.push({ kind: "listing", slug, l: live.get(slug) }); });
  // Tidak ada yang baru → putar ulang 1 listing
  state.reposts = state.reposts || {};
  const ev = process.env.GITHUB_EVENT_NAME || "";
  const today = wita(new Date().toISOString());
  const doneToday = Object.values(state.reposts).filter((r) => r.at && wita(r.at) === today).length;
  if (!todo.length && (ev === "schedule" || ev === "workflow_dispatch" || process.env.THREADS_REPOST) && doneToday < REPOST_PER_DAY) {
    const last = (slug) => Math.max(...[state.posted[slug], state.drops[slug], state.reposts[slug]].map((r) => Date.parse((r || {}).at || 0) || 0));
    const c = [...live.values()].filter((l) => state.posted[l.slug] && fs.existsSync(path.join(ROOT, "img/ig", l.slug, "meta.json")) && Date.now() - last(l.slug) >= REPOST_DAYS * 864e5)
      .sort((a, b) => last(a.slug) - last(b.slug))[0];
    if (c) todo.push({ kind: "listing", slug: c.slug, l: c, again: true });
    else console.log("Putar ulang Threads: belum ada listing yang cukup lama (min. " + REPOST_DAYS + " hari).");
  } else if (!todo.length) console.log(`Putar ulang Threads dilewati (event ${ev || "-"}, hari ini ${doneToday}/${REPOST_PER_DAY}).`);
  }

  if (!todo.length) { console.log("Tidak ada yang perlu diposting ke Threads."); return; }
  for (const t of todo.slice(0, MAX_PER_RUN)) {
    const k = t.kind === "weekly" ? "weekly:" + t.date : t.slug;
    if (t.again) console.log("Putar ulang Threads: " + t.slug);
    try {
      let urls, text;
      if (t.kind === "weekly") {
        const meta = read(`img/ig-weekly/${t.date}/meta.json`, null);
        if (!meta) throw new Error("meta.json carousel mingguan tidak ditemukan");
        urls = Array.from({ length: meta.images }, (_, i) => `${BASE}img/ig-weekly/${t.date}/${i + 1}.jpg`);
        text = weeklyText(t.date, t.w);
      } else {
        const meta = read(`img/ig/${t.slug}/meta.json`, null);
        if (!meta) throw new Error("gambar Instagram belum ada");
        urls = Array.from({ length: meta.images || 1 }, (_, i) => `${BASE}img/ig/${t.slug}/${i + 1}.jpg?v=${IMG_V}`);
        text = listingText(t.l, t.drop, t.again);
      }
      const r = await post(me.id, token, urls, text, topicFor(t));
      r.topic = topicFor(t);
      if (t.kind === "weekly") { wstate.weekly[t.date] = r; delete wstate.errors[k]; } else if (t.again) { state.reposts[t.slug] = r; delete state.errors[k];
      } else if (t.drop) { state.drops[t.slug] = r; delete state.errors[k]; } else { state.posted[t.slug] = r; delete state.errors[k]; }
      console.log(`✓ ${k} → ${r.permalink || r.id}`);
    } catch (e) {
      console.log(`✗ ${k}: ${e.message}`);
      (t.kind === "weekly" ? wstate : state).errors[k] = { msg: e.message.slice(0, 300), at: new Date().toISOString() };
    }
    save();
  }
}

module.exports = { listingText, weeklyText, api, ready, dec, read, post, utm, UTM };
if (require.main === module) main().catch((e) => { console.error(e.message); process.exit(1); });
