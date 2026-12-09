/* Tanya cepat via WhatsApp di halaman detail listing (permintaan pemilik 9 Des 2026).
   4 tombol pertanyaan siap kirim di bawah harga: masih tersedia, minta lokasi & foto, jadwal survei, nego.
   Pesan menyebut judul + link iklan. Klik dihitung views.js (wa-<slug>) dan app.js (wa-q-<n>). Tidak tampil di PDF/cetak. */
(function () {
  var slug = document.body.getAttribute("data-listing");
  if (!slug || /^proyek-/.test(slug)) return;
  var card = document.querySelector("main article.card");
  if (!card || card.classList.contains("sold") || document.getElementById("bap-ask")) return;
  var L = (document.documentElement.getAttribute("data-static-lang") || document.documentElement.lang || "id").slice(0, 2);
  var T = {
    id: { h: "Tanya cepat via WhatsApp", s: "Pilih pertanyaan — pesan langsung terisi, dibalas Bagoes (agen properti Bali sejak 2009).",
      hi: "Halo Pak Bagoes, saya lihat iklan", q: [["Masih tersedia?", "Apakah masih tersedia?"], ["Minta lokasi & foto lengkap", "Boleh minta lokasi dan foto lengkapnya?"], ["Jadwalkan survei", "Saya ingin jadwalkan survei. Kapan bisa?"], ["Harga bisa nego?", "Apakah harganya masih bisa nego?"]] },
    en: { h: "Quick question on WhatsApp", s: "Pick a question — the message is pre-filled and answered by Bagoes (Bali property agent since 2009).",
      hi: "Hello Pak Bagoes, I saw the listing", q: [["Still available?", "Is it still available?"], ["Location & full photos", "Could you share the location and full photos?"], ["Book a viewing", "I'd like to book a viewing. When is possible?"], ["Is the price negotiable?", "Is the price negotiable?"]] },
    ru: { h: "Быстрый вопрос в WhatsApp", s: "Выберите вопрос — сообщение заполнится само, ответит Багус (агент по недвижимости на Бали с 2009 г.).",
      hi: "Здравствуйте, Багус! Я увидел объявление", q: [["Ещё доступно?", "Объект ещё доступен?"], ["Локация и все фото", "Можно получить локацию и все фото?"], ["Записаться на просмотр", "Хочу записаться на просмотр. Когда возможно?"], ["Возможен торг?", "Возможен ли торг по цене?"]] }
  }[L] || null;
  if (!T) return;
  var h1 = card.querySelector("h1, h4"), title = h1 ? h1.textContent.trim() : document.title;
  var can = document.querySelector('link[rel="canonical"]'), url = can ? can.href : location.href.split("#")[0];
  var css = document.createElement("style");
  css.textContent = "#bap-ask{margin:16px 0 4px;padding:14px;border:1px solid var(--line,rgba(0,0,0,.12));border-radius:16px;background:var(--surface,rgba(255,255,255,.04))}" +
    "#bap-ask h3{margin:0 0 4px;font-size:16px;display:flex;align-items:center;gap:8px}#bap-ask h3 svg{width:18px;height:18px;color:#25D366;flex:none}" +
    "#bap-ask p{margin:0 0 10px;font-size:13px;color:var(--muted,#6b7a76)}" +
    "#bap-ask .q{display:grid;grid-template-columns:1fr 1fr;gap:8px}" +
    "#bap-ask a{display:flex;align-items:center;justify-content:center;text-align:center;min-height:44px;padding:9px 10px;border-radius:12px;font-weight:700;font-size:14px;line-height:1.2;text-decoration:none;" +
    "background:rgba(37,211,102,.12);color:inherit;border:1px solid rgba(37,211,102,.45)}#bap-ask a:hover{background:rgba(37,211,102,.22)}" +
    "#bap-ask a:first-child{background:#1A8D4A;color:#fff;border-color:#1A8D4A}" +
    "@media (max-width:380px){#bap-ask .q{grid-template-columns:1fr}}@media print{#bap-ask{display:none!important}}";
  document.head.appendChild(css);
  var box = document.createElement("div");
  box.id = "bap-ask"; box.setAttribute("data-noi18n", "");
  box.innerHTML = '<h3><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg>' + T.h + "</h3><p>" + T.s + '</p><div class="q"></div>';
  var q = box.querySelector(".q");
  T.q.forEach(function (x, i) {
    var a = document.createElement("a");
    a.textContent = x[0]; a.target = "_blank"; a.rel = "noopener"; a.setAttribute("data-waq", String(i + 1));
    a.href = "https://wa.me/62812868080?text=" + encodeURIComponent(T.hi + ' "' + title + '" (' + url + "). " + x[1]);
    q.appendChild(a);
  });
  var price = card.querySelector(".price");
  if (price) price.parentNode.insertBefore(box, price.nextSibling); else card.appendChild(box);
})();
