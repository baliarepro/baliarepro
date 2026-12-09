/* Lightbox galeri halaman detail listing (9 Des 2026): semua foto (.gallery + .gstrip) dibuka layar penuh,
   geser kiri/kanan (sentuh / tombol / panah keyboard), Esc atau ✕ untuk menutup. Tanpa JS: link membuka foto di tab baru. */
(function () {
  var links = [].slice.call(document.querySelectorAll("main .gallery a, main .gstrip a"));
  if (!links.length) return;
  var srcs = links.map(function (a) { return a.getAttribute("href"); }), i = 0, box, img, cnt;
  var css = document.createElement("style");
  css.textContent = "#bap-lb{position:fixed;inset:0;z-index:10000;background:rgba(5,15,12,.94);display:none;align-items:center;justify-content:center;touch-action:pan-y}" +
    "#bap-lb.on{display:flex}#bap-lb img{max-width:96vw;max-height:86vh;object-fit:contain;border-radius:8px;user-select:none}" +
    "#bap-lb button{position:absolute;background:rgba(255,255,255,.14);color:#fff;border:0;width:46px;height:46px;border-radius:50%;font:600 24px/1 system-ui,sans-serif;cursor:pointer}" +
    "#bap-lb .x{top:calc(12px + env(safe-area-inset-top));right:12px}#bap-lb .p{left:10px;top:50%;transform:translateY(-50%)}#bap-lb .n{right:10px;top:50%;transform:translateY(-50%)}" +
    "#bap-lb .c{position:absolute;bottom:calc(14px + env(safe-area-inset-bottom));left:0;right:0;text-align:center;color:#fff;font:600 14px system-ui,sans-serif;opacity:.85}" +
    "@media print{#bap-lb{display:none!important}}";
  document.head.appendChild(css);
  function build() {
    box = document.createElement("div"); box.id = "bap-lb"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true");
    box.innerHTML = '<img alt=""><button class="x" aria-label="Tutup">✕</button><button class="p" aria-label="Sebelumnya">‹</button><button class="n" aria-label="Berikutnya">›</button><div class="c"></div>';
    document.body.appendChild(box);
    img = box.querySelector("img"); cnt = box.querySelector(".c");
    box.querySelector(".x").onclick = close; box.querySelector(".p").onclick = function () { go(-1); }; box.querySelector(".n").onclick = function () { go(1); };
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    var x0 = null;
    box.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) { if (x0 === null) return; var d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 40) go(d < 0 ? 1 : -1); x0 = null; });
  }
  function show() { img.src = srcs[i]; img.alt = links[i].querySelector("img").alt; cnt.textContent = (i + 1) + " / " + srcs.length; var n = srcs[(i + 1) % srcs.length]; (new Image()).src = n; }
  function go(d) { i = (i + d + srcs.length) % srcs.length; show(); }
  function open(k) { if (!box) build(); i = k; show(); box.classList.add("on"); document.documentElement.style.overflow = "hidden"; }
  function close() { box.classList.remove("on"); document.documentElement.style.overflow = ""; }
  links.forEach(function (a, k) { a.addEventListener("click", function (e) { if (e.ctrlKey || e.metaKey) return; e.preventDefault(); open(k); }); });
  document.addEventListener("keydown", function (e) { if (!box || !box.classList.contains("on")) return; if (e.key === "Escape") close(); else if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1); });
})();
