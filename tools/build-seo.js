// Membuat halaman English/Rusia, halaman per listing, sitemap, dan tag SEO.
// Jalankan dari folder repo:  node tools/build-seo.js
// Sumber yang diedit tangan: index.html, inquiry.html, i18n.js. File lain di en/, ru/, listing/ dibuat ulang otomatis.
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const SEOT = require("./seo-titles.js");
const { kurs: getKurs, fxLine } = require("./kurs.js");
// Di GitHub Actions font Google boleh dimuat (ukuran PDF & gambar og lebih akurat); di tempat lain semua jaringan diblokir.
const netRoute = (r) => (process.env.GITHUB_ACTIONS && /^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(r.request().url()) ? r.continue() : r.abort());
const BASE = "https://baliareproperty.com/";
const LANGS = ["id", "en", "ru"];
const LOCALE = { id: "id_ID", en: "en_US", ru: "ru_RU" };
const DESC = {
  id: "Jual tanah, villa, dan rumah di Bali: Jimbaran, Uluwatu, Ungasan, Pandawa, Canggu, Ubud. Sertifikat jelas, harga transparan, tanya langsung via WhatsApp.",
  en: "Land, villas and houses for sale in Bali: Jimbaran, Uluwatu, Ungasan, Pandawa, Canggu, Ubud. Clear titles, transparent prices, ask directly on WhatsApp.",
  ru: "Продажа земли, вилл и домов на Бали: Джимбаран, Улувату, Унгасан, Пандава, Чангу, Убуд. Понятные документы и цены, пишите в WhatsApp."
};
const INQ_DESC = {
  id: "Form inquiry Bali Are Property: cari properti atau titip jual properti Anda di seluruh Bali, langsung terhubung ke WhatsApp.",
  en: "Bali Are Property inquiry form: find a property or list yours anywhere in Bali, sent straight to WhatsApp.",
  ru: "Форма запроса Bali Are Property: найти недвижимость или продать свою на Бали — сразу в WhatsApp."
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const write = (f, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), s); };
const langDir = (L) => (L === "id" ? "" : L + "/");
const url = (L, p) => BASE + langDir(L) + p;

const AGENT = { "@type": "RealEstateAgent", "@id": BASE + "#agent", name: "Bali Are Property", url: BASE,
  telephone: "+62812868080", image: BASE + "og.png", logo: BASE + "logo.png",
  areaServed: { "@type": "Place", name: "Bali, Indonesia" },
  // Alamat = Google Business Profile (dibuat pemilik 23 Nov 2026); samakan bila profil diubah
  address: { "@type": "PostalAddress", streetAddress: "Jl. Sedap Malam No.18, Sanur Kaja", addressLocality: "Denpasar Selatan, Denpasar", addressRegion: "Bali", postalCode: "80237", addressCountry: "ID" },
  hasMap: "https://www.google.com/maps?cid=18329018382978472684",
  sameAs: ["https://www.google.com/maps?cid=18329018382978472684", "https://www.instagram.com/bali.are/", "https://www.threads.com/@bali.are",
    "https://www.facebook.com/682981281566061", "https://t.me/baliareproperty", "https://www.tiktok.com/@baliarepro"] };

const ogFile = (L) => (L === "id" ? "og.png" : "og-" + L + ".png");
function seo({ L, pageUrl, alts, desc, ogTitle, jsonld, image }) {
  const link = LANGS.map((k) => `<link rel="alternate" hreflang="${k}" href="${alts[k]}">`).join("\n");
  return `<!--seo-->
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${pageUrl}">
${link}
<link rel="alternate" hreflang="x-default" href="${alts.id}">
<link rel="icon" href="${BASE}favicon.ico" sizes="48x48">
<link rel="icon" href="${BASE}favicon.svg" type="image/svg+xml">
<link rel="icon" href="${BASE}favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="${BASE}apple-touch-icon.png">
<link rel="manifest" href="${BASE}site.webmanifest">
<meta name="theme-color" content="#0B1E19">
<link rel="stylesheet" href="/glass.css?v=4">
<script src="/bg.js?v=1" defer></script>
<script src="/app.js" defer></script>
<meta property="og:type" content="website">
<meta property="og:site_name" content="Bali Are Property">
<meta property="og:title" content="${esc(ogTitle)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${pageUrl}">
${image ? `<meta property="og:image" content="${image}">` : `<meta property="og:image" content="${BASE}${ogFile(L)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">`}
<meta property="og:locale" content="${LOCALE[L]}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, "\\u003c")}</script>
<!--/seo-->`;
}
const putSeo = (html, block) => html.replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, block);

function setFlags(html, hrefs, cur) {
  return html.replace(/<a class="lang-btn" data-lang="(id|en|ru)" hreflang="\1" href="[^"]*"([^>]*?) aria-current="(?:true|false)"/g,
    (m, k, mid) => `<a class="lang-btn" data-lang="${k}" hreflang="${k}" href="${hrefs[k]}"${mid} aria-current="${k === cur}"`)
    .replace(/(<a class="lang-btn"[^>]*?) aria-pressed="(?:true|false)"/g, "$1");
}
const rel = (from, to) => { // relatif dari folder halaman "from" ke file "to" (keduanya relatif ke root situs)
  let r = path.posix.relative(path.posix.dirname("/" + from), "/" + to);
  if (to.endsWith("/") || to === "") r = r ? r + "/" : "./";
  return r || "./";
};

function parseRp(t) {
  t = (t || "").replace(/\s|±|≈/g, "");
  const m = t.match(/Rp([\d.,]+)(Miliar|M|jt)?/);
  if (!m) return null;
  if (m[2]) return Math.round(parseFloat(m[1].replace(/\./g, "").replace(",", ".")) * (m[2] === "jt" ? 1e6 : 1e9));
  return parseInt(m[1].replace(/\./g, ""), 10);
}

(async () => {
  const PJC = require("./proyek-cards.js");
  const srcIndex = PJC.stripProjects(read("listings.html")); // kartu proyek disisipkan ulang saat menulis katalog
  const srcInq = read("inquiry.html");
  const head = srcIndex.split("<head>")[1].split("</head>")[0]
    .replace(/<title>[\s\S]*?<\/title>\n?/, "").replace(/<!--seo-->[\s\S]*?<!--\/seo-->\n?/, "");
  const copyScript = (srcIndex.match(/  var btn=document\.getElementById\('copy'\);[\s\S]*?\n  \}\);/) || [""])[0];

  // Versi runtime sementara untuk diterjemahkan oleh i18n.js di browser
  const tmp = ".build-tmp.html";
  write(tmp, srcIndex.replace(' data-static-lang="id"', "").replace(/(<script>\n\(function\(\)\{\n  var box=document.getElementById\('visits'\))/, "<script type=\"text/plain\">\n(function(){\n  var box=document.getElementById('visits')"));
  const KURS = await getKurs();
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.route(/^https?:/, (r) => r.abort());
  const out = {};
  let fxVals = null; // per kartu: teks "≈ US$… · €…" untuk tiap angka harga (hanya EN/RU)
  for (const L of LANGS) {
    await page.goto("file://" + path.join(ROOT, tmp) + "?lang=" + L);
    await page.waitForFunction(() => window.BAP_I18N);
    if (L !== "id" && fxVals) await page.evaluate((vals) => {
      [...document.querySelectorAll("article.card")].forEach((c, i) => {
        if (c.classList.contains("sold")) return;
        [...c.querySelectorAll(".price > div > b")].forEach((b, j) => {
          const t = (vals[i] || [])[j];
          if (!t) return;
          const s = document.createElement("span"); s.className = "fx"; s.setAttribute("data-noi18n", ""); s.textContent = t; b.after(s);
        });
      });
    }, fxVals[L]);
    out[L] = await page.evaluate((L) => {
      const T = (s) => window.BAP_I18N.tr(s, L);
      const cards = [...document.querySelectorAll("article.card")].map((c) => {
        const h4 = c.querySelector("h4"), a = h4.querySelector("a");
        const slug = a.getAttribute("href").replace(/^listing\//, "").replace(/\.html$/, "");
        const area = c.closest(".area"), sec = c.closest("section.type");
        const clone = c.cloneNode(true);
        const h1 = document.createElement("h1"); h1.innerHTML = clone.querySelector("h4 a").innerHTML;
        clone.querySelector("h4").replaceWith(h1);
        const pb = c.querySelector(".price .hl b") || c.querySelector(".price b");
        return { slug, title: h4.textContent.trim().replace(/\s+/g, " "),
          desc: (c.querySelector(".desc") || {}).textContent || "",
          eyebrow: (c.querySelector(".eyebrow") || {}).textContent || "",
          type: sec.querySelector("h2").textContent.trim(), areaTitle: area.querySelector(".area-head h3").textContent.trim(),
          areaSub: area.querySelector(".area-head p").textContent.trim(),
          rec: c.classList.contains("recommended"),
          sold: c.classList.contains("sold") || /SOLD/.test(c.innerHTML), priceText: pb ? pb.textContent : "",
          typeKey: sec.dataset.type, areaKey: area.dataset.area, cardHtml: c.outerHTML,
          priceBs: [...c.querySelectorAll(".price > div > b")].map((b) => b.textContent),
          specs: [...c.querySelectorAll("dl.specs > div")].map((d) => [(d.querySelector("dt") || {}).textContent, (d.querySelector("dd") || {}).textContent].map((x) => (x || "").replace(/\s+/g, " ").trim())).filter((x) => x[0] && x[1]),
          html: clone.outerHTML };
      });
      document.documentElement.setAttribute("lang", L);
      return { cards, html: "<!doctype html>\n" + document.documentElement.outerHTML,
        title: document.title, back: T("← Lihat semua listing"), detail: T("Detail listing"),
        typeNames: [...document.querySelectorAll("section.type h2")].map((h) => h.textContent.trim()),
        cta: document.querySelector(".cta-duo").outerHTML, contact: document.querySelector("section.contact").outerHTML,
        footer: document.querySelector("footer > span").textContent };
    }, L);
    if (L === "id" && KURS) fxVals = Object.fromEntries(["en", "ru"].map((k) => [k, out.id.cards.map((c) => c.priceBs.map((t) => fxLine(parseRp(t), KURS, k)))]));
  }
  fs.unlinkSync(path.join(ROOT, tmp));

  const idCards = out.id.cards;
  // Harga utama dalam US$ (mis. leasehold): pakai baris rupiah pertama di kartu ("Setara rupiah ±…")
  const prices = Object.fromEntries(idCards.map((c) => [c.slug, parseRp(c.priceText) ?? (c.priceBs.map(parseRp).find((v) => v) || null)]));
  // Halaman per area: keanggotaan dihitung dari kartu Indonesia, lalu dipetakan ke kartu tiap bahasa
  const AR = require("./area.js");
  const idAreas = AR.areaList(idCards.map((c) => ({ ...c, total: prices[c.slug] })));
  const areasFor = (L) => idAreas.map((a) => ({ ...a, cards: a.cards.map((c) => ({ ...out[L].cards.find((x) => x.slug === c.slug), total: prices[c.slug] })) }));
  const areaOf = (slug) => idAreas.filter((a) => a.cards.some((c) => c.slug === slug)).pop(); // paling spesifik

  // ---------- Feed listing untuk portal (Lamudi dll.) — permintaan pemilik 14 Des 2026 ----------
  const writeFeed = () =>
  // feed.xml + feed.json di root: semua listing tampil & belum terjual (listing yang laku/diturunkan hilang dari feed = turun di portal).
  // Villa/rumah/komersial: alamat hanya patokan area (tanpa alamat lengkap/titik peta); link Maps hanya untuk tanah.
  {
    const xe = (v) => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    const meta = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, "tools/listing-meta.json"), "utf8")); } catch (e) { return {}; } })();
    const TYPE = { tanah: "land", villa: "villa", rumah: "house", komersial: "commercial" };
    const num = (t) => { const m = String(t || "").replace(/\./g, "").replace(",", ".").match(/[\d.]+/); return m ? parseFloat(m[0]) : null; };
    const spec = (c, re) => (c.specs.find(([n]) => re.test(n)) || [])[1] || "";
    const enOf = Object.fromEntries(out.en.cards.map((c) => [c.slug, c]));
    const items = idCards.filter((c) => !c.sold && !/data-status="hidden"/.test(c.cardHtml)).map((c) => {
      const all = c.cardHtml.replace(/<[^>]+>/g, " ");
      const hlLab = (c.cardHtml.match(/<div class="hl"><small>([^<]*)<\/small>/) || c.cardHtml.match(/<div[^>]*><small>([^<]*)<\/small><b>/) || [])[1] || "";
      const status = spec(c, /^Status$/i), labels = [...c.cardHtml.matchAll(/<small>([^<]*)<\/small><b>/g)].map((m) => m[1]).join(" | ");
      const rent = /sewa|per tahun|\/th/i.test(hlLab) && !/leasehold/i.test(hlLab);
      const lease = /leasehold/i.test(hlLab) || (/leasehold/i.test(status) && !/freehold|SHM/i.test(status + hlLab));
      const offer = rent ? "rent" : lease ? "leasehold" : "sale";
      const yrs = ((hlLab + " " + status).match(/(\d{1,2})\s*(tahun|th\b|years?)/i) || [])[1];
      const usd = (c.priceBs.find((t) => /US\$|USD/.test(t)) || "").replace(/[^\d]/g, "");
      const kab = (c.areaSub.match(/(Kabupaten|Kota)\s+([^·]+)/) || [])[2] || "";
      const eb = c.eyebrow.split("·").map((x) => x.trim()).filter(Boolean);
      const maps = c.typeKey === "tanah" ? ((c.cardHtml.match(/href="(https:\/\/(?:www\.)?(?:google\.[^"]*\/maps|maps\.app\.goo\.gl|goo\.gl\/maps)[^"]*)"/) || [])[1] || "") : "";
      const en = enOf[c.slug] || {};
      return { id: c.slug, url: url("id", "listing/" + c.slug + ".html"), url_en: url("en", "listing/" + c.slug + ".html"), url_ru: url("ru", "listing/" + c.slug + ".html"),
        type: TYPE[c.typeKey] || c.typeKey, offer, title: c.title, title_en: en.title || "", description: c.desc.replace(/\s+/g, " ").trim(), description_en: (en.desc || "").replace(/\s+/g, " ").trim(),
        price: prices[c.slug] || null, currency: "IDR", price_text: c.priceText.trim(), price_label: hlLab.trim(), price_lines: labels, price_usd: usd ? +usd : null, lease_years: yrs ? +yrs : null,
        land_m2: num(spec(c, /Luas tanah/i)), building_m2: num(spec(c, /Luas bangunan/i)), bedrooms: num(spec(c, /Kamar tidur/i)), bathrooms: num(spec(c, /Kamar mandi/i)),
        certificate: spec(c, /Sertifikat|Legalitas/i) || (/SHM/.test(status) ? "SHM" : ""), zoning: spec(c, /^Zona/i),
        location: { area: eb[0] || "", district: eb[1] || c.areaTitle.replace(/^Area\s+/i, ""), regency: kab.trim(), province: "Bali", country: "ID",
          address: [eb.join(", "), kab ? "Kab. " + kab.trim() : "", "Bali"].filter(Boolean).join(", "), maps },
        images: photosOf(c.slug).map((p) => BASE + p),
        // Foto asli TANPA watermark (permintaan pemilik 23 Des 2026: Rumah123 tidak boleh watermark; Lamudi boleh → pakai `images`)
        images_clean: photosOf(c.slug).map((p) => { const b = path.basename(p.split("?")[0]).replace(/\.[^.]+$/, ""), d = path.join(ROOT, "img/listing", c.slug);
          const f = fs.existsSync(d) && fs.readdirSync(d).find((n) => n.replace(/\.[^.]+$/, "") === b); return f ? BASE + "img/listing/" + c.slug + "/" + f : null; }).filter(Boolean),
        specs: c.specs, added: (meta[c.slug] || {}).added || "", price_drop: (meta[c.slug] || {}).drop ? meta[c.slug].drop.at : "",
        agent: { name: "Bagoes – Bali Are Property", phone: "+62812868080", whatsapp: "https://wa.me/62812868080", email: "", office: "Jl. Sedap Malam No.18, Sanur Kaja, Denpasar Selatan 80237" } };
    });
    const gen = new Date().toISOString();
    fs.writeFileSync(path.join(ROOT, "feed.json"), JSON.stringify({ generated: gen, source: BASE, count: items.length, listings: items }, null, 1) + "\n");
    const tag = (k, v) => (v === null || v === undefined || v === "" ? "" : `<${k}>${xe(v)}</${k}>`);
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<listings generated="${gen}" source="${BASE}" count="${items.length}">\n` + items.map((x) =>
      `<listing>${tag("id", x.id)}${tag("url", x.url)}${tag("url_en", x.url_en)}${tag("type", x.type)}${tag("offer", x.offer)}` +
      `<title lang="id">${xe(x.title)}</title><title lang="en">${xe(x.title_en)}</title><description lang="id">${xe(x.description)}</description><description lang="en">${xe(x.description_en)}</description>` +
      `<price currency="IDR">${x.price || ""}</price>${tag("price_text", x.price_text)}${tag("price_label", x.price_label)}${tag("price_lines", x.price_lines)}${tag("price_usd", x.price_usd)}${tag("lease_years", x.lease_years)}` +
      `${tag("land_m2", x.land_m2)}${tag("building_m2", x.building_m2)}${tag("bedrooms", x.bedrooms)}${tag("bathrooms", x.bathrooms)}${tag("certificate", x.certificate)}${tag("zoning", x.zoning)}` +
      `<location>${tag("area", x.location.area)}${tag("district", x.location.district)}${tag("regency", x.location.regency)}${tag("province", "Bali")}${tag("country", "ID")}${tag("address", x.location.address)}${tag("maps", x.location.maps)}</location>` +
      `<images>${x.images.map((u) => `<image>${xe(u)}</image>`).join("")}</images>` +
      `<images_clean>${x.images_clean.map((u) => `<image>${xe(u)}</image>`).join("")}</images_clean>` +
      `<specs>${x.specs.map(([n, v]) => `<spec name="${xe(n)}">${xe(v)}</spec>`).join("")}</specs>${tag("added", x.added)}${tag("price_drop", x.price_drop)}` +
      `<agent>${tag("name", x.agent.name)}${tag("phone", x.agent.phone)}${tag("whatsapp", x.agent.whatsapp)}${tag("office", x.agent.office)}</agent></listing>`).join("\n") + "\n</listings>\n";
    fs.writeFileSync(path.join(ROOT, "feed.xml"), xml);
    console.log("feed.xml/feed.json:", items.length, "listing");
  };
  const CALC_BTN = { id: "Hitung biaya beli", en: "Estimate buying costs", ru: "Рассчитать расходы" };
  const calcIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2"/></svg>';

  // ---------- Halaman utama (3 bahasa) ----------
  for (const L of LANGS) {
    const file = langDir(L) + "listings.html";
    const alts = Object.fromEntries(LANGS.map((k) => [k, url(k, "listings.html")]));
    const jsonld = { "@context": "https://schema.org", "@graph": [AGENT,
      { "@type": "ItemList", name: L === "id" ? "Listing Properti Bali" : out[L].title,
        itemListElement: out[L].cards.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: url(L, "listing/" + c.slug + ".html"), name: c.title })) }] };
    const block = seo({ L, pageUrl: alts[L], alts, desc: DESC[L], ogTitle: out[L].title, jsonld });
    let html;
    if (L === "id") html = putSeo(srcIndex, block);
    else {
      html = putSeo(out[L].html, block)
        .replace('<html lang="' + L + '"', '<html lang="' + L + '" data-static-lang="' + L + '"')
        .replace(/ data-page-lang="[^"]*"/, "")
        .replace('src="i18n.js"', 'src="../i18n.js"')
        .replace('<script type="text/plain">', "<script>");
    }
    html = setFlags(html, Object.fromEntries(LANGS.map((k) => [k, rel(file, langDir(k) + "listings.html")])), L);
    html = PJC.injectProjects(html, L); // proyek developer → kategori Villa / Apartemen / Rumah
    write(file, html);
  }

  // ---------- Form inquiry (3 bahasa) ----------
  for (const L of LANGS) {
    const file = langDir(L) + "inquiry.html";
    const alts = Object.fromEntries(LANGS.map((k) => [k, url(k, "inquiry.html")]));
    const INQ_T = { id: 'Cari atau Titip Jual Properti di Bali – Form Inquiry | Bali Are Property', en: 'Find or List a Property in Bali – Inquiry Form | Bali Are Property', ru: 'Найти или продать недвижимость на Бали – заявка | Bali Are Property' };
    const block = seo({ L, pageUrl: alts[L], alts, desc: INQ_DESC[L], ogTitle: INQ_T[L],
      jsonld: { "@context": "https://schema.org", "@graph": [AGENT, { "@type": "ContactPage", url: alts[L], inLanguage: L, about: { "@id": BASE + "#agent" } }] } });
    let html = putSeo(srcInq, block).replace('data-page-lang="id"', 'data-page-lang="' + L + '"').replace(/<title>[^<]*<\/title>/, '<title>' + esc(INQ_T[L]) + '</title>');
    if (L !== "id") html = html.replace('<html lang="id"', '<html lang="' + L + '"').replace('src="i18n.js"', 'src="../i18n.js"');
    html = setFlags(html, Object.fromEntries(LANGS.map((k) => [k, rel(file, langDir(k) + "inquiry.html")])), L);
    write(file, html);
  }

  // ---------- Halaman per listing ----------
  const pageCss = `<style>
.lp-head{display:flex;flex-direction:column;gap:6px;padding-block:28px 18px}
a.eyebrow{text-decoration:none}
.back{align-self:flex-start;margin-top:12px;color:var(--sea);font-weight:600;text-decoration:none}
.back:hover{text-decoration:underline}
.crumb{color:var(--muted);font-size:14px;margin:0}
.crumb a{color:var(--sea);font-weight:600}
.card h1{font-family:var(--display);font-size:clamp(26px,5.5vw,34px);font-weight:700;margin:4px 0 0;line-height:1.15;text-wrap:balance}
main{display:flex;flex-direction:column;gap:22px}
main .cta-duo{margin-top:0}
.gallery{display:grid;grid-template-columns:2fr 1fr;grid-auto-rows:1fr;gap:8px;margin:0}
.gallery a{display:block;border-radius:12px;overflow:hidden;background:var(--line)}
.gallery img{width:100%;height:100%;object-fit:cover;display:block;aspect-ratio:4/3}
.gallery a:first-child{grid-row:span 2}
.gallery a:first-child img{aspect-ratio:auto}
.gallery.n1{grid-template-columns:1fr}.gallery.n1 a:first-child{grid-row:auto}.gallery.n1 a:first-child img{aspect-ratio:16/9}
.gallery.n2{grid-template-columns:1fr 1fr}.gallery.n2 a:first-child{grid-row:auto}.gallery.n2 a:first-child img{aspect-ratio:4/3}
.gallery a[data-more]{position:relative}.gallery a[data-more]::after{content:attr(data-more) " foto";position:absolute;right:8px;bottom:8px;background:rgba(0,0,0,.62);color:#fff;font:700 13px/1 var(--body,sans-serif);padding:6px 9px;border-radius:999px}
html[lang=en] .gallery a[data-more]::after{content:attr(data-more) " photos"}html[lang=ru] .gallery a[data-more]::after{content:attr(data-more) " фото"}
.gstrip{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;margin:8px 0 0;padding-bottom:4px;-webkit-overflow-scrolling:touch}
.gstrip a{flex:0 0 31%;scroll-snap-align:start;border-radius:10px;overflow:hidden;background:var(--line)}.gstrip img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block}
@media (max-width:560px){.gstrip a{flex-basis:42%}}
@media (max-width:560px){.gallery{grid-template-columns:1fr 1fr;grid-auto-rows:auto}.gallery a:first-child{grid-column:1/-1;grid-row:auto}.gallery a:first-child img{aspect-ratio:16/10}.gallery.n2 a:first-child{grid-column:auto}}
.print-only{display:none}
@media print{
  html:root{--bg:#F6F2EA !important;--surface:#FFFFFF !important;--ink:#1C2421 !important;--muted:#59625D !important;--line:#E2DACB !important;--sea:#123F36 !important;--sea-soft:#E2EBE5 !important;--sand:#946410 !important;--sand-soft:#F6EAD0 !important;--sold:#B3261E !important;color-scheme:light}
  @page{size:A4 portrait;margin:10mm}
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  html,body{background:#fff !important;color:var(--ink) !important;margin:0;padding:0}
  .wrap{max-width:none;padding:0;margin:0}
  .lp-head,.langs,main .cta-duo,section.contact,body>.wrap>footer,.actions,.back{display:none !important}
  a{color:inherit;text-decoration:none}
  main{width:auto;display:flex;flex-direction:column;gap:0;margin:0;box-sizing:border-box}
  .print-only{display:block}
  .print-head{display:flex;justify-content:space-between;align-items:center;gap:8mm;background:#123F36;color:#fff;padding:5mm 7mm;border-radius:2.5mm 2.5mm 0 0}
  .print-head .ph-brand{display:flex;align-items:center;gap:3.5mm}
  .print-head .ph-mark{width:11mm;height:11mm;flex:none}
  .print-head .ph-brand b{display:block;font-family:var(--display);font-size:17pt;font-weight:800;letter-spacing:-.01em;line-height:1}
  .print-head .ph-brand span{display:block;font-family:var(--mono);font-size:6.5pt;letter-spacing:.14em;text-transform:uppercase;color:#C9D6D3;margin-top:1.6mm}
  .print-head .ph-contact{text-align:right;font-size:8pt;line-height:1.45;color:#EDF0EA}
  .print-head .ph-contact b{color:#fff;font-weight:600}
  .print-band{height:1.6mm;background:var(--sand)}
  .card{border:0 !important;border-radius:0;padding:5mm 1mm 0;margin:0;gap:3.4mm;box-shadow:none;background:#fff}
  .card .card-top{gap:4mm}
  .card .eyebrow{font-size:7pt}
  .card h1{font-size:19pt;line-height:1.12;margin-top:1mm}
  .card .desc{font-size:8.8pt;line-height:1.45;margin:1.5mm 0 0;color:var(--muted);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
  .badge{font-size:6.5pt;padding:1mm 2.4mm}
  .rec-tag{font-size:6.5pt;padding:1.4mm 3mm}
  .sold-stamp{transform:rotate(-6deg) scale(.8)}
  .gallery{height:72mm;gap:2mm;grid-auto-rows:auto;break-inside:avoid}
  .gallery.n3{grid-template-columns:2fr 1fr;grid-template-rows:1fr 1fr}
  .gallery.n2{grid-template-columns:1fr 1fr;height:64mm}
  .gallery a{border-radius:2.5mm}
  .gstrip{display:none !important}.gallery a[data-more]::after{display:none}
  .gallery img{aspect-ratio:auto !important;height:100% !important}
  .price{border-radius:2.5mm;grid-template-columns:repeat(auto-fit,minmax(38mm,1fr))}
  .price div{padding:2.2mm 3.2mm}
  .price small{font-size:6.5pt;text-transform:uppercase;letter-spacing:.04em}
  .price b{font-size:13pt}
  dl.specs{grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6mm}
  dl.specs div{padding:1.5mm 0;gap:3mm}
  dl.specs dt{font-size:7.5pt}
  dl.specs dd{font-size:8pt}
  ul.points{font-size:8pt;gap:1.2mm 6mm;line-height:1.35}
  ul.points li{padding-left:3.6mm}
  ul.points li::before{width:1.5mm;height:1.5mm;left:0;top:.5em}
  ul.uses{gap:1.6mm}
  ul.uses li{font-size:7pt;padding:.8mm 2.6mm}
  .plot{padding:2mm;border-radius:2.5mm;max-height:46mm;overflow:hidden;break-inside:avoid}
  .plot svg{min-width:0;max-height:38mm;width:auto;max-width:100%;margin:0 auto}
  .plot p{font-size:6.5pt;margin-top:1mm}
  .print-foot{margin-top:5mm;display:grid;grid-template-columns:1.25fr 1fr;gap:4mm 10mm;align-items:end;padding:4mm 1mm 0;border-top:.4mm solid var(--line);font-size:8pt;line-height:1.45}
  .print-foot .pf-label{display:block;font-family:var(--mono);font-size:6.5pt;letter-spacing:.12em;text-transform:uppercase;color:var(--sea);margin-bottom:1mm}
  .print-foot .pf-name{font-family:var(--display);font-size:12pt;font-weight:700}
  .print-foot .pf-link{word-break:break-all;color:var(--sea)}
  .print-foot .pf-note{grid-column:1/-1;font-size:6.5pt;color:var(--muted);border-top:.2mm dashed var(--line);padding-top:2mm}
}
</style>`;
  const PDF = { id: "Download PDF", en: "Download PDF", ru: "Скачать PDF" };
  const PHOTOS = { id: "Foto", en: "Photo", ru: "Фото" };
  const PT = {
    id: { tag: "Agen properti independen · Bali · sejak 2009", contact: "Info & survei lokasi", online: "Lihat listing online", name: "Bagoes",
      note: "Harga, ketersediaan, dan spesifikasi dapat berubah sewaktu-waktu. Mohon konfirmasi ke Bali Are Property sebelum mengambil keputusan. Dicetak dari baliareproperty.com." },
    en: { tag: "Independent property agency · Bali · since 2009", contact: "Info & site visit", online: "View this listing online", name: "Bagoes",
      note: "Prices, availability and specifications may change without notice. Please confirm with Bali Are Property before making a decision. Printed from baliareproperty.com." },
    ru: { tag: "Независимое агентство недвижимости · Бали · с 2009 г.", contact: "Информация и просмотр", online: "Объявление онлайн", name: "Багус",
      note: "Цены, наличие и характеристики могут измениться без предупреждения. Пожалуйста, уточняйте в Bali Are Property перед принятием решения. Напечатано с baliareproperty.com." } };
  const pdfIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 21h14"/></svg>';
  // Foto listing: img/listing/<slug>/ (maks. 10 file jpg/jpeg/png/webp, urut angka nama file 1,2,…,10 — dinaikkan dari 3 pada 9 Des 2026)
  // Foto bertanda air (img/wm/) dibuat dari foto asli (img/listing/); semua halaman memakai versi bertanda air.
  console.log("foto diberi watermark:", await require("./watermark.js")({ browser, ROOT }));
  const photosOf = (slug) => {
    const dir = path.join(ROOT, "img/listing", slug);
    if (!fs.existsSync(dir)) return [];
    return fs.readdirSync(dir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort((a, b) => (parseInt(a) || 999) - (parseInt(b) || 999) || a.localeCompare(b)).slice(0, 10).map((f) => {
      const wm = "img/wm/" + slug + "/" + f.replace(/\.(png|webp|jpeg)$/i, ".jpg");
      const rp = fs.existsSync(path.join(ROOT, wm)) ? wm : "img/listing/" + slug + "/" + f;
      // ?v=<hash isi file>: foto yang diganti langsung tampil baru (tidak tertahan cache browser/aplikasi) — 24 Nov 2026
      return rp + "?v=" + require("crypto").createHash("md5").update(fs.readFileSync(path.join(ROOT, rp))).digest("hex").slice(0, 8);
    });
  };
  writeFeed();
  // Foto sampul + jumlah foto untuk kartu katalog bergaya ringkas (cards.js)
  {
    const covers = {};
    for (const c of out.id.cards) { const p = photosOf(c.slug); if (p.length) covers[c.slug] = { n: p.length, src: "/" + p[0] }; }
    // Tanggal tayang & riwayat harga (label "Baru" ≤14 hari, "Harga turun" ≤30 hari; dihitung di browser oleh cards.js)
    const mf = path.join(ROOT, "tools/listing-meta.json"), meta = fs.existsSync(mf) ? JSON.parse(fs.readFileSync(mf, "utf8")) : {};
    const today = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
    for (const c of out.id.cards) {
      const m = meta[c.slug] || (meta[c.slug] = { added: today }), pr = prices[c.slug], txt = (c.priceText || "").trim();
      if (pr && m.price && !c.sold) {
        if (pr < m.price) m.drop = { from: m.text || "", to: txt, at: today, ts: new Date().toISOString() };
        else if (pr > m.price) delete m.drop;
      }
      if (pr) { m.price = pr; m.text = txt; }
      // Tanggal terjual (laporan mingguan health.js): hanya dicatat saat status berubah tersedia → terjual
      const st = c.sold ? "sold" : "live";
      if (st === "sold" && m.st === "live") m.sold = today;
      if (st === "live") delete m.sold;
      m.st = st;
      const e = covers[c.slug] || (covers[c.slug] = {});
      e.a = m.added; if (m.drop && !c.sold) e.d = m.drop.at;
    }
    const ms = JSON.stringify(meta, null, 1) + "\n";
    if (!fs.existsSync(mf) || fs.readFileSync(mf, "utf8") !== ms) fs.writeFileSync(mf, ms);
    const f = path.join(ROOT, "img/covers.json"), s = JSON.stringify(covers) + "\n";
    if (!fs.existsSync(f) || fs.readFileSync(f, "utf8") !== s) fs.writeFileSync(f, s);
  }
  // Nama area (chip filter katalog, per bahasa) untuk kotak "Kabari saya" di halaman detail
  const chipAreas = (L) => [...out[L].html.matchAll(/data-f="(?!all")[^"]*"[^>]*>([^<]+)<small>/g)].map((m) => m[1].trim());
  for (const L of LANGS) {
    for (const c of out[L].cards) {
      const file = langDir(L) + "listing/" + c.slug + ".html";
      const alts = Object.fromEntries(LANGS.map((k) => [k, url(k, "listing/" + c.slug + ".html")]));
      const home = rel(file, langDir(L));
      const list = rel(file, langDir(L) + "listings.html");
      const SEOL = (SEOT[c.slug] || {})[L];
      if (!SEOL) console.warn("SEO judul belum ada di tools/seo-titles.js:", c.slug, L);
      const desc = SEOL ? SEOL.d : (c.desc.trim() || c.title).replace(/\s+/g, " ");
      const pageTitle = SEOL ? SEOL.t : c.title + " – Bali Are Property";
      const loc = c.eyebrow.split("·").map((x) => x.trim()).filter(Boolean);
      const offer = { "@type": "Offer", priceCurrency: "IDR", availability: c.sold ? "https://schema.org/SoldOut" : "https://schema.org/InStock", seller: { "@id": BASE + "#agent" } };
      if (prices[c.slug]) offer.price = prices[c.slug];
      const jsonld = { "@context": "https://schema.org", "@graph": [AGENT,
        { "@type": "RealEstateListing", name: c.title, description: desc, url: alts[L], inLanguage: L, image: photosOf(c.slug).length ? photosOf(c.slug).map((p) => BASE + p) : BASE + ogFile(L),
          contentLocation: { "@type": "Place", name: loc.join(", ") + ", Bali, Indonesia",
            address: { "@type": "PostalAddress", streetAddress: loc.length > 1 ? loc[0] : undefined, addressLocality: loc[loc.length - 1], addressRegion: "Bali", addressCountry: "ID" } },
          additionalProperty: c.specs.map(([n, v]) => ({ "@type": "PropertyValue", name: n, value: v })), offers: offer },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Bali Are Property", item: url(L, "") },
          { "@type": "ListItem", position: 2, name: out[L].title, item: url(L, "listings.html") },
          { "@type": "ListItem", position: 3, name: c.title, item: alts[L] }] }] };
      const flags = (out[L].html.match(/<div class="langs"[\s\S]*?<\/div>/) || [""])[0];
      const fix = (s) => s.replace(/href="inquiry\.html/g, 'href="' + rel(file, langDir(L) + "inquiry.html"));
      const photos = photosOf(c.slug);
      // Galeri: 3 foto pertama (foto utama + 2) seperti dulu; foto ke-4 s.d. 10 di deretan geser di bawahnya (lightbox gallery.js). PDF hanya 3 foto pertama.
      const ph = (p, i) => `<a href="${rel(file, p)}" target="_blank" rel="noopener"${i === 2 && photos.length > 3 ? ` data-more="+${photos.length - 3}"` : ""}><img src="${rel(file, p)}" alt="${esc(PHOTOS[L] + " " + (i + 1) + " – " + c.title)}" loading="${i ? "lazy" : "eager"}" decoding="async"></a>`;
      const gallery = photos.length ? `<div class="gallery n${Math.min(photos.length, 3)}">` + photos.slice(0, 3).map(ph).join("") + `</div>\n        ` +
        (photos.length > 3 ? `<div class="gstrip">` + photos.slice(3).map((p, i) => ph(p, i + 3)).join("") + `</div>\n        ` : "") : "";
      const cardHtml = c.html
        .replace('<div class="price"', gallery + '<div class="price"')
        .replace(/(<div class="actions">[\s\S]*?)(<\/div>\s*<\/article>\s*)$/, `$1  <button class="btn ghost pdf" type="button" onclick="window.print()">${pdfIcon}${esc(PDF[L])}</button>\n        ${!c.sold && prices[c.slug] ? `<a class="btn ghost calc" href="${rel(file, langDir(L) + "kalkulator.html")}?harga=${prices[c.slug]}">${calcIcon}${esc(CALC_BTN[L])}</a>\n        ` : ""}$2`);
      const ar = areaOf(c.slug);
      let html = `<!doctype html>
<html lang="${L}" data-static-lang="${L}">
<head>${head}<title>${esc(pageTitle)}</title>
${seo({ L, pageUrl: alts[L], alts, desc, ogTitle: pageTitle, jsonld, image: photos[0] ? BASE + photos[0] : "" })}
${pageCss}
</head>
<body data-listing="${c.slug}">
<div class="wrap">
  <header class="lp-head">
    <div class="top-row">
      <a class="eyebrow" href="${home}"><svg class="bap-mark" viewBox="0 0 120 120" aria-hidden="true" style="width:32px;height:32px;vertical-align:-10px;margin-right:10px"><path d="M12 100V86h6V72h6V58h6V44h6V30h6V18h12v82zM108 100V86h-6V72h-6V58h-6V44h-6V30h-6V18H66v82z" fill="currentColor"/><circle cx="60" cy="44" r="7" fill="#D9A441"/><path d="M8 110q13-7 26 0t26 0 26 0 26 0" fill="none" stroke="#D9A441" stroke-width="6" stroke-linecap="round"/></svg>Bali Are Property</a>
      ${flags}
    </div>
    <a class="back" href="${list}">${esc(out[L].back)}</a>
    <p class="crumb">${esc(c.type)} · ${ar ? `<a href="${rel(file, langDir(L) + "area/" + ar.slug + ".html")}">${esc(ar.name[L])}</a>` : esc(c.areaTitle)} · ${esc(c.areaSub)}</p>
  </header>
  <main>
    <div class="print-only print-head"><div class="ph-brand"><svg viewBox="0 0 120 120" width="40" height="40" aria-hidden="true" class="ph-mark"><path d="M12 100V86h6V72h6V58h6V44h6V30h6V18h12v82zM108 100V86h-6V72h-6V58h-6V44h-6V30h-6V18H66v82z" fill="#fff"/><circle cx="60" cy="44" r="7" fill="#D9A441"/><path d="M8 110q13-7 26 0t26 0 26 0 26 0" fill="none" stroke="#D9A441" stroke-width="6" stroke-linecap="round"/></svg><div><b>Bali Are Property</b><span>${esc(PT[L].tag)}</span></div></div><div class="ph-contact"><b>WhatsApp +62 812 868 080</b><br>baliareproperty.com</div></div>
    <div class="print-only print-band"></div>
    ${cardHtml}
    <div class="print-only print-foot"><div><span class="pf-label">${esc(PT[L].contact)}</span><span class="pf-name">${esc(PT[L].name)}</span> · WhatsApp <b>+62 812 868 080</b><br>wa.me/62812868080</div><div><span class="pf-label">${esc(PT[L].online)}</span><a class="pf-link" href="${alts[L]}">${esc(alts[L].replace(/^https:\/\//, ""))}</a></div><p class="pf-note">${esc(PT[L].note)}</p></div>
    ${c.sold ? fix(out[L].cta) : `<section class="cfn" id="cf-notify" data-t="${c.typeKey}" data-a="${esc((ar ? ar.name[L] : c.areaTitle).replace(/^(Area|Район)\s+/i, "").replace(/\s+area$/i, ""))}" data-areas="${esc(JSON.stringify(chipAreas(L)))}"></section>
    ${fix(out[L].cta).replace('class="cta-duo"', 'class="cta-duo solo"').replace(/<a class="cta" href="[^"]*#buyer"[\s\S]*?<\/a>\s*/, "")}`}
  </main>
  ${out[L].contact}
  <footer><span>${esc(out[L].footer)}</span></footer>
</div>
<script>
(function(){
${copyScript}
})();
</script>
<script src="/views.js" defer></script>
<script src="/wa-cta.js?v=1" defer></script>
<script src="/gallery.js?v=1" defer></script>
<script src="/simpan.js" defer></script>
<script src="/kabari.js" defer></script>
<script src="${rel(file, "i18n.js")}"></script>
</body>
</html>
`;
      html = setFlags(html, Object.fromEntries(LANGS.map((k) => [k, rel(file, langDir(k) + "listing/" + c.slug + ".html")])), L);
      write(file, html);
    }
  }

  // ---------- Halaman per area + daftar area (3 bahasa) ----------
  const AREA_PRICE = {}, AREA_LIST = {};
  for (const L of LANGS) {
    const flags = (out[L].html.match(/<div class="langs"[\s\S]*?<\/div>/) || [""])[0];
    const list = areasFor(L);
    AREA_LIST[L] = list;
    const common = { L, head, esc, flags, contact: out[L].contact, footer: out[L].footer, copyScript, kurs: KURS };
    {
      const file = langDir(L) + "area/index.html";
      const alts = Object.fromEntries(LANGS.map((k) => [k, url(k, "area/")]));
      const t = AR.L10N[L];
      const jsonld = { "@context": "https://schema.org", "@graph": [AGENT, { "@type": "CollectionPage", name: t.hubTitle, url: alts[L], inLanguage: L,
        hasPart: list.map((a) => ({ "@type": "CollectionPage", name: a.title[L], url: url(L, "area/" + a.slug + ".html") })) }] };
      let html = AR.renderAreaHub({ ...common, list, root: rel(file, langDir(L)), i18nSrc: rel(file, "i18n.js"),
        seoBlock: seo({ L, pageUrl: alts[L], alts, desc: t.hubDesc, ogTitle: t.hubTitle, jsonld }) });
      html = setFlags(html, Object.fromEntries(LANGS.map((k) => [k, rel(file, langDir(k) + "area/")])), L);
      write(file, html);
    }
    // Halaman "Sudah terjual"
    {
      // Rekam jejak "terjual lewat Bali Are Property": kartu terjual oleh agen lain (data-sold-by="other") tidak ditampilkan
      const sold = out[L].cards.filter((c) => c.sold && !/data-sold-by="other"/.test(c.cardHtml.slice(0, 200)));
      const file = langDir(L) + "terjual.html";
      const alts = Object.fromEntries(LANGS.map((k) => [k, url(k, "terjual.html")]));
      const t = AR.SOLD[L];
      const jsonld = { "@context": "https://schema.org", "@graph": [AGENT, { "@type": "CollectionPage", name: t.h1, description: t.desc, url: alts[L], inLanguage: L,
        mainEntity: { "@type": "ItemList", numberOfItems: sold.length, itemListElement: sold.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: url(L, "listing/" + c.slug + ".html"), name: c.title })) } }] };
      let html = AR.renderSold({ ...common, cards: sold, root: rel(file, langDir(L)), i18nSrc: rel(file, "i18n.js"),
        seoBlock: seo({ L, pageUrl: alts[L], alts, desc: t.desc, ogTitle: t.h1, jsonld }) });
      html = setFlags(html, Object.fromEntries(LANGS.map((k) => [k, rel(file, langDir(k) + "terjual.html")])), L);
      write(file, html);
    }
    // Halaman "Harga tanah per m² per area" (dari harga penawaran listing tanah tersedia)
    {
      const perM2 = (c) => {
        const rows = [...c.cardHtml.matchAll(/<small>([\s\S]*?)<\/small><b>([\s\S]*?)<\/b>/g)].map((m) => [m[1].replace(/<[^>]+>/g, ""), m[2].replace(/<[^>]+>/g, "")]);
        const m2 = rows.find((r) => /per m²|setara per m²/i.test(r[0]) && !/^total/i.test(r[0]));
        if (m2) return parseRp(m2[1]);
        const are = rows.find((r) => /per are/i.test(r[0]) && !/sewa/i.test(r[0]));
        return are && parseRp(are[1]) ? parseRp(are[1]) / 100 : null;
      };
      const land = idCards.filter((c) => c.typeKey === "tanah" && !c.sold && !/data-status="hidden"/.test(c.cardHtml.slice(0, 200)))
        .map((c) => ({ c, v: perM2(c) })).filter((x) => x.v && x.v > 1e5 && x.v < 2e8);
      const groups = [], used = new Set();
      for (const a of AR.AREAS.filter((a) => a.slug !== "kuta-selatan")) {
        const g = land.filter((x) => !used.has(x.c.slug) && AR.matches(a, x.c));
        if (!g.length) continue; g.forEach((x) => used.add(x.c.slug));
        groups.push({ slug: a.slug, name: a.name[L], href: idAreas.some((z) => z.slug === a.slug) ? "area/" + a.slug + ".html" : "", g });
      }
      const rest = {};
      land.filter((x) => !used.has(x.c.slug)).forEach((x) => { (rest[x.c.areaKey] = rest[x.c.areaKey] || []).push(x); });
      for (const k of Object.keys(rest)) {
        const lc = out[L].cards.find((c) => c.slug === rest[k][0].c.slug);
        groups.push({ name: (lc ? lc.areaTitle : rest[k][0].c.areaTitle).replace(/^(Area|Район)\s+/i, ""), href: "", g: rest[k] });
      }
      const rows = groups.map((gr) => {
        const v = gr.g.map((x) => x.v).sort((a, b) => a - b), mid = v.length >> 1;
        return { slug: gr.slug, name: gr.name, href: gr.href, n: v.length, min: v[0], max: v[v.length - 1], med: v.length % 2 ? v[mid] : (v[mid - 1] + v[mid]) / 2,
          items: gr.g.sort((a, b) => a.v - b.v).map((x) => ({ title: (out[L].cards.find((c) => c.slug === x.c.slug) || x.c).title, href: "listing/" + x.c.slug + ".html", v: x.v })) };
      }).sort((a, b) => b.n - a.n || b.med - a.med);
      const file = langDir(L) + "harga-tanah.html";
      const alts = Object.fromEntries(LANGS.map((k) => [k, url(k, "harga-tanah.html")]));
      const t = AR.PRICES[L];
      const d = new Date(Date.now() + 8 * 3600e3), date = d.toLocaleDateString({ id: "id-ID", en: "en-GB", ru: "ru-RU" }[L], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
      AREA_PRICE[L] = { date, rows };
      const pfaq = AR.priceFaq(rows, L, date);
      const jsonld = { "@context": "https://schema.org", "@graph": [AGENT, { "@type": "WebPage", name: t.h1, description: t.desc, url: alts[L], inLanguage: L, dateModified: d.toISOString().slice(0, 10) },
        ...(pfaq.length ? [{ "@type": "FAQPage", mainEntity: pfaq.map((q) => ({ "@type": "Question", name: q[0], acceptedAnswer: { "@type": "Answer", text: q[1] } })) }] : [])] };
      let html = AR.renderPrices({ ...common, rows, date, root: rel(file, langDir(L)), i18nSrc: rel(file, "i18n.js"),
        seoBlock: seo({ L, pageUrl: alts[L], alts, desc: t.desc, ogTitle: t.h1, jsonld }) });
      html = setFlags(html, Object.fromEntries(LANGS.map((k) => [k, rel(file, langDir(k) + "harga-tanah.html")])), L);
      write(file, html);
      // Estimasi harga tanah untuk pemilik (data sama dengan harga-tanah.html)
      {
        const efile = langDir(L) + "estimasi-harga-tanah.html";
        const ealts = Object.fromEntries(LANGS.map((k) => [k, url(k, "estimasi-harga-tanah.html")]));
        const et = AR.EST[L];
        const ejsonld = { "@context": "https://schema.org", "@graph": [AGENT, { "@type": "WebApplication", name: et.h1, description: et.desc, url: ealts[L], inLanguage: L, applicationCategory: "FinanceApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "IDR" } }] };
        let ehtml = AR.renderEstimate({ ...common, rows, date, root: rel(efile, langDir(L)), i18nSrc: rel(efile, "i18n.js"),
          seoBlock: seo({ L, pageUrl: ealts[L], alts: ealts, desc: et.desc, ogTitle: et.h1, jsonld: ejsonld }) });
        ehtml = setFlags(ehtml, Object.fromEntries(LANGS.map((k) => [k, rel(efile, langDir(k) + "estimasi-harga-tanah.html")])), L);
        write(efile, ehtml);
      }
    }
    for (const a of list) {
      const file = langDir(L) + "area/" + a.slug + ".html";
      const alts = Object.fromEntries(LANGS.map((k) => [k, url(k, "area/" + a.slug + ".html")]));
      const avail = a.cards.filter((c) => !c.sold);
      const desc = (a.intro[L].split(/(?<=\.)\s/)[0] + " " + { id: avail.length + " listing tersedia, tanya via WhatsApp.", en: avail.length + " listings available, ask on WhatsApp.", ru: avail.length + " объектов в продаже, пишите в WhatsApp." }[L]).slice(0, 300);
      const jsonld = { "@context": "https://schema.org", "@graph": [AGENT,
        { "@type": "CollectionPage", name: a.title[L], description: desc, url: alts[L], inLanguage: L,
          about: { "@type": "Place", name: a.name.en + ", Bali, Indonesia" },
          mainEntity: { "@type": "ItemList", numberOfItems: avail.length, itemListElement: avail.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: url(L, "listing/" + c.slug + ".html"), name: c.title })) } },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Bali Are Property", item: url(L, "") },
          { "@type": "ListItem", position: 2, name: AR.L10N[L].eyebrow, item: url(L, "area/") },
          { "@type": "ListItem", position: 3, name: a.name[L], item: alts[L] }] }] };
      const ap = AREA_PRICE[L] || { rows: [] }, faq = AR.areaFaq(a, L, ap.rows.find((r) => r.slug === a.slug), ap.date);
      if (faq.length) jsonld["@graph"].push({ "@type": "FAQPage", mainEntity: faq.map((q) => ({ "@type": "Question", name: q[0], acceptedAnswer: { "@type": "Answer", text: q[1] } })) });
      const ogImg = avail.map((c) => photosOf(c.slug)[0]).find(Boolean);
      let html = AR.renderArea({ ...common, area: a, list, faq, root: rel(file, langDir(L)), i18nSrc: rel(file, "i18n.js"),
        seoBlock: seo({ L, pageUrl: alts[L], alts, desc, ogTitle: a.title[L], jsonld, image: ogImg ? BASE + ogImg : "" }) });
      html = setFlags(html, Object.fromEntries(LANGS.map((k) => [k, rel(file, langDir(k) + "area/" + a.slug + ".html")])), L);
      write(file, html);
    }
  }

  // ---------- Kalkulator biaya beli (3 bahasa) ----------
  const KC = require("./calc.js");
  for (const L of LANGS) {
    const file = langDir(L) + "kalkulator.html";
    const alts = Object.fromEntries(LANGS.map((k) => [k, url(k, "kalkulator.html")]));
    const c = KC.C[L];
    const jsonld = { "@context": "https://schema.org", "@graph": [AGENT,
      { "@type": "WebApplication", name: c.h1, description: c.desc, url: alts[L], inLanguage: L, applicationCategory: "FinanceApplication", operatingSystem: "Any",
        offers: { "@type": "Offer", price: 0, priceCurrency: "IDR" }, publisher: { "@id": BASE + "#agent" } }] };
    const flags = (out[L].html.match(/<div class="langs"[\s\S]*?<\/div>/) || [""])[0];
    let html = KC.renderCalc({ L, head, esc, flags, contact: out[L].contact, footer: out[L].footer, copyScript, kurs: KURS, i18nSrc: rel(file, "i18n.js"),
      seoBlock: seo({ L, pageUrl: alts[L], alts, desc: c.desc, ogTitle: c.title, jsonld }) });
    html = setFlags(html, Object.fromEntries(LANGS.map((k) => [k, rel(file, langDir(k) + "kalkulator.html")])), L);
    write(file, html);
  }

  // ---------- Iklan diturunkan (data-status="hidden" di listings.html, diatur dari admin.html) ----------
  // Halaman detailnya diganti pemberitahuan "tidak tersedia" (noindex), tidak masuk katalog, sitemap, llms.txt.
  {
    const UN = {
      id: { h: "Iklan ini sedang tidak ditampilkan", p: "Properti ini sementara tidak dipasarkan atau sedang diperbarui. Lihat listing lain yang tersedia, atau tanyakan langsung ke kami.", b: "Lihat semua listing", w: "Tanya via WhatsApp" },
      en: { h: "This listing is currently unavailable", p: "This property is temporarily off the market or being updated. Browse our other listings, or ask us directly.", b: "See all listings", w: "Ask on WhatsApp" },
      ru: { h: "Это объявление сейчас недоступно", p: "Объект временно снят с продажи или обновляется. Посмотрите другие объекты или напишите нам.", b: "Все объекты", w: "Написать в WhatsApp" } };
    const hiddenRe = /<article\b[^>]*data-status="hidden"[^>]*>([\s\S]*?)<\/article>/g;
    let m, nHidden = 0;
    while ((m = hiddenRe.exec(srcIndex))) {
      const slugM = m[1].match(/href="listing\/([^"]+)\.html"/);
      if (!slugM) continue;
      nHidden++;
      const slug = slugM[1];
      const h4 = (m[1].match(/<h4>([\s\S]*?)<\/h4>/) || ["", slug])[1].replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
      for (const L of LANGS) {
        const file = langDir(L) + "listing/" + slug + ".html";
        const T = UN[L], name = ((SEOT[slug] || {})[L] || {}).t || h4;
        const wa = "https://wa.me/62812868080?text=" + encodeURIComponent(L === "id" ? `Halo Pak Bagoes, saya tertarik dengan listing "${h4}". Apakah masih tersedia?` : `Hello Pak Bagoes, I'm interested in the listing "${name}". Is it still available?`);
        write(file, `<!doctype html>
<html lang="${L}">
<head>${head}<title>${esc(T.h)} – Bali Are Property</title>
<meta name="robots" content="noindex">
<link rel="icon" href="${BASE}favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="#123F36">
<script src="/app.js" defer></script>
<style>.un{max-width:560px;margin:12vh auto;padding:0 4px;text-align:center}.un h1{font-family:var(--display);font-size:clamp(24px,5vw,32px);margin:14px 0 8px}.un p{color:var(--muted)}.un .eyebrow{display:block}.un .row{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:22px}</style>
</head>
<body>
<div class="wrap"><main class="un">
  <a class="eyebrow" href="${rel(file, langDir(L))}">Bali Are Property</a>
  <h1>${esc(T.h)}</h1>
  <p>${esc(T.p)}</p>
  <div class="row"><a class="btn primary" href="${rel(file, langDir(L) + "listings.html")}">${esc(T.b)}</a><a class="btn wa" href="${esc(wa)}" target="_blank" rel="noopener">${esc(T.w)}</a></div>
</main></div>
</body>
</html>
`);
      }
    }
    if (nHidden) console.log("iklan diturunkan:", nHidden);
  }

  // ---------- PDF listing: pastikan muat 1 halaman A4 ----------
  // Ukur tinggi lembar cetak tiap halaman listing; bila lebih dari A4, perkecil (zoom) seluruh lembar.
  {
    const pp = await browser.newPage({ viewport: { width: 680, height: 926 } });
    await pp.route(/^https?:/, netRoute);
    await pp.emulateMedia({ media: "print" });
    const A4 = 926; // ±245 mm: aman untuk A4 & Letter dengan margin bawaan browser (lebar ±180 mm)
    for (const L of LANGS) {
      for (const c of out[L].cards) {
        const file = langDir(L) + "listing/" + c.slug + ".html";
        let html = read(file).replace(/\n<style id="fit">[\s\S]*?<\/style>/, "");
        write(file, html);
        await pp.goto("file://" + path.join(ROOT, file));
        await pp.evaluate(() => document.fonts.ready.then(() => 0)).catch(() => {});
        const h = await pp.evaluate(() => {
          const m = document.querySelector("main"), f = m.querySelector(".print-foot");
          f.style.marginTop = "0"; const r = m.scrollHeight; f.style.marginTop = ""; return r;
        });
        if (h > A4) {
          const z = Math.floor((A4 / h) * 0.98 * 1000) / 1000;
          html = html.replace("</head>", `<style id="fit">@media print{main{zoom:${z};margin:0 auto}}</style>\n</head>`);
          write(file, html);
        }
      }
    }
    await pp.close();
  }

  // ---------- Gambar carousel Instagram (hanya di GitHub Actions / IG_IMAGES=1, butuh font asli) ----------
  if (process.env.GITHUB_ACTIONS || process.env.IG_IMAGES) {
    const n = await require("./ig-images.js")({ browser, ROOT, cards: out.id.cards, photosOf, netRoute });
    console.log("gambar Instagram dibuat ulang:", n);
  }

  // ---------- Bali Property Guide (3 bahasa) ----------
  const GD = require("./guide.js");
  for (const L of LANGS) {
    const flags = (out[L].html.match(/<div class="langs"[\s\S]*?<\/div>/) || [""])[0];
    const common = { L, head, esc, flags, cta: out[L].cta, contact: out[L].contact, footer: out[L].footer, copyScript };
    { // halaman daftar artikel
      const file = langDir(L) + "guide.html";
      const alts = Object.fromEntries(LANGS.map((k) => [k, url(k, "guide.html")]));
      const jsonld = { "@context": "https://schema.org", "@graph": [AGENT, { "@type": "CollectionPage", name: GD.G[L].hubTitle, url: alts[L], inLanguage: L,
        hasPart: GD.ARTICLES.map((a) => ({ "@type": "Article", headline: a[L].title, url: url(L, "guide/" + a.slug + ".html") })) }] };
      let html = GD.renderHub({ ...common, i18nSrc: rel(file, "i18n.js"),
        seoBlock: seo({ L, pageUrl: alts[L], alts, desc: GD.G[L].hubDesc, ogTitle: GD.G[L].hubTitle, jsonld }) });
      html = setFlags(html, Object.fromEntries(LANGS.map((k) => [k, rel(file, langDir(k) + "guide.html")])), L);
      write(file, html);
    }
    for (const a of GD.ARTICLES) {
      const file = langDir(L) + "guide/" + a.slug + ".html";
      const alts = Object.fromEntries(LANGS.map((k) => [k, url(k, "guide/" + a.slug + ".html")]));
      const jsonld = { "@context": "https://schema.org", "@graph": [AGENT,
        { "@type": "Article", headline: a[L].title, description: a[L].summary, inLanguage: L, url: alts[L], mainEntityOfPage: alts[L],
          datePublished: a.date, dateModified: a.date, image: BASE + ogFile(L),
          author: { "@id": BASE + "#agent" }, publisher: { "@id": BASE + "#agent" } },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Bali Are Property", item: url(L, "") },
          { "@type": "ListItem", position: 2, name: "Bali Property Guide", item: url(L, "guide.html") },
          { "@type": "ListItem", position: 3, name: a[L].title, item: alts[L] }] }] };
      let html = GD.renderArticle({ ...common, article: a, i18nSrc: rel(file, "i18n.js"),
        seoBlock: seo({ L, pageUrl: alts[L], alts, desc: a[L].summary, ogTitle: a[L].title, jsonld }) });
      html = setFlags(html, Object.fromEntries(LANGS.map((k) => [k, rel(file, langDir(k) + "guide/" + a.slug + ".html")])), L);
      write(file, html);
    }
  }

  // ---------- News (3 bahasa) ----------
  const NW = require("./news.js");
  for (const L of LANGS) {
    const flags = (out[L].html.match(/<div class="langs"[\s\S]*?<\/div>/) || [""])[0];
    const common = { L, head, esc, flags, cta: out[L].cta, contact: out[L].contact, footer: out[L].footer, copyScript };
    {
      const file = langDir(L) + "news.html";
      const alts = Object.fromEntries(LANGS.map((k) => [k, url(k, "news.html")]));
      const jsonld = { "@context": "https://schema.org", "@graph": [AGENT, { "@type": "CollectionPage", name: NW.N[L].hubTitle, url: alts[L], inLanguage: L,
        hasPart: NW.NEWS.map((a) => ({ "@type": "NewsArticle", headline: a[L].title, url: url(L, "news/" + a.slug + ".html"), datePublished: a.date })) }] };
      let html = NW.renderNewsHub({ ...common, i18nSrc: rel(file, "i18n.js"),
        seoBlock: seo({ L, pageUrl: alts[L], alts, desc: NW.N[L].hubDesc, ogTitle: NW.N[L].hubTitle, jsonld }) });
      html = setFlags(html, Object.fromEntries(LANGS.map((k) => [k, rel(file, langDir(k) + "news.html")])), L);
      write(file, html);
    }
    for (const a of NW.NEWS) {
      const file = langDir(L) + "news/" + a.slug + ".html";
      const alts = Object.fromEntries(LANGS.map((k) => [k, url(k, "news/" + a.slug + ".html")]));
      const jsonld = { "@context": "https://schema.org", "@graph": [AGENT,
        { "@type": "NewsArticle", headline: a[L].title, description: a[L].summary, inLanguage: L, url: alts[L], mainEntityOfPage: alts[L],
          datePublished: a.date, dateModified: a.date, image: BASE + ogFile(L),
          author: { "@id": BASE + "#agent" }, publisher: { "@id": BASE + "#agent" }, isBasedOn: a.sources.map((s) => s.u) },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Bali Are Property", item: url(L, "") },
          { "@type": "ListItem", position: 2, name: "News", item: url(L, "news.html") },
          { "@type": "ListItem", position: 3, name: a[L].title, item: alts[L] }] }] };
      let html = NW.renderNewsItem({ ...common, item: a, areas: AREA_LIST[L] || [], i18nSrc: rel(file, "i18n.js"),
        seoBlock: seo({ L, pageUrl: alts[L], alts, desc: a[L].summary, ogTitle: a[L].title, jsonld }) });
      html = setFlags(html, Object.fromEntries(LANGS.map((k) => [k, rel(file, langDir(k) + "news/" + a.slug + ".html")])), L);
      write(file, html);
    }
  }

  // ---------- Proyek developer (3 bahasa) ----------
  const PJ = require("./proyek.js");
  for (const L of LANGS) {
    const flags = (out[L].html.match(/<div class="langs"[\s\S]*?<\/div>/) || [""])[0];
    const common = { L, head, esc, flags, cta: out[L].cta, contact: out[L].contact, footer: out[L].footer, copyScript, root: ROOT };
    {
      const file = langDir(L) + "proyek.html";
      const alts = Object.fromEntries(LANGS.map((k) => [k, url(k, "proyek.html")]));
      const jsonld = { "@context": "https://schema.org", "@graph": [AGENT, { "@type": "CollectionPage", name: PJ.P[L].hubTitle, url: alts[L], inLanguage: L,
        hasPart: PJ.PROJECTS.map((p) => ({ "@type": "Residence", name: p.name, url: url(L, "proyek/" + p.slug + ".html") })) }] };
      let html = PJ.renderProyekHub({ ...common, i18nSrc: rel(file, "i18n.js"),
        seoBlock: seo({ L, pageUrl: alts[L], alts, desc: PJ.P[L].hubDesc, ogTitle: PJ.P[L].hubTitle, jsonld, image: PJ.imagesOf(ROOT, PJ.PROJECTS[0].slug)[0] ? BASE + PJ.imagesOf(ROOT, PJ.PROJECTS[0].slug)[0] : "" }) });
      html = setFlags(html, Object.fromEntries(LANGS.map((k) => [k, rel(file, langDir(k) + "proyek.html")])), L);
      write(file, html);
    }
    for (const p of PJ.PROJECTS) {
      const file = langDir(L) + "proyek/" + p.slug + ".html", c = p[L];
      const alts = Object.fromEntries(LANGS.map((k) => [k, url(k, "proyek/" + p.slug + ".html")]));
      const imgs = PJ.imagesOf(ROOT, p.slug).map((x) => BASE + x);
      const desc = `${p.name} (${p.developer}) – ${c.intro}`.slice(0, 300);
      const jsonld = { "@context": "https://schema.org", "@graph": [AGENT,
        { "@type": "Residence", name: p.name, description: c.intro, url: alts[L], image: imgs,
          address: { "@type": "PostalAddress", addressLocality: "Canggu", addressRegion: "Bali", addressCountry: "ID" },
          offers: { "@type": "AggregateOffer", priceCurrency: "IDR", lowPrice: p.priceFrom, availability: "https://schema.org/LimitedAvailability", seller: { "@id": BASE + "#agent" } } },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Bali Are Property", item: url(L, "") },
          { "@type": "ListItem", position: 2, name: PJ.P[L].crumb, item: url(L, "proyek.html") },
          { "@type": "ListItem", position: 3, name: p.name, item: alts[L] }] }] };
      let html = PJ.renderProyek({ ...common, project: p, i18nSrc: rel(file, "i18n.js"),
        seoBlock: seo({ L, pageUrl: alts[L], alts, desc, ogTitle: `${p.name} – ${c.tagline}`, jsonld, image: imgs[0] || "" }) });
      html = setFlags(html, Object.fromEntries(LANGS.map((k) => [k, rel(file, langDir(k) + "proyek/" + p.slug + ".html")])), L);
      html = html.replace("<body>", `<body data-listing="proyek-${p.slug}">`).replace("</body>", '<script src="/views.js" defer></script>\n</body>');
      write(file, html);
    }
  }

  // ---------- Homepage (3 bahasa) ----------
  const { T: HT, renderHome } = require("./home.js");
  const visitsSrc = (srcIndex.match(/<script>\n\(function\(\)\{\n  var box=document\.getElementById\('visits'\)[\s\S]*?<\/script>/) || [""])[0]
    .replace("'get'+'/baliarepro", "(live?'hit':'get')+'/baliarepro");
  for (const L of LANGS) {
    const file = langDir(L) + "index.html";
    const alts = Object.fromEntries(LANGS.map((k) => [k, url(k, "")]));
    const agent = Object.assign({}, AGENT, { description: HT[L].about[0], foundingDate: "2009",
      areaServed: ["Kuta Selatan, Badung, Bali", "Kuta Utara, Badung, Bali", "Bali, Indonesia"].map((n) => ({ "@type": "Place", name: n })),
      knowsAbout: HT.en.spec });
    const jsonld = { "@context": "https://schema.org", "@graph": [agent,
      { "@type": "WebSite", name: "Bali Are Property", url: BASE, inLanguage: ["id", "en", "ru"], publisher: { "@id": BASE + "#agent" } }] };
    const flags = (out[L].html.match(/<div class="langs"[\s\S]*?<\/div>/) || [""])[0];
    const GDh = require("./guide.js");
    const PJh = require("./proyek.js");
    const projects = PJh.PROJECTS.map((pj0) => ({ slug: pj0.slug, name: pj0.name, tagline: pj0[L].tagline, img: PJh.imagesOf(ROOT, pj0.slug)[0] ? (L === "id" ? "" : "../") + PJh.imagesOf(ROOT, pj0.slug)[0] : "",
      eyebrow: `${pj0.developer} · ${pj0[L].area} · ${PJh.P[L].limited}`, price: `${pj0[L].apt ? PJh.P[L].aptFrom : PJh.P[L].villaFrom} ${PJh.rpShort(pj0.priceFrom, L)}`,
      h: { id: "Proyek developer pilihan", en: "Featured developer projects", ru: "Проекты девелоперов" }[L], all: { id: "Semua proyek", en: "All projects", ru: "Все проекты" }[L] }));
    let html = renderHome({ projects, news: require("./news.js").NEWS.slice(0, 3).map((a) => ({ slug: a.slug, ...a[L] })),
      newsLabels: { h: { id: "Berita properti terbaru", en: "Latest property news", ru: "Свежие новости" }[L], all: { id: "Semua berita", en: "All news", ru: "Все новости" }[L] },
      guide: GDh.ARTICLES.slice(0, 3).map((a) => ({ slug: a.slug, ...a[L] })),
      guideLabels: { all: { id: "Semua artikel", en: "All articles", ru: "Все статьи" }[L] }, L, head, esc, flags, cards: out[L].cards, cta: out[L].cta, contact: out[L].contact, footer: out[L].footer,
      seoBlock: seo({ L, pageUrl: alts[L], alts, desc: HT[L].desc, ogTitle: HT[L].title, jsonld }),
      visitsScript: visitsSrc, copyScript, i18nSrc: rel(file, "i18n.js") });
    html = setFlags(html, Object.fromEntries(LANGS.map((k) => [k, rel(file, langDir(k))])), L);
    write(file, html);
  }

  // ---------- Tentang Kami (3 bahasa) ----------
  const { A: AT, renderAbout } = require("./about.js");
  for (const L of LANGS) {
    const file = langDir(L) + "about.html";
    const alts = Object.fromEntries(LANGS.map((k) => [k, url(k, "about.html")]));
    const jsonld = { "@context": "https://schema.org", "@graph": [Object.assign({}, AGENT, { foundingDate: "2009", description: AT[L].intro[0] }),
      { "@type": "AboutPage", url: alts[L], name: AT[L].title, inLanguage: L, about: { "@id": BASE + "#agent" } }] };
    const flags = (out[L].html.match(/<div class="langs"[\s\S]*?<\/div>/) || [""])[0];
    let html = renderAbout({ L, head, esc, flags, cta: out[L].cta, contact: out[L].contact, footer: out[L].footer, copyScript,
      seoBlock: seo({ L, pageUrl: alts[L], alts, desc: AT[L].desc, ogTitle: AT[L].title, jsonld }), i18nSrc: rel(file, "i18n.js") });
    html = setFlags(html, Object.fromEntries(LANGS.map((k) => [k, rel(file, langDir(k) + "about.html")])), L);
    write(file, html);
  }

  // ---------- FAQ (3 bahasa) ----------
  const { F: FT, renderFaq } = require("./faq.js");
  for (const L of LANGS) {
    const file = langDir(L) + "faq.html";
    const alts = Object.fromEntries(LANGS.map((k) => [k, url(k, "faq.html")]));
    const jsonld = { "@context": "https://schema.org", "@graph": [AGENT,
      { "@type": "FAQPage", url: alts[L], inLanguage: L,
        mainEntity: FT[L].qa.map((q) => ({ "@type": "Question", name: q[0], acceptedAnswer: { "@type": "Answer", text: q[1] } })) }] };
    const flags = (out[L].html.match(/<div class="langs"[\s\S]*?<\/div>/) || [""])[0];
    let html = renderFaq({ L, head, esc, flags, contact: out[L].contact, footer: out[L].footer, copyScript,
      seoBlock: seo({ L, pageUrl: alts[L], alts, desc: FT[L].desc, ogTitle: FT[L].title, jsonld }), i18nSrc: rel(file, "i18n.js") });
    html = setFlags(html, Object.fromEntries(LANGS.map((k) => [k, rel(file, langDir(k) + "faq.html")])), L);
    write(file, html);
  }

  // ---------- Sitemap & robots ----------
  const today = new Date().toISOString().slice(0, 10);
  const pages = ["", "about.html", "faq.html", "proyek.html", ...require("./proyek.js").PROJECTS.map((p) => "proyek/" + p.slug + ".html"), "news.html", ...require("./news.js").NEWS.map((a) => "news/" + a.slug + ".html"), "guide.html", ...require("./guide.js").ARTICLES.map((a) => "guide/" + a.slug + ".html"), "listings.html", "inquiry.html", "kalkulator.html", "terjual.html", "harga-tanah.html", "estimasi-harga-tanah.html", "area/", ...idAreas.map((a) => "area/" + a.slug + ".html"), ...idCards.map((c) => "listing/" + c.slug + ".html")];
  const urls = pages.flatMap((p) => LANGS.map((L) => `  <url>
    <loc>${url(L, p)}</loc>
    <lastmod>${today}</lastmod>
${LANGS.map((k) => `    <xhtml:link rel="alternate" hreflang="${k}" href="${url(k, p)}"/>`).join("\n")}
    <xhtml:link rel="alternate" hreflang="x-default" href="${url("id", p)}"/>
  </url>`));
  write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`);
  write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${BASE}sitemap.xml\n`);

  // ---------- llms.txt (GEO: ringkasan situs untuk mesin AI) ----------
  {
    const line = (c, L) => {
      const t = ((SEOT[c.slug] || {})[L] || {}).t || c.title, d = ((SEOT[c.slug] || {})[L] || {}).d || c.desc.trim();
      return `- [${t}](${url(L, "listing/" + c.slug + ".html")}): ${d.replace(/\s+/g, " ")}`;
    };
    const byType = (L) => {
      const groups = {};
      for (const c of out[L].cards) (groups[c.type] = groups[c.type] || []).push(c);
      return Object.entries(groups).map(([k, cs]) => `### ${k}\n\n` + cs.map((c) => line(c, L)).join("\n")).join("\n\n");
    };
    write("llms.txt", `# Bali Are Property

> Independent property agency in Bali, Indonesia, founded in 2009 by Bagoes. Sells land, villas, houses and commercial property, mainly in South Kuta (Ungasan, Jimbaran, Pecatu/Uluwatu, Kutuh/Pandawa, Balangan) and North Kuta (Canggu, Berawa, Pererenan, Tibubeneng, Kerobokan), plus Kuta, Ubud, Gianyar and Tabanan. Prices in Indonesian rupiah (IDR); titles are mostly SHM (freehold certificate). Contact: WhatsApp +62 812 868 080, ${BASE}. Site languages: Indonesian (default), English (/en/), Russian (/ru/).

## Key pages

- [Property listings (EN)](${url("en", "listings.html")}): all current listings grouped by property type and area
- [Daftar listing (ID)](${url("id", "listings.html")})
- [About](${url("en", "about.html")}) · [FAQ](${url("en", "faq.html")}) · [Bali Property Guide](${url("en", "guide.html")}) · [Bali property news](${url("en", "news.html")})
- [Inquiry form](${url("en", "inquiry.html")}): find a property or list yours for sale
- [Developer projects](${url("en", "proyek.html")}): ${require("./proyek.js").PROJECTS.map((p) => `[${p.name}](${url("en", "proyek/" + p.slug + ".html")}) (${p.developer}, ${p.en.area}; ${p.en.card} ${p.en.apt ? "Apartments" : "Villas"} from IDR ${(p.priceFrom / 1e9).toFixed(2)}B${p.completion ? ", target completion " + p.completion : ""})`).join(" · ")}
- [Property by area](${url("en", "area/")}): ${idAreas.map((a) => `[${a.name.en}](${url("en", "area/" + a.slug + ".html")})`).join(" · ")}
- [Buying cost calculator](${url("en", "kalkulator.html")}): estimate BPHTB transfer tax, notary/PPAT fee, VAT and leasehold costs in Bali
- [Land price estimate for owners](${url("en", "estimasi-harga-tanah.html")}): choose an area and land size to see an estimated asking price range from current Bali land listings

## Listings (English)

${byType("en")}

## Listing (Bahasa Indonesia)

${byType("id")}
`);
  }

  // ---------- Gambar pratinjau per bahasa (og.png, og-en.png, og-ru.png) ----------
  const OG = {
    id: { a: "Tanah · Villa · Rumah", b: "di Bali", c: "Jimbaran · Uluwatu · Ungasan · Pandawa · Canggu · Ubud", wa: "WhatsApp 0812 868 080", since: "Agen properti sejak 2009" },
    en: { a: "Land · Villas · Houses", b: "in Bali", c: "Jimbaran · Uluwatu · Ungasan · Pandawa · Canggu · Ubud", wa: "WhatsApp +62 812 868 080", since: "Property agent since 2009" },
    ru: { a: "Земля · Виллы · Дома", b: "на Бали", c: "Джимбаран · Улувату · Унгасан · Пандава · Чангу · Убуд", wa: "WhatsApp +62 812 868 080", since: "Агентство с 2009 года" }
  };
  const og = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const L of LANGS) {
    const o = OG[L];
    await og.setContent(`<html><body style="margin:0">
<div style="width:1200px;height:630px;box-sizing:border-box;padding:72px 80px;background:#123F36;color:#F6F2EA;font-family:'Inter Display','Inter',sans-serif;display:flex;flex-direction:column;justify-content:space-between">
  <div style="display:flex;justify-content:space-between;align-items:baseline"><span style="display:flex;align-items:center;gap:16px;font:600 22px 'DejaVu Sans Mono',monospace;letter-spacing:.18em;color:#F6F2EA"><svg viewBox="0 0 120 120" width="56" height="56" aria-hidden="true"><path d="M12 100V86h6V72h6V58h6V44h6V30h6V18h12v82zM108 100V86h-6V72h-6V58h-6V44h-6V30h-6V18H66v82z" fill="#F6F2EA"/><circle cx="60" cy="44" r="7" fill="#D9A441"/><path d="M8 110q13-7 26 0t26 0 26 0 26 0" fill="none" stroke="#D9A441" stroke-width="6" stroke-linecap="round"/></svg>BALI ARE PROPERTY</span><span style="font-size:22px;color:#B9C8C6">${o.since}</span></div>
  <div>
    <div style="font-weight:800;font-size:${L === "ru" ? 84 : 92}px;line-height:1;letter-spacing:-.02em">${o.a}</div>
    <div style="font-weight:800;font-size:92px;line-height:1.05;letter-spacing:-.02em;color:#D9A441">${o.b}</div>
    <div style="margin-top:26px;font-size:30px;color:#B9C8C6">${o.c}</div>
  </div>
  <div style="display:flex;justify-content:space-between;align-items:center;font-size:26px">
    <span style="background:#1A8D4A;color:#fff;padding:14px 26px;border-radius:999px;font-weight:600">${o.wa}</span>
    <span style="color:#B9C8C6">baliareproperty.com</span>
  </div>
</div></body></html>`);
    await og.screenshot({ path: path.join(ROOT, ogFile(L)) });
  }
  const FAVICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="26" fill="#123F36"/><g transform="translate(14 10) scale(.77)"><path d="M12 100V86h6V72h6V58h6V44h6V30h6V18h12v82zM108 100V86h-6V72h-6V58h-6V44h-6V30h-6V18H66v82z" fill="#F6F2EA"/><circle cx="60" cy="44" r="7" fill="#D9A441"/><path d="M8 110q13-7 26 0t26 0 26 0 26 0" fill="none" stroke="#D9A441" stroke-width="7" stroke-linecap="round"/></g></svg>`;
  write("favicon.svg", FAVICON + "\n");
  // logo.png 512 px (untuk schema "logo" / Google)
  const lg = await browser.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: 1 });
  await lg.setContent(`<html><body style="margin:0">${FAVICON.replace("<svg ", '<svg width="512" height="512" ')}</body></html>`);
  await lg.screenshot({ path: path.join(ROOT, "logo.png"), omitBackground: true });

  await browser.close();
  console.log("listing:", idCards.length, "· halaman listing:", idCards.length * 3, "· url sitemap:", urls.length);
})().catch((e) => { console.error(e); process.exit(1); });
