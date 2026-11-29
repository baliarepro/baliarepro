// Halaman News: daftar berita (news.html) dan halaman berita (news/<slug>.html).
const { CSS, top, shell, renderBlock, fmtDate } = require("./guide.js");
const { NEWS } = require("./news-content.js");
const { fmtIdr } = require("./area.js");
// Tautan ke area & listing terkait di halaman berita (permintaan pemilik 29 Nov 2026 — SEO: halaman berita yang sudah ranking
// mengalirkan pengunjung & link internal ke halaman area/listing). Area dicocokkan dengan regex `news` (atau `eyebrow`) di area-content.js.
const RT = {
  id: { h: "Properti di area terkait", avail: "listing tersedia", from: "mulai", tools: ["Harga tanah per meter di Bali", "Kalkulator biaya beli", "Semua listing"] },
  en: { h: "Property in related areas", avail: "listings available", from: "from", tools: ["Bali land price per m²", "Buying cost calculator", "All listings"] },
  ru: { h: "Недвижимость в этих районах", avail: "объектов в продаже", from: "от", tools: ["Цена земли на Бали за м²", "Калькулятор расходов", "Все объекты"] }
};
function related(item, areas, L, esc) {
  const txt = [item.id.title, item.id.summary, ...item.id.body.map((b) => b.h || b.p || b.note || (b.ul || []).join(" "))].join(" ");
  const hit = areas.filter((a) => (a.news || a.eyebrow) && (a.news || a.eyebrow).test(txt))
    .sort((a, b) => (a.slug === "kuta-selatan") - (b.slug === "kuta-selatan"));
  const base = hit.length ? hit : areas.filter((a) => a.slug === "kuta-selatan" || a.slug === "kuta-utara");
  const t = RT[L], sel = base.slice(0, 2);
  const seen = new Set(), items = [];
  sel.forEach((a) => a.cards.filter((c) => !c.sold).sort((x, y) => (y.total || 0) - (x.total || 0)).forEach((c) => { if (!seen.has(c.slug) && items.length < 4) { seen.add(c.slug); items.push(c); } }));
  const tools = `<p class="rel-tools"><a href="../harga-tanah.html">${esc(t.tools[0])}</a> · <a href="../kalkulator.html">${esc(t.tools[1])}</a> · <a href="../listings.html">${esc(t.tools[2])}</a></p>`;
  return `<section class="hsec rel" aria-labelledby="h-rel">
    <h2 id="h-rel">${esc(t.h)}</h2>
    ${sel.length ? `<div class="feat">${sel.map((a) => { const av = a.cards.filter((c) => !c.sold), min = Math.min(...av.filter((c) => c.typeKey !== "komersial").map((c) => c.total).filter(Boolean)); return `<a class="fc" href="../area/${a.slug}.html"><span class="eyebrow">${av.length} ${esc(t.avail)}${isFinite(min) ? " · " + esc(t.from) + " " + esc(fmtIdr(min, L)) : ""}</span><h3>${esc(a.title[L])}</h3></a>`; }).join("")}</div>` : ""}
    ${items.length ? `<ul class="rel-list">${items.map((c) => `<li><a href="../listing/${c.slug}.html">${esc(c.title)}</a></li>`).join("")}</ul>` : ""}
    ${tools}
  </section>`;
}

const N = {
  id: { hubTitle: "Berita Properti Bali – Kuta Selatan & sekitarnya | Bali Are Property",
    hubDesc: "Berita properti Bali terbaru dari Bali Are Property: proyek developer, investasi, jual beli hotel dan villa, infrastruktur, dan regulasi di Kuta Selatan, Kuta Utara, dan sekitarnya.",
    eyebrow: "News · Bali Are Property", h1: "Berita properti Bali",
    intro: "Kabar terbaru untuk calon buyer dan investor: proyek developer, transaksi besar, investasi, infrastruktur, dan aturan baru. Diperbarui setiap minggu, dengan tautan ke sumber aslinya.",
    latest: "Berita minggu ini", archive: "Berita sebelumnya", read: "Baca berita", sources: "Sumber berita", more: "Berita lainnya", back: "← Semua berita", published: "Diterbitkan" },
  en: { hubTitle: "Bali Property News – South Kuta & beyond | Bali Are Property",
    hubDesc: "The latest Bali property news from Bali Are Property: developer projects, investment, hotel and villa deals, infrastructure and regulation in South Kuta, North Kuta and beyond.",
    eyebrow: "News · Bali Are Property", h1: "Bali property news",
    intro: "Updates for buyers and investors: developer projects, major deals, investment, infrastructure and new rules. Updated every week, with links to the original sources.",
    latest: "This week's news", archive: "Earlier news", read: "Read news", sources: "News sources", more: "More news", back: "← All news", published: "Published" },
  ru: { hubTitle: "Новости недвижимости Бали – Южная Кута и окрестности | Bali Are Property",
    hubDesc: "Свежие новости недвижимости Бали от Bali Are Property: проекты девелоперов, инвестиции, сделки с отелями и виллами, инфраструктура и законы в Южной и Северной Куте.",
    eyebrow: "News · Bali Are Property", h1: "Новости недвижимости Бали",
    intro: "Новости для покупателей и инвесторов: проекты девелоперов, крупные сделки, инвестиции, инфраструктура и новые правила. Обновляется каждую неделю, со ссылками на первоисточники.",
    latest: "Новости недели", archive: "Предыдущие новости", read: "Читать", sources: "Источники", more: "Другие новости", back: "← Все новости", published: "Опубликовано" }
};

function renderNewsHub(o) {
  const { L, esc } = o, n = N[L];
  const card = (a, first) => `<a class="gd-card${first ? " first" : ""}" href="news/${a.slug}.html"><span class="tag">${esc(a[L].tag)} · ${esc(fmtDate(a.date, L))}</span><h2>${esc(a[L].title)}</h2><p>${esc(a[L].summary)}</p><span class="go">${esc(n.read)} →</span></a>`;
  // Berita minggu ini = semua berita dengan tanggal terbit paling baru (maksimal 7), sisanya arsip
  const newest = NEWS.length ? NEWS[0].date : "";
  const weekStart = newest ? new Date(Date.parse(newest) - 6 * 864e5).toISOString().slice(0, 10) : "";
  const latest = NEWS.filter((a) => a.date >= weekStart).slice(0, 7);
  const archive = NEWS.filter((a) => !latest.includes(a));
  const body = `  ${top({ ...o, up: "", current: "news" })}
  <header class="gd-hero">
    <div class="eyebrow">${esc(n.eyebrow)}</div>
    <h1>${esc(n.h1)}</h1>
    <p>${esc(n.intro)}</p>
  </header>
  <h2 class="gd-sec">${esc(n.latest)}</h2>
  <section class="gd-list" aria-label="${esc(n.latest)}">
      ${latest.map((a, i) => card(a, i === 0)).join("\n      ")}
  </section>
  ${archive.length ? `<h2 class="gd-sec">${esc(n.archive)}</h2>
  <section class="gd-list" aria-label="${esc(n.archive)}">
      ${archive.map((a) => card(a, false)).join("\n      ")}
  </section>` : ""}
  <div style="margin-top:36px">${o.cta}</div>`;
  return shell({ ...o, title: n.hubTitle, body });
}

function renderNewsItem(o) {
  const { L, esc, item } = o, n = N[L], t = item[L];
  const others = NEWS.filter((a) => a.slug !== item.slug).slice(0, 3);
  const body = `  ${top({ ...o, up: "../", current: "news" })}
  <p class="crumbs"><a href="../news.html">${esc(n.back)}</a></p>
  <article class="art">
    <span class="tag">${esc(t.tag)}</span>
    <h1>${esc(t.title)}</h1>
    <div class="meta">${esc(n.published)} ${esc(fmtDate(item.date, L))} · Bali Are Property</div>
    <p class="lead">${esc(t.summary)}</p>
    <div class="body">
      ${t.body.map((b) => renderBlock(b, L, esc)).join("\n      ")}
    </div>
    <section class="src"><h2>${esc(n.sources)}</h2><ol>${item.sources.map((s) => `<li><a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.t)}</a></li>`).join("")}</ol></section>
  </article>
  ${related(item, o.areas || [], L, esc)}
  <style>.rel-list{margin:14px 0 0;padding-left:20px;display:grid;gap:6px}.rel-list a{font-weight:600}.rel-tools{margin-top:14px;font-size:15px}</style>
  <section class="hsec" aria-labelledby="h-more">
    <h2 id="h-more">${esc(n.more)}</h2>
    <div class="feat">
      ${others.map((a) => `<a class="fc" href="${a.slug}.html"><span class="eyebrow">${esc(a[L].tag)}</span><h3>${esc(a[L].title)}</h3></a>`).join("\n      ")}
    </div>
  </section>
  <div style="margin-top:36px">${o.cta.replace(/href="inquiry\.html/g, 'href="../inquiry.html')}</div>`;
  return shell({ ...o, title: t.title + " | Bali Are Property", body });
}

module.exports = { N, NEWS, renderNewsHub, renderNewsItem };
