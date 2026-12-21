// Laporan mingguan "dilihat" per iklan (angka ikon mata, penghitung abacus.jasoncameron.dev).
// Dijalankan .github/workflows/views-report.yml tiap Senin pagi: mengambil angka total tiap listing yang tampil,
// menyimpan snapshot, dan menghitung kenaikan 7 hari → laporan-dilihat.json (root, di luar tools/ agar tidak memicu build).
// Ditampilkan di tab Status admin.html dan di laporan node tools/health.js (tugas harian Claude).
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");
const FILE = path.join(ROOT, "laporan-dilihat.json");
const NS = "baliarepro.github.io";
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function count(slug, pre = "v-") {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(`https://abacus.jasoncameron.dev/get/${NS}/${pre}${slug}`, { signal: AbortSignal.timeout(10000) });
      if (r.status === 404) return 0;
      const j = await r.json();
      if (typeof j.value === "number") return j.value;
    } catch (e) {}
    await wait(1500);
  }
  return null; // gagal dibaca
}

// Ambil banyak kunci sekaligus dengan beberapa pekerja paralel (dulu berurutan → >10 menit, workflow dibatalkan 21 Des 2026).
async function countAll(jobs, workers = 4) {
  let i = 0;
  await Promise.all(Array.from({ length: workers }, async () => {
    while (i < jobs.length) { const [obj, key, slug, pre] = jobs[i++]; obj[key] = await count(slug, pre); await wait(300); }
  }));
}

async function main() {
  const { listings } = require("./ig-post.js");
  const live = listings().filter((l) => !l.hidden && !l.sold);
  const prev = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : {};
  const snaps = prev.snapshots || [];
  const counts = {}, wa = {};
  const jobs = [];
  for (const l of live) jobs.push([counts, l.slug, l.slug, "v-"], [wa, l.slug, l.slug, "wa-"]);
  jobs.push([wa, "umum", "umum", "wa-"]);
  // Klik WA per jenis halaman (app.js "wa-p-<jenis>") & tombol tanya cepat (wa-cta.js "wa-q-<n>") — sejak 9 Des 2026
  const SRC = { beranda: "Beranda", listing: "Halaman listing", katalog: "Katalog", area: "Halaman area", proyek: "Proyek", berita: "Berita", guide: "Guide",
    kalkulator: "Kalkulator", estimasi: "Estimasi harga tanah", "harga-tanah": "Harga tanah", terjual: "Terjual", form: "Form", tentang: "Tentang", faq: "FAQ", lain: "Lainnya" };
  const src = {}, q = {};
  for (const k of Object.keys(SRC)) jobs.push([src, k, k, "wa-p-"]);
  for (const n of [1, 2, 3, 4]) jobs.push([q, n, String(n), "wa-q-"]);
  // Statistik pengunjung anonim dari app.js (st-<grup>-<nilai>) — sejak 12 Des 2026
  const ST = {
    dev: { label: "Perangkat", v: { hp: "HP", desktop: "Desktop", tablet: "Tablet" } },
    os: { label: "Sistem", v: { android: "Android", ios: "iPhone/iPad", windows: "Windows", mac: "Mac", linux: "Linux", lain: "Lainnya" } },
    br: { label: "Browser", v: { chrome: "Chrome", safari: "Safari", samsung: "Samsung", edge: "Edge", firefox: "Firefox", opera: "Opera", "instagram-app": "Dalam app Instagram", "facebook-app": "Dalam app Facebook", "threads-app": "Dalam app Threads", "tiktok-app": "Dalam app TikTok", "telegram-app": "Dalam app Telegram", "whatsapp-app": "Dalam app WhatsApp", lain: "Lainnya" } },
    src: { label: "Sumber kunjungan", v: { google: "Google", instagram: "Instagram", facebook: "Facebook", threads: "Threads", tiktok: "TikTok", telegram: "Telegram", whatsapp: "WhatsApp", ai: "AI (ChatGPT dll.)", "mesin-cari-lain": "Mesin cari lain", "situs-lain": "Situs lain", langsung: "Langsung / tautan tersimpan" } },
    reg: { label: "Perkiraan wilayah (zona waktu)", v: { indonesia: "Indonesia", australia: "Australia", rusia: "Rusia", eropa: "Eropa", amerika: "Amerika", "asia-tenggara": "Asia Tenggara", "timur-tengah": "Timur Tengah", "asia-lain": "Asia lain", lain: "Lainnya" } },
    lg: { label: "Bahasa perangkat", v: { id: "Indonesia", en: "Inggris", ru: "Rusia", lain: "Lainnya" } },
    site: { label: "Versi situs dibuka", v: { id: "Indonesia", en: "English", ru: "Русский" } },
  };
  const st = {};
  jobs.push([st, "total", "total", "st-"]);
  for (const g of Object.keys(ST)) for (const v of Object.keys(ST[g].v)) jobs.push([st, g + "-" + v, g + "-" + v, "st-"]);
  const PJS = require("./proyek-content.js").PROJECTS;
  for (const pj of PJS) { const k = "proyek-" + pj.slug; jobs.push([counts, k, k, "v-"], [wa, k, k, "wa-"]); }
  await countAll(jobs);
  const ok = Object.values(counts).filter((v) => v !== null).length;
  if (!ok) { console.log("Penghitung tidak bisa dibaca, laporan tidak diperbarui."); return; }
  const today = new Date().toISOString().slice(0, 10);
  // pembanding: snapshot terbaru yang berumur ≥ 6 hari
  const base = [...snaps].reverse().find((s) => (Date.parse(today) - Date.parse(s.date)) / 864e5 >= 6) || null;
  const rows = live.map((l) => {
    const total = counts[l.slug] ?? null, before = base ? base.counts[l.slug] : undefined;
    const waT = wa[l.slug] ?? null, waB = base && base.wa ? base.wa[l.slug] : undefined;
    return { slug: l.slug, title: l.title, eyebrow: l.eyebrow, total, week: total !== null && typeof before === "number" ? Math.max(0, total - before) : null, isNew: base ? before === undefined : false,
      wa: waT, waWeek: waT !== null && typeof waB === "number" ? Math.max(0, waT - waB) : null };
  });
  const waRank = rows.filter((r) => r.wa).sort((a, b) => (b.waWeek ?? b.wa) - (a.waWeek ?? a.wa) || b.wa - a.wa);
  const byWeek = rows.filter((r) => r.week !== null).sort((a, b) => b.week - a.week || (b.total || 0) - (a.total || 0));
  const byTotal = rows.filter((r) => r.total !== null).sort((a, b) => b.total - a.total);
  const report = { date: today, since: base ? base.date : null,
    totalViews: byTotal.reduce((a, r) => a + r.total, 0), weekViews: base ? byWeek.reduce((a, r) => a + r.week, 0) : null,
    top: (base ? byWeek : byTotal).slice(0, 5).map((r) => ({ slug: r.slug, title: r.title, total: r.total, week: r.week })),
    waTotal: rows.reduce((a, r) => a + (r.wa || 0), 0) + (wa.umum || 0), waUmum: wa.umum || 0,
    waTop: waRank.slice(0, 5).map((r) => ({ slug: r.slug, title: r.title, wa: r.wa, waWeek: r.waWeek })),
    quiet: (base ? byWeek.filter((r) => r.week === 0 && !r.isNew) : byTotal.filter((r) => r.total === 0)).map((r) => ({ slug: r.slug, title: r.title, total: r.total })),
    waSrc: Object.keys(SRC).map((k) => { const t = src[k] ?? null, bb = base && base.src ? base.src[k] : undefined; return { k, label: SRC[k], total: t, week: t !== null && typeof bb === "number" ? Math.max(0, t - bb) : null }; }).filter((x) => x.total),
    visitors: (() => {
      const bs = base && base.st ? base.st : null, d = (k) => (typeof st[k] === "number" ? st[k] - (bs && typeof bs[k] === "number" ? bs[k] : 0) : null);
      const wk = bs ? d("total") : null;
      return { total: st.total ?? null, week: wk, since: (snaps.find((x) => x.st) || {}).date || today,
        groups: Object.keys(ST).map((g) => ({ g, label: ST[g].label, items: Object.keys(ST[g].v).map((v) => ({ v, label: ST[g].v[v], total: st[g + "-" + v] ?? 0, week: bs ? Math.max(0, d(g + "-" + v) || 0) : null })).filter((x) => x.total).sort((a, b) => b.total - a.total) })).filter((x) => x.items.length) };
    })(),
    waQ: [1, 2, 3, 4].map((n) => ({ n, label: ["Masih tersedia?", "Minta lokasi & foto", "Jadwalkan survei", "Harga bisa nego?"][n - 1], total: q[n] ?? null })).filter((x) => x.total),
    rows,
    projects: PJS.map((pj) => { const k = "proyek-" + pj.slug, t = counts[k] ?? null, b = base ? base.counts[k] : undefined, w = wa[k] ?? null, wb = base && base.wa ? base.wa[k] : undefined;
      return { slug: pj.slug, name: pj.name, total: t, week: t !== null && typeof b === "number" ? Math.max(0, t - b) : null, wa: w, waWeek: w !== null && typeof wb === "number" ? Math.max(0, w - wb) : null }; }) };
  snaps.push({ date: today, counts, wa, src, q, st });
  const out = { updated: new Date().toISOString(), report, snapshots: snaps.filter((s, i, a) => a.findIndex((x) => x.date === s.date) === i).slice(-10) };
  fs.writeFileSync(FILE, JSON.stringify(out, null, 2) + "\n");
  console.log(text(out));
}

// Ringkasan teks (dipakai health.js)
function text(d) {
  const r = d && d.report;
  if (!r) return "";
  const L = [`LISTING TERPOPULER (${r.since ? "7 hari terakhir, " + r.since + " → " + r.date : "total sejak awal, per " + r.date})`];
  if (r.weekViews !== null) L.push(`Total dilihat minggu ini: ${r.weekViews} · total keseluruhan: ${r.totalViews}`);
  else L.push(`Total dilihat keseluruhan: ${r.totalViews} (kenaikan mingguan mulai tampil Senin depan)`);
  r.top.forEach((x, i) => L.push(`${i + 1}. ${x.title}: ${r.since ? "+" + x.week + " minggu ini, " : ""}${x.total} total`));
  if (r.waTop && r.waTop.length) L.push(`Klik WhatsApp terbanyak${r.since ? " (7 hari)" : ""}: ` + r.waTop.map((x) => `${x.title} (${r.since && x.waWeek !== null ? "+" + x.waWeek : x.wa})`).join("; ") + ` · total klik WA: ${r.waTotal}`);
  else if (r.waTotal !== undefined) L.push(`Klik WhatsApp: belum ada data (penghitung mulai 20 Nov 2026).`);
  if (r.visitors && r.visitors.total) {
    L.push(`Pengunjung (sesi) sejak ${r.visitors.since}: ${r.visitors.total}${r.visitors.week !== null ? " (+" + r.visitors.week + " minggu ini)" : ""}`);
    for (const g of r.visitors.groups) { const t = g.items.reduce((a, x) => a + x.total, 0) || 1; L.push(`  ${g.label}: ` + g.items.slice(0, 6).map((x) => `${x.label} ${Math.round((x.total / t) * 100)}%`).join(" · ")); }
  }
  if (r.waSrc && r.waSrc.length) L.push("Klik WA per halaman: " + r.waSrc.map((x) => `${x.label} ${x.total}${x.week !== null ? " (+" + x.week + ")" : ""}`).join(" · "));
  if (r.waQ && r.waQ.length) L.push("Tombol tanya cepat: " + r.waQ.map((x) => `${x.label} ${x.total}`).join(" · "));
  if (r.quiet.length) L.push(`Sepi (${r.since ? "0 dilihat minggu ini" : "belum pernah dilihat"}): ${r.quiet.length} listing — ${r.quiet.slice(0, 5).map((x) => x.title).join("; ")}${r.quiet.length > 5 ? "; …" : ""}`);
  return L.join("\n");
}

module.exports = { text };
if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });
