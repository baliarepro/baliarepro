// Kartu proyek developer di katalog listings.html (permintaan pemilik 30 Des 2026):
// proyek villa → kategori Villa, apartemen → kategori Apartemen (baru), rumah → kategori Rumah.
// Disisipkan build (build-seo.js) ke listings.html / en/ / ru/ di antara penanda <!--pj:…--> … <!--/pj:…-->
// dan dibuang lagi saat build membaca listings.html (stripProjects), jadi isinya selalu mengikuti tools/proyek-content.js
// dan foto terbaru di img/proyek/<slug>/. Kartu memakai <div class="card pcard"> (BUKAN <article>) supaya tidak
// ikut dibaca admin, feed, posting IG/Threads/FB/Telegram, sitemap listing, dll. Tautan ke halaman proyek.
const path = require("path");
const PJ = require("./proyek.js");
const ROOT = path.join(__dirname, "..");

const AREA_KEY = { "kuta-utara": "kuta-utara", sanur: "denpasar", "pecatu-uluwatu": "kuta-selatan", ungasan: "kuta-selatan", jimbaran: "kuta-selatan", kuta: "kuta" };
const T = {
  id: { badge: "Proyek developer", from: "Mulai · price list developer", detail: "Detail", ask: "Tanya via WA", types: { villa: "Villa", apartemen: "Apartemen", rumah: "Rumah" }, beds: "KT",
    head: (a) => "Proyek developer · " + a, sub: (n) => n + " proyek developer", typeHead: (n) => n + " proyek", aptH: "Apartemen",
    wa: (n, t, u) => "Halo Pak Bagoes, saya tertarik dengan proyek " + n + " (" + t + "). Boleh minta info harga, unit tersedia & jadwal kunjungan?\n" + u },
  en: { badge: "Developer project", from: "From · developer price list", detail: "Details", ask: "Ask on WA", types: { villa: "Villa", apartemen: "Apartment", rumah: "House" }, beds: "beds",
    head: (a) => "Developer projects · " + a, sub: (n) => n + " developer project" + (n > 1 ? "s" : ""), typeHead: (n) => n + " project" + (n > 1 ? "s" : ""), aptH: "Apartments",
    wa: (n, t, u) => "Hello Pak Bagoes, I'm interested in the " + n + " project (" + t + "). Could you share prices, available units and a viewing time?\n" + u },
  ru: { badge: "Проект девелопера", from: "От · прайс девелопера", detail: "Подробнее", ask: "Спросить в WA", types: { villa: "Вилла", apartemen: "Апартаменты", rumah: "Дом" }, beds: "сп.",
    head: (a) => "Проекты девелоперов · " + a, sub: (n) => "Проектов девелоперов: " + n, typeHead: (n) => "Проектов: " + n, aptH: "Апартаменты",
    wa: (n, t, u) => "Здравствуйте, Багус! Меня интересует проект " + n + " (" + t + "). Подскажите цены, доступные лоты и время просмотра?\n" + u }
};
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const PJ_RX = /<!--pj:([a-z]+)-->[\s\S]*?<!--\/pj:\1-->/g;
const stripProjects = (html) => html.replace(PJ_RX, "");

function beds(rows) {
  const n = [];
  rows.filter((r) => r.status !== "sold").forEach((r) => String(r.beds || "").split(/[–-]/).forEach((x) => { const m = /\d+/.exec(x); if (m) n.push(+m[0]); }));
  if (!n.length) return "";
  const a = Math.min(...n), b = Math.max(...n);
  return a === b ? String(a) : a + "–" + b;
}
function tenure(p, kind) {
  if (kind === "apartemen") return "l"; // The Ease: apartemen "Extensive leasehold"
  const s = JSON.stringify(p.id);
  if (p.slug === "the-ease") return "f"; // villa The Ease freehold
  const l = /leasehold/i.test(s), f = /freehold|\bSHM\b/i.test(s);
  return (f ? "f" : "") + (l ? "l" : "");
}

// Satu entri per (proyek, jenis). The Ease → villa + apartemen.
function entries() {
  const out = [];
  for (const p of PJ.PROJECTS) {
    const imgs = PJ.imagesOf(ROOT, p.slug);
    if (!imgs.length) continue;
    const isHouse = /\brumah\b/i.test(p.id.card || "");
    if (p.id.apt) {
      const vRows = p.rows.filter((r) => !/^apt/.test(r.k)), aRows = p.rows.filter((r) => /^apt/.test(r.k));
      const vPh = p.villaPost && p.villaPost.photos ? p.villaPost.photos : [1];
      const aPh = imgs.map((f) => parseInt(path.basename(f))).filter((n) => vPh.indexOf(n) < 0);
      out.push({ p, kind: "villa", price: p.villaFrom || p.priceFrom, rows: vRows, cover: "/img/proyek/" + p.slug + "/" + vPh[0] + ".jpg", n: vPh.length,
        desc: (L) => (p.villaPost && p.villaPost[L] && p.villaPost[L].card) || p[L].card });
      out.push({ p, kind: "apartemen", price: p.priceFrom, rows: aRows, cover: "/img/proyek/" + p.slug + "/" + (aPh[0] || 1) + ".jpg", n: aPh.length || imgs.length,
        desc: (L) => [p[L].apt.h, p[L].apt.p].filter(Boolean).join(". ") });
    } else {
      out.push({ p, kind: isHouse ? "rumah" : "villa", price: p.priceFrom, rows: p.rows, cover: "/" + imgs[0], n: imgs.length, desc: (L) => p[L].card });
    }
  }
  return out;
}

function card(e, L) {
  const t = T[L], p = e.p, href = "proyek/" + p.slug + ".html", url = "https://baliareproperty.com/" + (L === "id" ? "" : L + "/") + href;
  const ten = tenure(p, e.kind), b = beds(e.rows);
  const tenL = ten === "fl" ? "Freehold / Leasehold" : ten === "l" ? "Leasehold" : ten === "f" ? "Freehold" : "";
  const wa = "https://wa.me/62812868080?text=" + encodeURIComponent(t.wa(p.name, t.types[e.kind], url));
  const cam = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
  const waI = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.1.1.7-.1 1.3z"/></svg>';
  const cs = [t.types[e.kind], b ? b + " " + t.beds : "", PJ.P[L].limited].filter(Boolean).map((x) => "<span>" + esc(x) + "</span>").join("");
  return `<div class="card pcard" data-proyek="${esc(p.slug)}" data-kind="${e.kind}" data-price="${e.price}" data-ten="${ten}" data-beds="${b.split("–").pop() || ""}">` +
    `<a class="cv" href="${href}" style="background-image:url('${esc(e.cover)}')" aria-label="${esc(p.name)}"><span class="bd"><span class="k">${esc(t.badge)}</span>${tenL ? "<span>" + tenL + "</span>" : ""}</span><span class="n">${cam}1/${e.n}</span></a>` +
    `<div class="cp"><b>${esc(PJ.rpShort(e.price, L))}</b><span class="m">${esc(t.from)}</span></div>` +
    `<div class="cs">${cs}</div>` +
    `<div class="card-top"><div><h4><a href="${href}">${esc(p.name)}</a></h4><p class="eyebrow">${esc(p.developer)} · ${esc(p[L].area)}</p></div><p class="pdesc">${esc(e.desc(L))}</p></div>` +
    `<div class="actions"><a class="btn wa" href="${esc(wa)}" target="_blank" rel="noopener">${waI}${esc(t.ask)}</a><a class="btn ghost cd" href="${href}">${esc(t.detail)}</a></div></div>`;
}

function areaName(html, key) {
  const m = new RegExp('id="f-' + key + '"[^>]*>([^<]+)<').exec(html);
  return m ? m[1].trim() : key;
}

function group(list, html, L, kind) {
  const t = T[L], by = {};
  list.forEach((e) => { const k = AREA_KEY[e.p.areaSlug] || "kuta-selatan"; (by[k] = by[k] || []).push(e); });
  return Object.keys(by).map((k) => `\n    <div class="area pj-area" data-area="${k}" id="pj-${kind}-${k}">\n      <div class="area-head"><h3>${esc(t.head(areaName(html, k)))}</h3><p>${esc(t.sub(by[k].length))}</p></div>\n      ` +
    by[k].map((e) => card(e, L)).join("\n      ") + "\n    </div>").join("");
}

function injectProjects(html, L) {
  html = stripProjects(html);
  const t = T[L], all = entries();
  for (const kind of ["villa", "rumah"]) {
    const list = all.filter((e) => e.kind === kind);
    if (!list.length) continue;
    const s = html.indexOf('<section class="type" data-type="' + kind + '"');
    if (s < 0) continue;
    const end = html.indexOf("</section>", s);
    html = html.slice(0, end) + "<!--pj:" + kind + '--><div data-noi18n style="display:contents">' + group(list, html, L, kind) + "\n    </div>\n  <!--/pj:" + kind + "-->" + html.slice(end);
  }
  const apt = all.filter((e) => e.kind === "apartemen");
  if (apt.length) {
    const areas = new Set(apt.map((e) => AREA_KEY[e.p.areaSlug])).size;
    const sec = `<!--pj:apt--><section class="type" data-type="apartemen" aria-labelledby="t-apartemen" data-noi18n>\n    <div class="type-head"><h2 id="t-apartemen">${esc(t.aptH)}</h2><span>${esc(t.typeHead(apt.length))} · ${areas} area</span></div>` + group(apt, html, L, "apartemen") + "\n  </section>\n\n  <!--/pj:apt-->";
    const k = html.indexOf('<section class="type" data-type="komersial"');
    if (k >= 0) html = html.slice(0, k) + sec + html.slice(k);
    const chip = /(<button class="chip" id="j-villa"[^>]*>[\s\S]*?<\/button>)/;
    html = html.replace(chip, `$1<!--pj:chip--><button class="chip" id="j-apartemen" data-j="apartemen" aria-pressed="false" data-noi18n>${esc(t.types.apartemen)} <small>${apt.length}</small></button><!--/pj:chip-->`);
  }
  return html;
}

module.exports = { injectProjects, stripProjects, entries };
