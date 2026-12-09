// Tampilan halaman per area + halaman daftar area (dipanggil oleh build-seo.js).
const { T: HT, CSS: HOME_CSS } = require("./home.js");
const { AREAS, L10N, MIN } = require("./area-content.js");
const { fxLine } = require("./kurs.js");

const TYPE_ORDER = ["tanah", "villa", "komersial", "rumah"];
const matches = (a, c) => (a.areas && a.areas.includes(c.areaKey)) || (a.eyebrow && a.eyebrow.test(c.eyebrow));
// Area yang punya cukup listing (tersedia + terjual), beserta kartunya
function areaList(cards) {
  return AREAS.map((a) => ({ ...a, cards: cards.filter((c) => matches(a, c)) }))
    .filter((a) => a.cards.filter((c) => !c.sold).length >= MIN);
}
function fmtIdr(v, L) {
  if (!v) return "";
  const d = (x) => (Math.round(x * 100) / 100).toString().replace(".", L === "en" ? "." : ",");
  if (v >= 1e9) return L === "id" ? "Rp" + d(v / 1e9) + " Miliar" : L === "en" ? "IDR " + d(v / 1e9) + " billion" : d(v / 1e9) + " млрд IDR";
  return L === "id" ? "Rp" + Math.round(v / 1e6) + " jt" : L === "en" ? "IDR " + Math.round(v / 1e6) + " million" : Math.round(v / 1e6) + " млн IDR";
}

const CSS = `<style>
.ar-hero{padding-block:48px 8px;display:grid;gap:14px}
.ar-hero h1{font-size:clamp(32px,6vw,56px);font-weight:800;letter-spacing:-.025em;line-height:1.05;text-wrap:balance}
.ar-hero .lead{max-width:68ch;font-size:18px;margin:0;color:var(--ink)}
.ar-stats{display:flex;flex-wrap:wrap;gap:10px;margin-top:4px}
.ar-stats span{background:var(--sea-soft);color:var(--sea);border-radius:999px;padding:7px 14px;font-weight:600;font-size:14px}
.ar-stats span small{font-weight:500;color:var(--muted);margin-left:6px}
.ar-type{padding-top:26px}
.ar-type>h2{font-size:clamp(22px,3.4vw,28px);border-bottom:1.5px solid var(--ink);padding-bottom:10px}
.ar-type>h2 small{font-family:var(--mono);font-size:13px;color:var(--muted);font-weight:500;margin-left:10px}
.ar-links{display:flex;flex-wrap:wrap;gap:10px;margin:0;padding:0;list-style:none}
.ar-links a{display:inline-block;border:1.5px solid var(--line);border-radius:999px;padding:8px 16px;text-decoration:none;color:var(--ink);font-weight:600;background:var(--surface)}
.ar-links a:hover{border-color:var(--sea);color:var(--sea)}
.ar-links a small{color:var(--muted);font-weight:500;margin-left:6px}
.ar-other{padding-top:40px;display:grid;gap:14px}
.ar-other h2{font-size:22px}
.ar-hub{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px;margin-top:10px}
.ar-hub a{display:grid;gap:6px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:20px;text-decoration:none;color:var(--ink)}
.ar-hub a:hover{border-color:var(--sea)}
.ar-hub h2{font-size:22px}
.ar-hub p{margin:0;color:var(--muted);font-size:14px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.ar-hub b{color:var(--sea);font-size:14px}
.ar-about{padding-top:34px;display:grid;gap:12px}.ar-about h2{font-size:clamp(22px,3.4vw,28px)}.ar-about p{margin:0;max-width:72ch}
.ar-faq{display:grid;gap:10px;margin-top:6px}.ar-faq details{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:14px 16px}
.ar-faq summary{cursor:pointer;font-weight:700}.ar-faq details p{margin:8px 0 0;color:var(--muted)}
.ask{background:var(--sea-soft);border-radius:20px;padding:28px 24px;margin-top:40px;display:grid;gap:10px}
.ask h2{font-size:clamp(22px,3.4vw,30px)}
.ask p{margin:0;color:var(--muted)}
</style>`;

const mark = '<svg class="bap-mark" viewBox="0 0 120 120" aria-hidden="true" style="width:32px;height:32px;vertical-align:-10px;margin-right:10px"><path d="M12 100V86h6V72h6V58h6V44h6V30h6V18h12v82zM108 100V86h-6V72h-6V58h-6V44h-6V30h-6V18H66v82z" fill="currentColor"/><circle cx="60" cy="44" r="7" fill="#D6BC84"/><path d="M8 110q13-7 26 0t26 0 26 0 26 0" fill="none" stroke="#D6BC84" stroke-width="6" stroke-linecap="round"/></svg>';
const waIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.4-4.2A8 8 0 1 1 8.6 19z"/></svg>';

function shell({ L, head, seoBlock, flags, root, title, body, contact, footer, copyScript, i18nSrc, esc }) {
  const h = HT[L];
  return `<!doctype html>
<html lang="${L}" data-static-lang="${L}">
<head>${head}<title>${esc(title)}</title>
${seoBlock}
${HOME_CSS}
${CSS}
</head>
<body>
<div class="wrap home">
  <div class="home-top">
    <a class="eyebrow home-link" href="${root}">${mark}Bali Are Property</a>
    <nav aria-label="Menu">
      <a href="${root}about.html">${esc(h.nav[3])}</a>
      <a href="${root}listings.html">${esc(h.nav[0])}</a>
      <a href="${root}proyek.html">${esc({id:"Proyek",en:"Projects",ru:"Проекты"}[L])}</a>
      <a href="${root}news.html">${esc(h.nav[1])}</a>
      <a href="${root}guide.html">${esc(h.nav[5])}</a>
      <a href="${root}faq.html">${esc(h.nav[4])}</a>
      <a href="#kontak">${esc(h.nav[2])}</a>
    </nav>
    ${flags}
  </div>
${body}
  <div id="kontak">${contact}</div>
  <footer><span>© 2009–${new Date().getFullYear()} Bali Are Property · ${esc(footer)}</span></footer>
</div>
<script>
(function(){
${copyScript}
})();
</script>
<script src="/views.js" defer></script>
<script src="/cards.js" defer></script>
<script src="/simpan.js" defer></script>
<script src="${i18nSrc}"></script>
</body>
</html>
`;
}

const XT = {
  id: { about: "Tentang", faq: "Pertanyaan umum", priceQ: (n) => `Berapa harga tanah per meter di ${n}?`, priceA: (n, a, b, m, d) => `Dari listing tanah yang sedang kami pasarkan (per ${d}), harga penawaran di ${n} berkisar ${a} – ${b} per m², dengan median ${m} per m². Ini harga penawaran, bukan harga transaksi atau NJOP.` },
  en: { about: "About", faq: "Frequently asked questions", priceQ: (n) => `What is the land price per square meter in ${n}?`, priceA: (n, a, b, m, d) => `Based on the land listings we are marketing (as of ${d}), asking prices in ${n} range from ${a} to ${b} per m², with a median of ${m} per m². These are asking prices, not transaction prices or the tax value (NJOP).` },
  ru: { about: "О районе", faq: "Частые вопросы", priceQ: (n) => `Сколько стоит земля за м² в районе ${n}?`, priceA: (n, a, b, m, d) => `По участкам, которые мы продаём (на ${d}), цены предложения в районе ${n} — от ${a} до ${b} за м², медиана ${m} за м². Это цены предложения, а не цены сделок и не кадастровая стоимость (NJOP).` }
};
const m2 = (v, L) => (L === "id" ? "Rp" + (v / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 1 }) + " jt" : L === "en" ? "IDR " + (v / 1e6).toLocaleString("en-US", { maximumFractionDigits: 1 }) + "M" : (v / 1e6).toLocaleString("ru-RU", { maximumFractionDigits: 1 }) + " млн IDR");
// Daftar FAQ halaman area: harga per m² (dari data listing, bila ada) + FAQ tetap di area-content.js
function areaFaq(area, L, price, date) {
  const out = [];
  if (price && price.n >= 2) out.push([XT[L].priceQ(area.name[L]), XT[L].priceA(area.name[L], m2(price.min, L), m2(price.max, L), m2(price.med, L), date)]);
  (area.faq || []).forEach((f) => f[L] && out.push(f[L]));
  return out;
}
function linksBlock(list, cur, L, root, esc) {
  return `<ul class="ar-links">${list.filter((a) => a.slug !== cur).map((a) =>
    `<li><a href="${root}area/${a.slug}.html">${esc(a.name[L])}<small>${a.cards.filter((c) => !c.sold).length}</small></a></li>`).join("")}</ul>`;
}

function renderArea({ area, list, L, kurs, root, esc, faq = [], ...rest }) {
  const t = L10N[L];
  const avail = area.cards.filter((c) => !c.sold), sold = area.cards.filter((c) => c.sold);
  const fixCard = (h) => h.replace(/href="listing\//g, `href="${root}listing/`).replace(/href="inquiry\.html/g, `href="${root}inquiry.html`);
  const totals = avail.map((c) => c.total).filter(Boolean);
  const min = totals.length ? Math.min(...totals) : 0;
  const byType = TYPE_ORDER.map((k) => [k, avail.filter((c) => c.typeKey === k)]).filter(([, cs]) => cs.length);
  const wa = "https://wa.me/62812868080?text=" + encodeURIComponent(t.waText + area.name.id + ".");
  const body = `
  <header class="ar-hero">
    <div class="eyebrow">${esc(t.eyebrow)} · ${esc(area.region)}</div>
    <h1>${esc(area.title[L])}</h1>
    <p class="lead">${esc(area.intro[L])}</p>
    <div class="ar-stats"><span>${avail.length} ${esc(t.avail)}</span>${byType.map(([k, cs]) => `<span>${esc(t.types[k])} · ${cs.length}</span>`).join("")}${min ? `<span>${esc(t.from)} ${esc(fmtIdr(min, L))}${L !== "id" && kurs ? `<small>${esc(fxLine(min, kurs, L))}</small>` : ""}</span>` : ""}${sold.length ? `<span>${sold.length} ${esc(t.sold)}</span>` : ""}</div>
  </header>
${byType.map(([k, cs]) => `  <section class="ar-type" aria-label="${esc(t.types[k])}">
    <h2>${esc(t.types[k])}<small>${cs.length}</small></h2>
    ${cs.map((c) => fixCard(c.cardHtml)).join("\n    ")}
  </section>`).join("\n")}
${sold.length ? `  <section class="ar-type" aria-label="${esc(t.soldH)}">
    <h2>${esc(t.soldH)}<small>${sold.length}</small></h2>
    ${sold.map((c) => fixCard(c.cardHtml)).join("\n    ")}
  </section>` : ""}
${(area.more || faq.length) ? `  <section class="ar-about" aria-labelledby="h-about">
    <h2 id="h-about">${esc(XT[L].about)} ${esc(area.name[L])}</h2>
    ${((area.more && area.more[L]) || []).map((p) => `<p>${esc(p)}</p>`).join("\n    ")}
    ${faq.length ? `<h3 style="margin-top:10px">${esc(XT[L].faq)}</h3><div class="ar-faq">${faq.map((q) => `<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join("")}</div>` : ""}
  </section>` : ""}
  <section class="ask" aria-labelledby="h-ask">
    <h2 id="h-ask">${esc(t.ask)} ${esc(area.name[L])}?</h2>
    <p>${esc(t.askP)}</p>
    <div class="actions">
      <a class="btn wa" href="${wa}" target="_blank" rel="noopener">${waIcon}${esc(t.wa)}</a>
      <a class="btn ghost" href="${root}inquiry.html#buyer">${esc(t.form)}</a>
    </div>
  </section>
  <section class="ar-other" aria-labelledby="h-other">
    <h2 id="h-other">${esc(t.other)}</h2>
    ${linksBlock(list, area.slug, L, root, esc)}
    <p><a class="more-link" href="${root}listings.html">${esc(t.all)} →</a></p>
  </section>`;
  return shell({ L, root, esc, title: area.title[L] + " | Bali Are Property", body, ...rest });
}

function renderAreaHub({ list, L, root, esc, ...rest }) {
  const t = L10N[L];
  const body = `
  <header class="ar-hero">
    <div class="eyebrow">${esc(t.eyebrow)}</div>
    <h1>${esc(t.hub)}</h1>
    <p class="lead">${esc(t.hubDesc)}</p>
  </header>
  <div class="ar-hub">
    ${list.map((a) => `<a href="${root}area/${a.slug}.html"><h2>${esc(a.name[L])}</h2><p>${esc(a.intro[L])}</p><b>${a.cards.filter((c) => !c.sold).length} ${esc(t.avail)} →</b></a>`).join("\n    ")}
  </div>
  <p style="margin-top:28px"><a class="more-link" href="${root}listings.html">${esc(t.all)} →</a></p>`;
  return shell({ L, root, esc, title: t.hubTitle, body, ...rest });
}

// Halaman "Sudah terjual" (bukti transaksi): kartu listing berstatus terjual + ajakan untuk pemilik & pembeli.
const SOLD = {
  id: { title: "Properti yang Sudah Terjual | Bali Are Property", eyebrow: "Rekam jejak", h1: "Sudah terjual lewat Bali Are Property",
    lead: "Sebagian properti yang sudah terjual lewat kami. Ingin properti Anda menyusul? Titipkan ke kami — listing tayang di website 3 bahasa dan dipromosikan ke Instagram, Threads & Facebook.",
    desc: "Daftar tanah dan villa di Bali yang sudah terjual lewat Bali Are Property. Titip jual properti Anda atau cari yang serupa via WhatsApp.",
    n: "terjual", owner: "Titip jual properti", buyer: "Cari properti serupa", wa: "Tanya via WhatsApp", all: "Lihat listing yang masih tersedia",
    waText: "Halo Pak Bagoes, saya lihat halaman properti terjual di website. Saya ingin " },
  en: { title: "Sold Properties | Bali Are Property", eyebrow: "Track record", h1: "Sold through Bali Are Property",
    lead: "Some of the properties we have sold. Want yours to be next? List it with us — your listing goes live on our 3-language website and is promoted on Instagram, Threads & Facebook.",
    desc: "Land and villas in Bali sold through Bali Are Property. List your property with us or find something similar on WhatsApp.",
    n: "sold", owner: "List your property", buyer: "Find something similar", wa: "Ask on WhatsApp", all: "See available listings",
    waText: "Hello Pak Bagoes, I saw the sold properties page on your website. I would like to " },
  ru: { title: "Проданные объекты | Bali Are Property", eyebrow: "Наши сделки", h1: "Продано через Bali Are Property",
    lead: "Некоторые объекты, проданные через нас. Хотите продать свой? Разместите его у нас — объявление появится на сайте на 3 языках и в Instagram, Threads и Facebook.",
    desc: "Земля и виллы на Бали, проданные через Bali Are Property. Разместите свой объект или найдите похожий через WhatsApp.",
    n: "продано", owner: "Разместить объект", buyer: "Найти похожий", wa: "Написать в WhatsApp", all: "Объекты в продаже",
    waText: "Здравствуйте, Багус! Я посмотрел страницу проданных объектов на сайте. Я хочу " }
};
function renderSold({ cards, L, root, esc, ...rest }) {
  const t = SOLD[L];
  const fixCard = (h) => h.replace(/href="listing\//g, `href="${root}listing/`).replace(/href="inquiry\.html/g, `href="${root}inquiry.html`);
  const wa = "https://wa.me/62812868080?text=" + encodeURIComponent(t.waText);
  const body = `
  <header class="ar-hero">
    <div class="eyebrow">${esc(t.eyebrow)}</div>
    <h1>${esc(t.h1)}</h1>
    <p class="lead">${esc(t.lead)}</p>
    <div class="ar-stats"><span>${cards.length} ${esc(t.n)}</span></div>
  </header>
  <section class="ar-type" aria-label="${esc(t.h1)}">
    ${cards.map((c) => fixCard(c.cardHtml)).join("\n    ")}
  </section>
  <section class="ask">
    <h2>${esc(t.owner)} / ${esc(t.buyer)}</h2>
    <p>${esc(t.lead.split(". ").slice(1).join(". "))}</p>
    <div class="actions">
      <a class="btn wa" href="${wa}" target="_blank" rel="noopener">${waIcon}${esc(t.wa)}</a>
      <a class="btn ghost" href="${root}inquiry.html#owner">${esc(t.owner)}</a>
      <a class="btn ghost" href="${root}inquiry.html#buyer">${esc(t.buyer)}</a>
    </div>
  </section>
  <p style="margin-top:28px"><a class="more-link" href="${root}listings.html">${esc(t.all)} →</a></p>`;
  return shell({ L, root, esc, title: t.title, body, ...rest });
}

// ---------- Halaman "Harga tanah per m² per area" (permintaan pemilik 20 Nov 2026) ----------
// Dari harga PENAWARAN listing tanah yang tersedia (bukan harga transaksi/NJOP). rows: [{name, href, n, min, med, max, items:[{title,href,v}]}]
const PRICES = {
  id: { title: "Harga Tanah per Meter di Bali 2026 – Data per Area | Bali Are Property", eyebrow: "Data harga tanah", h1: "Harga tanah per meter di Bali (2026), per area",
    lead: "Kisaran harga tanah per meter persegi di Ungasan, Jimbaran, Pecatu–Uluwatu, Pandawa, Canggu, Ubud dan area lain, dihitung dari listing tanah yang sedang kami pasarkan.",
    desc: "Harga tanah per meter (m²) di Bali 2026 per area (Ungasan, Jimbaran, Pecatu, Uluwatu, Pandawa, Canggu, Ubud) dari listing Bali Are Property. Diperbarui otomatis.",
    upd: "Diperbarui", th: ["Area", "Listing", "Termurah", "Median", "Termahal"], per: "/m²", see: "Lihat listing", note: "Catatan: angka di atas adalah harga penawaran (asking price) listing tanah yang sedang tersedia di Bali Are Property, bukan harga transaksi atau NJOP. Harga sebenarnya sangat bergantung pada lokasi persis, lebar akses jalan, zona/ITR, view, kontur, dan legalitas. Gunakan sebagai gambaran awal, bukan penilaian (appraisal) resmi.",
    own: "Punya tanah di Bali?", ownP: "Ingin tahu kisaran harga tanah Anda atau ingin menjualnya? Konsultasi gratis dengan Bagoes — kami bandingkan dengan listing sekitar dan bantu pasarkan ke buyer lokal & internasional.", ownBtn: "Titip jual tanah", wa: "Tanya harga via WhatsApp",
    waText: "Halo Pak Bagoes, saya lihat halaman harga tanah per area di website. Saya ingin tahu kisaran harga tanah saya di ", all: "Lihat semua listing tanah", items: "listing" },
  en: { title: "Bali Land Price per Square Meter (2026) – by Area | Bali Are Property", eyebrow: "Land price data", h1: "Bali land price per square meter (2026), by area",
    lead: "Price ranges per square metre for land in Ungasan, Jimbaran, Pecatu–Uluwatu, Pandawa, Canggu, Ubud and other areas, calculated from the land listings we are currently marketing.",
    desc: "Bali land price per square meter (2026) by area (Ungasan, Jimbaran, Pecatu, Uluwatu, Pandawa, Canggu, Ubud) from Bali Are Property listings. Updated automatically.",
    upd: "Updated", th: ["Area", "Listings", "Lowest", "Median", "Highest"], per: "/m²", see: "See listings", note: "Note: the figures above are asking prices of land listings currently available at Bali Are Property, not transaction prices or the government tax value (NJOP). Actual prices depend heavily on exact location, road access width, zoning, view, slope and legal status. Use them as a first indication, not an official appraisal.",
    own: "Own land in Bali?", ownP: "Want to know what your land is worth or planning to sell? Free consultation with Bagoes — we compare it with nearby listings and market it to local and international buyers.", ownBtn: "List your land", wa: "Ask about prices on WhatsApp",
    waText: "Hello Pak Bagoes, I saw the land price by area page on your website. I'd like to know the price range for my land in ", all: "See all land listings", items: "listings" },
  ru: { title: "Цена земли на Бали за м² (2026) — по районам | Bali Are Property", eyebrow: "Цены на землю", h1: "Цена земли на Бали за квадратный метр (2026), по районам",
    lead: "Диапазон цен за квадратный метр земли в Унгасане, Джимбаране, Пекату–Улувату, Пандаве, Чангу, Убуде и других районах — по участкам, которые мы сейчас продаём.",
    desc: "Цены на землю на Бали за м² по районам (Унгасан, Джимбаран, Пекату, Улувату, Пандава, Чангу, Убуд) по объектам Bali Are Property. Обновляется автоматически.",
    upd: "Обновлено", th: ["Район", "Объекты", "Мин.", "Медиана", "Макс."], per: "/м²", see: "Смотреть объекты", note: "Примечание: это цены предложения (asking price) участков, которые сейчас продаёт Bali Are Property, а не цены сделок и не кадастровая стоимость (NJOP). Реальная цена сильно зависит от точного расположения, ширины подъезда, зонирования, вида, рельефа и документов. Используйте как ориентир, а не официальную оценку.",
    own: "Есть земля на Бали?", ownP: "Хотите узнать стоимость участка или продать его? Бесплатная консультация с Багусом — сравним с соседними предложениями и предложим покупателям из Индонезии и других стран.", ownBtn: "Разместить участок", wa: "Спросить о цене в WhatsApp",
    waText: "Здравствуйте, Багус! Я посмотрел страницу цен на землю по районам. Хочу узнать стоимость моего участка в районе ", all: "Все участки", items: "объектов" }
};
// Ringkasan & FAQ halaman harga tanah (dihitung dari data listing; permintaan pemilik 29 Nov 2026 — SEO "harga tanah per meter di Bali")
function priceStats(rows) {
  const all = rows.flatMap((r) => r.items.map((i) => i.v)), big = rows.filter((r) => r.n >= 2);
  const cheap = (big.length ? big : rows).slice().sort((a, b) => a.med - b.med)[0], dear = (big.length ? big : rows).slice().sort((a, b) => b.med - a.med)[0];
  return { min: Math.min(...all), max: Math.max(...all), n: all.length, cheap, dear, top: rows.slice(0, 4) };
}
function priceSummary(rows, L) {
  const s = priceStats(rows), f = (v) => m2(v, L) + "/m²";
  return { id: `Ringkasnya: harga penawaran tanah di listing kami berkisar ${f(s.min)} – ${f(s.max)}. Median terendah di ${s.cheap.name} (${f(s.cheap.med)}), tertinggi di ${s.dear.name} (${f(s.dear.med)}).`,
    en: `In short: asking prices for land in our listings range from ${f(s.min)} to ${f(s.max)}. The lowest median is in ${s.cheap.name} (${f(s.cheap.med)}), the highest in ${s.dear.name} (${f(s.dear.med)}).`,
    ru: `Кратко: цены предложения на землю в наших объектах — от ${f(s.min)} до ${f(s.max)}. Самая низкая медиана — ${s.cheap.name} (${f(s.cheap.med)}), самая высокая — ${s.dear.name} (${f(s.dear.med)}).` }[L];
}
function priceFaq(rows, L, date) {
  if (!rows.length) return [];
  const s = priceStats(rows), f = (v) => m2(v, L) + "/m²", tops = s.top.map((r) => `${r.name} ${f(r.med)}`).join(", ");
  return {
    id: [[`Berapa harga tanah per meter di Bali (2026)?`, `Dari ${s.n} listing tanah yang sedang kami pasarkan (per ${date}), harga penawaran berkisar ${f(s.min)} – ${f(s.max)}. Median per area: ${tops}.`, 1],
      [`Di area mana harga tanah paling terjangkau?`, `Dari listing kami saat ini, median terendah ada di ${s.cheap.name} (${f(s.cheap.med)}), sedangkan termahal di ${s.dear.name} (${f(s.dear.med)}).`],
      [`1 are berapa meter persegi?`, `1 are = 100 m². Jadi harga per are dibagi 100 sama dengan harga per m² (misalnya Rp500 jt per are = Rp5 jt per m²).`],
      [`Apakah ini sama dengan NJOP atau harga transaksi?`, `Tidak. Angka di halaman ini adalah harga penawaran (asking price) listing kami, bukan harga transaksi, NJOP, atau penilaian appraisal resmi.`]],
    en: [[`What is the land price per square meter in Bali (2026)?`, `Across ${s.n} land listings we are currently marketing (as of ${date}), asking prices range from ${f(s.min)} to ${f(s.max)}. Median by area: ${tops}.`, 1],
      [`Which area has the most affordable land?`, `In our current listings, the lowest median is in ${s.cheap.name} (${f(s.cheap.med)}) and the highest in ${s.dear.name} (${f(s.dear.med)}).`],
      [`How many square meters is 1 are?`, `1 are = 100 m². So the price per are divided by 100 is the price per m² (e.g. IDR 500M per are = IDR 5M per m²).`],
      [`Is this the same as NJOP or transaction prices?`, `No. The figures here are asking prices of our listings, not transaction prices, the tax value (NJOP) or an official appraisal.`]],
    ru: [[`Сколько стоит земля на Бали за м² (2026)?`, `По ${s.n} участкам, которые мы сейчас продаём (на ${date}), цены предложения — от ${f(s.min)} до ${f(s.max)}. Медиана по районам: ${tops}.`, 1],
      [`Где земля дешевле всего?`, `По нашим текущим объектам самая низкая медиана — ${s.cheap.name} (${f(s.cheap.med)}), самая высокая — ${s.dear.name} (${f(s.dear.med)}).`],
      [`Сколько квадратных метров в 1 аре?`, `1 ар = 100 м². Цена за ар, делённая на 100, — это цена за м² (например, 500 млн IDR за ар = 5 млн IDR за м²).`],
      [`Это кадастровая стоимость (NJOP) или цена сделки?`, `Нет. Здесь цены предложения наших объектов, а не цены сделок, не NJOP и не официальная оценка.`]]
  }[L].map((q) => q);
}
const PRICE_CSS = `<style>
.pt-sum{max-width:70ch;font-size:16px;background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--sand);border-radius:12px;padding:12px 14px;margin:4px 0 0}
.pt{width:100%;border-collapse:collapse;font-size:15px;margin-top:8px}
.pt th,.pt td{padding:12px 10px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
.pt thead th{font-family:var(--mono);font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);font-weight:600}
.pt a{color:var(--sea);font-weight:700}.pt td.n{white-space:nowrap}.pt td b{color:var(--sea)}
.pt details{margin-top:6px;font-size:14px}.pt summary{cursor:pointer;color:var(--muted)}
.pt details ul{margin:6px 0 0;padding-left:18px}.pt details li{margin:3px 0}
.pt-w{overflow-x:auto}.pt-note{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:14px 16px;color:var(--muted);font-size:14px;margin-top:18px}
@media (max-width:620px){.pt thead{display:none}.pt,.pt tbody,.pt tr,.pt td{display:block;width:100%}.pt tr{border-bottom:1px solid var(--line);padding:10px 0}.pt td{border:0;padding:3px 0}
.pt td[data-l]::before{content:attr(data-l) ": ";color:var(--muted);font-size:13px}.pt td:first-child{font-weight:700;font-size:17px}}
</style>`;
function renderPrices({ rows, L, root, esc, date, ...rest }) {
  const t = PRICES[L];
  const fmt = (v) => (L === "id" ? "Rp" + (v / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 1 }) + " jt" : L === "en" ? "IDR " + (v / 1e6).toLocaleString("en-US", { maximumFractionDigits: 1 }) + "M" : (v / 1e6).toLocaleString("ru-RU", { maximumFractionDigits: 1 }) + " млн IDR") + t.per;
  const wa = "https://wa.me/62812868080?text=" + encodeURIComponent(t.waText);
  const body = `
  ${PRICE_CSS}
  <header class="ar-hero">
    <div class="eyebrow">${esc(t.eyebrow)}</div>
    <h1>${esc(t.h1)}</h1>
    <p class="lead">${esc(t.lead)}</p>
    <div class="ar-stats"><span>${rows.reduce((a, r) => a + r.n, 0)} ${esc(t.items)}<small>${esc(t.upd)} ${esc(date)}</small></span></div>
      ${rows.length ? `<p class="pt-sum">${esc(priceSummary(rows, L))}</p>` : ""}
  </header>
  <section class="ar-type">
    <div class="pt-w"><table class="pt"><thead><tr>${t.th.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>
    ${rows.map((r) => `<tr><td>${r.href ? `<a href="${root}${r.href}">${esc(r.name)}</a>` : esc(r.name)}
      <details><summary>${esc(t.see)}</summary><ul>${r.items.map((i) => `<li><a href="${root}${i.href}">${esc(i.title)}</a> — ${esc(fmt(i.v))}</li>`).join("")}</ul></details></td>
      <td data-l="${esc(t.th[1])}">${r.n}</td><td class="n" data-l="${esc(t.th[2])}">${esc(fmt(r.min))}</td><td class="n" data-l="${esc(t.th[3])}"><b>${esc(fmt(r.med))}</b></td><td class="n" data-l="${esc(t.th[4])}">${esc(fmt(r.max))}</td></tr>`).join("\n    ")}
    </tbody></table></div>
    <p class="pt-note">${esc(t.note)}</p>
  </section>
  <section class="ar-about" aria-labelledby="h-pfaq">
    <h2 id="h-pfaq">${esc(XT[L].faq)}</h2>
    <div class="ar-faq">${priceFaq(rows, L, date).map((q) => `<details${q[2] ? " open" : ""}><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join("")}</div>
  </section>
  <section class="ask">
    <h2>${esc(t.own)}</h2>
    <p>${esc(t.ownP)}</p>
    <div class="actions">
      <a class="btn wa" href="${wa}" target="_blank" rel="noopener">${waIcon}${esc(t.wa)}</a>
      <a class="btn ghost" href="${root}estimasi-harga-tanah.html">${esc(EST[L].h1)}</a>
      <a class="btn ghost" href="${root}inquiry.html#owner">${esc(t.ownBtn)}</a>
    </div>
  </section>
  <p style="margin-top:28px"><a class="more-link" href="${root}listings.html#t-tanah">${esc(t.all)} →</a></p>`;
  return shell({ L, root, esc, title: t.title, body, ...rest });
}

// ---------- Estimasi harga tanah untuk pemilik (permintaan pemilik 9 Des 2026) ----------
// Dari data yang sama dengan harga-tanah.html: luas × harga penawaran per m² (min / median / maks) listing tanah tersedia per area.
const EST = {
  id: { title: "Berapa Harga Tanah Saya? Estimasi Harga Tanah di Bali 2026 | Bali Are Property", eyebrow: "Untuk pemilik tanah",
    h1: "Berapa harga tanah saya?", lead: "Pilih area dan isi luas tanah — kami hitung perkiraan harga penawaran dari listing tanah yang sedang kami pasarkan di area itu.",
    desc: "Estimasi harga tanah di Bali 2026: pilih area (Ungasan, Jimbaran, Pecatu, Pandawa, Canggu, Ubud …) dan luas, lihat kisaran harga dari listing sekitar. Gratis, lalu konsultasi via WhatsApp.",
    area: "Area tanah", size: "Luas tanah", unitM: "m²", unitA: "are", calc: "Hitung estimasi", pick: "Pilih area…",
    res: "Perkiraan harga penawaran", range: "Kisaran", per: "Median per m²", basis: (n, a) => `Berdasarkan ${n} listing tanah yang kami pasarkan di ${a}.`, one: "Baru 1 listing pembanding di area ini — anggap sebagai gambaran kasar.",
    comp: "Listing pembanding", factors: "Harga akhir dipengaruhi: zona (ITR), lebar & akses jalan, view (laut/sawah), posisi hook, bentuk tanah, dan status sertifikat.",
    note: "Ini perkiraan harga PENAWARAN dari listing kami, bukan harga transaksi, NJOP, atau penilaian (appraisal) resmi.",
    cta: "Minta penilaian gratis & titip jual", ctaP: "Kirim lokasi dan foto tanah via WhatsApp — Bagoes (agen properti Bali sejak 2009) bandingkan dengan pasar dan bantu pasarkan ke buyer lokal & internasional.",
    wa: "Minta penilaian via WhatsApp", form: "Isi form titip jual", none: "Area Anda tidak ada di daftar?", noneP: "Tanyakan saja via WhatsApp — kami punya data dan jaringan di hampir seluruh Bali.",
    waMsg: (a, l, e) => `Halo Pak Bagoes, saya punya tanah di ${a} seluas ${l}. Estimasi di website: ${e}. Saya ingin minta penilaian dan titip jual.`, waNone: "Halo Pak Bagoes, saya punya tanah di Bali dan ingin tahu kisaran harganya. Lokasinya di ", upd: "Data diperbarui", items: "listing tanah" },
  en: { title: "What Is My Land Worth? Bali Land Price Estimate 2026 | Bali Are Property", eyebrow: "For land owners",
    h1: "What is my land worth?", lead: "Pick the area and enter the land size — we estimate an asking price from the land listings we currently market in that area.",
    desc: "Bali land price estimate 2026: choose an area (Ungasan, Jimbaran, Pecatu, Pandawa, Canggu, Ubud …) and size, see the price range from nearby listings. Free, then talk on WhatsApp.",
    area: "Land area (location)", size: "Land size", unitM: "m²", unitA: "are", calc: "Estimate", pick: "Choose an area…",
    res: "Estimated asking price", range: "Range", per: "Median per m²", basis: (n, a) => `Based on ${n} land listings we market in ${a}.`, one: "Only 1 comparable listing in this area so far — treat it as a rough guide.",
    comp: "Comparable listings", factors: "The final price depends on zoning (ITR), road width & access, view (ocean/rice field), corner position, plot shape and title status.",
    note: "This is an estimate of ASKING prices from our listings — not a transaction price, NJOP tax value or official appraisal.",
    cta: "Get a free valuation & sell with us", ctaP: "Send the location and photos on WhatsApp — Bagoes (Bali property agent since 2009) compares it with the market and markets it to local & international buyers.",
    wa: "Ask for a valuation on WhatsApp", form: "Fill in the listing form", none: "Your area isn't listed?", noneP: "Just ask on WhatsApp — we have data and contacts across most of Bali.",
    waMsg: (a, l, e) => `Hello Pak Bagoes, I own land in ${a}, ${l}. The website estimate: ${e}. I'd like a valuation and to list it for sale.`, waNone: "Hello Pak Bagoes, I own land in Bali and would like to know its price range. It is located in ", upd: "Data updated", items: "land listings" },
  ru: { title: "Сколько стоит моя земля? Оценка цены участка на Бали 2026 | Bali Are Property", eyebrow: "Для владельцев земли",
    h1: "Сколько стоит моя земля?", lead: "Выберите район и укажите площадь — мы рассчитаем ориентировочную цену предложения по участкам, которые сейчас продаём в этом районе.",
    desc: "Оценка цены земли на Бали 2026: выберите район (Унгасан, Джимбаран, Пекату, Пандава, Чангу, Убуд …) и площадь, посмотрите диапазон цен по соседним объектам. Бесплатно, затем — WhatsApp.",
    area: "Район участка", size: "Площадь участка", unitM: "м²", unitA: "аре", calc: "Рассчитать", pick: "Выберите район…",
    res: "Ориентировочная цена предложения", range: "Диапазон", per: "Медиана за м²", basis: (n, a) => `На основе ${n} участков, которые мы продаём в районе ${a}.`, one: "Пока только 1 сопоставимый объект в этом районе — считайте это грубым ориентиром.",
    comp: "Сопоставимые объекты", factors: "Итоговая цена зависит от зоны (ITR), ширины дороги и подъезда, вида (океан/рис), углового положения, формы участка и статуса сертификата.",
    note: "Это оценка цен ПРЕДЛОЖЕНИЯ по нашим объектам, а не цена сделки, кадастровая стоимость (NJOP) или официальная оценка.",
    cta: "Бесплатная оценка и продажа через нас", ctaP: "Пришлите локацию и фото в WhatsApp — Багус (агент по недвижимости на Бали с 2009 г.) сравнит с рынком и предложит участок местным и иностранным покупателям.",
    wa: "Запросить оценку в WhatsApp", form: "Заполнить форму продажи", none: "Вашего района нет в списке?", noneP: "Просто спросите в WhatsApp — у нас есть данные и контакты почти по всему Бали.",
    waMsg: (a, l, e) => `Здравствуйте, Багус! У меня участок в районе ${a}, ${l}. Оценка на сайте: ${e}. Хочу получить оценку и выставить на продажу.`, waNone: "Здравствуйте, Багус! У меня участок на Бали, хочу узнать диапазон цены. Он находится в ", upd: "Данные обновлены", items: "участков" }
};
const EST_CSS = `<style>
.es{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:18px;margin-top:8px}
.es-f,.es-r{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:18px}
.es label{display:block;font-weight:700;font-size:14px;margin:0 0 6px}
.es select,.es input{width:100%;font:inherit;font-size:17px;padding:12px;border-radius:12px;border:1px solid var(--line);background:var(--card,transparent);color:inherit}
.es .row{display:flex;gap:8px;margin-bottom:14px}.es .row input{flex:1}
.es .u{display:flex;border:1px solid var(--line);border-radius:12px;overflow:hidden;flex:none}.es .u button{font:inherit;font-weight:700;padding:0 14px;border:0;background:transparent;color:inherit;cursor:pointer}
.es .u button[aria-pressed=true]{background:var(--sea);color:#fff}
.es-r .big{font-family:var(--display);font-size:clamp(30px,6vw,44px);font-weight:800;line-height:1.05;margin:4px 0 6px}
.es-r .k{font-family:var(--mono);font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.es-r .fx{display:block;color:var(--muted);font-size:14px}
.es-r dl{display:grid;grid-template-columns:auto 1fr;gap:4px 14px;margin:12px 0;font-size:15px}.es-r dt{color:var(--muted)}.es-r dd{margin:0;font-weight:700}
.es-r ul{margin:6px 0 0;padding-left:18px;font-size:14px}.es-r li{margin:3px 0}.es-r a{color:var(--sea)}
.es-r .warn{font-size:13px;color:var(--muted);margin-top:10px}.es-empty{color:var(--muted)}
@media (max-width:760px){.es{grid-template-columns:1fr}}
</style>`;
function renderEstimate({ rows, L, root, esc, date, kurs, ...rest }) {
  const t = EST[L];
  const data = rows.map((r) => ({ name: r.name, n: r.n, min: r.min, med: r.med, max: r.max, items: r.items.slice(0, 6).map((i) => [i.title, root + i.href]) }));
  const S = { basis: rows.map(() => 0), one: t.one };
  const waNone = "https://wa.me/62812868080?text=" + encodeURIComponent(t.waNone);
  const body = `
  ${PRICE_CSS}${EST_CSS}
  <header class="ar-hero">
    <div class="eyebrow">${esc(t.eyebrow)}</div>
    <h1>${esc(t.h1)}</h1>
    <p class="lead">${esc(t.lead)}</p>
    <div class="ar-stats"><span>${rows.reduce((a, r) => a + r.n, 0)} ${esc(t.items)}<small>${esc(t.upd)} ${esc(date)}</small></span></div>
  </header>
  <section class="es" data-noi18n>
    <form class="es-f" id="es-f" onsubmit="return false">
      <label for="es-a">${esc(t.area)}</label>
      <div class="row"><select id="es-a"><option value="">${esc(t.pick)}</option>${rows.map((r, i) => `<option value="${i}">${esc(r.name)} (${r.n})</option>`).join("")}</select></div>
      <label for="es-l">${esc(t.size)}</label>
      <div class="row"><input id="es-l" type="number" inputmode="decimal" min="1" step="any" placeholder="500"><span class="u" role="group"><button type="button" data-u="m" aria-pressed="true">${esc(t.unitM)}</button><button type="button" data-u="a" aria-pressed="false">${esc(t.unitA)}</button></span></div>
      <p class="warn">${esc(t.factors)}</p>
    </form>
    <div class="es-r" id="es-r" aria-live="polite"><p class="es-empty">${esc(t.lead)}</p></div>
  </section>
  <p class="pt-note">${esc(t.note)}</p>
  <section class="ask">
    <h2>${esc(t.cta)}</h2>
    <p>${esc(t.ctaP)}</p>
    <div class="actions">
      <a class="btn wa" id="es-wa" href="${waNone}" target="_blank" rel="noopener">${waIcon}${esc(t.wa)}</a>
      <a class="btn ghost" href="${root}inquiry.html#owner">${esc(t.form)}</a>
    </div>
    <p style="margin-top:14px;color:var(--muted)"><b>${esc(t.none)}</b> ${esc(t.noneP)} <a href="${waNone}" target="_blank" rel="noopener">WhatsApp →</a></p>
  </section>
  <p style="margin-top:28px"><a class="more-link" href="${root}harga-tanah.html">${esc(PRICES[L].h1)} →</a></p>
<script>
(function(){
var D=${JSON.stringify(data)},L=${JSON.stringify(L)},USD=${(kurs && kurs.usd) || 0};
var T=${JSON.stringify({ res: t.res, range: t.range, per: t.per, comp: t.comp, one: t.one, unitM: t.unitM, unitA: t.unitA })};
var BASIS=${JSON.stringify(rows.map((r) => t.basis(r.n, r.name)))}, MSG=${t.waMsg.toString()};
var unit="m",a=document.getElementById("es-a"),l=document.getElementById("es-l"),out=document.getElementById("es-r"),wa=document.getElementById("es-wa"),base=wa.href;
function big(v){var b=v/1e9;if(L==="id")return v>=1e9?"Rp"+b.toLocaleString("id-ID",{maximumFractionDigits:2})+" Miliar":"Rp"+Math.round(v/1e6).toLocaleString("id-ID")+" jt";
 if(L==="en")return v>=1e9?"IDR "+b.toLocaleString("en-US",{maximumFractionDigits:2})+" billion":"IDR "+Math.round(v/1e6).toLocaleString("en-US")+" million";
 return v>=1e9?b.toLocaleString("ru-RU",{maximumFractionDigits:2})+" млрд IDR":Math.round(v/1e6).toLocaleString("ru-RU")+" млн IDR";}
function m2(v){return L==="id"?"Rp"+(v/1e6).toLocaleString("id-ID",{maximumFractionDigits:1})+" jt/m²":L==="en"?"IDR "+(v/1e6).toLocaleString("en-US",{maximumFractionDigits:1})+"M/m²":(v/1e6).toLocaleString("ru-RU",{maximumFractionDigits:1})+" млн IDR/м²";}
function usd(v){return USD&&L!=="id"?'<span class="fx">≈ US$'+Math.round(v/USD/1000).toLocaleString("en-US")+"k</span>":"";}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]});}
function run(){var i=a.value,v=parseFloat(String(l.value).replace(",","."));
 if(i===""||!(v>0)){wa.href=base;return;}
 var r=D[i],m=unit==="a"?v*100:v,est=m*r.med,lo=m*r.min,hi=m*r.max,size=(unit==="a"?v+" "+T.unitA+" (":"")+m.toLocaleString(L==="id"?"id-ID":L==="ru"?"ru-RU":"en-US")+" "+T.unitM+(unit==="a"?")":"");
 out.innerHTML='<div class="k">'+esc(T.res)+'</div><div class="big">'+esc(big(est))+'</div>'+usd(est)+
  '<dl>'+(r.n>1?'<dt>'+esc(T.range)+'</dt><dd>'+esc(big(lo))+' – '+esc(big(hi))+'</dd>':'')+'<dt>'+esc(T.per)+'</dt><dd>'+esc(m2(r.med))+'</dd></dl>'+
  '<p>'+esc(BASIS[i])+(r.n<2?' '+esc(T.one):'')+'</p><div class="k" style="margin-top:12px">'+esc(T.comp)+'</div><ul>'+r.items.map(function(x){return '<li><a href="'+x[1]+'">'+esc(x[0])+'</a></li>';}).join("")+'</ul>';
 wa.href="https://wa.me/62812868080?text="+encodeURIComponent(MSG(r.name,size,big(est)+(r.n>1?" ("+big(lo)+" – "+big(hi)+")":"")));}
a.addEventListener("change",run);l.addEventListener("input",run);
[].forEach.call(document.querySelectorAll(".es .u button"),function(b){b.addEventListener("click",function(){unit=b.getAttribute("data-u");[].forEach.call(document.querySelectorAll(".es .u button"),function(x){x.setAttribute("aria-pressed",x===b);});run();});});
})();
</script>`;
  return shell({ L, root, esc, title: t.title, body, ...rest });
}

module.exports = { renderEstimate, EST, areaFaq, priceFaq, areaList, renderArea, renderAreaHub, renderSold, SOLD, renderPrices, PRICES, AREAS, matches, L10N, fmtIdr };
