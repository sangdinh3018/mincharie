/* Min Charie page script. Runs before ScrollCraft.mount so the cards it
   writes are picked up by the engine. Nothing here talks to the network. */
(function () {
  var MC = window.MC;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };

  /* ---------------------------------------------------------- wardrobe -- */
  var all = [];
  var html = MC.chapters.map(function (ch, ci) {
    var cards = ch.items.map(function (it) {
      var key = all.length;
      var label = it.name + (it.note ? " (" + it.note + ")" : "");
      all.push(label);
      var rows = it.price.map(function (p) {
        return "<div><dt>" + esc(p[0] || "Giá") + "</dt><dd>" + (p[1] ? esc(p[1]) : "Hỏi Min") + "</dd></div>";
      }).join("");
      var n = pad(it.img);
      return '<article class="card" data-sc-in>' +
        '<button type="button" class="card__media" aria-label="Xem góc khác của ' + esc(label) + '">' +
        '<img class="card__a" src="assets/p/' + n + '-a.webp" loading="lazy" alt="' + esc(label) + '">' +
        '<img class="card__b" src="assets/p/' + n + '-b.webp" loading="lazy" alt="" onerror="this.remove()">' +
        "</button>" +
        '<h4 class="card__name">' + esc(it.name) + (it.note ? " <small>" + esc(it.note) + "</small>" : "") + "</h4>" +
        '<dl class="card__price">' + rows + "</dl>" +
        '<button type="button" class="card__pick" data-pick="' + key + '">Chọn mẫu này</button>' +
        "</article>";
    }).join("");
    var flip = ci % 2 ? " chapter--flip" : "";
    return '<section class="chapter' + flip + '" id="' + ch.id + '" aria-labelledby="h-' + ch.id + '">' +
      '<header class="chapter__head">' +
      '<figure class="chapter__cover" data-sc-reveal="' + (ci % 2 ? "left" : "right") + '" data-sc-reveal-at="0.04 0.32">' +
      '<img src="' + ch.cover + '" loading="lazy" alt="Ảnh bìa chương ' + esc(ch.name) + '"></figure>' +
      '<div class="chapter__text"><p class="chapter__count">' + ch.items.length + " mẫu</p>" +
      '<h3 class="chapter__name" id="h-' + ch.id + '">' + esc(ch.name) + "</h3>" +
      '<p class="sc-body">' + esc(ch.intro) + "</p>" +
      '<p class="chapter__tag">May theo số đo · Bảng màu tự chọn</p></div>' +
      "</header>" +
      '<div class="cards">' + cards + "</div></section>";
  }).join("");
  $(".chapters").innerHTML = html;

  $$(".card__media").forEach(function (b) {
    b.addEventListener("click", function () { b.classList.toggle("is-alt"); });
  });

  /* ----------------------------------------------------------- palette -- */
  var stage = $(".palette");
  var swatchBox = $(".swatches");
  var fabricBox = $(".fabrics");
  var nameEl = $(".palette__name");
  var line = "tochau";

  function ink(hex) {
    var r = parseInt(hex.substr(1, 2), 16), g = parseInt(hex.substr(3, 2), 16), b = parseInt(hex.substr(5, 2), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? "#2B1E17" : "#FFF8F0";
  }
  function pick(name, hex) {
    stage.style.setProperty("--silk", hex);
    stage.style.setProperty("--silk-ink", ink(hex));
    nameEl.textContent = name;
    $$(".swatch", swatchBox).forEach(function (s) { s.setAttribute("aria-pressed", s.dataset.name === name ? "true" : "false"); });
    var sel = document.querySelector('select[name="mauvai"]');
    if (sel) { sel.value = name; refresh(); }
  }
  function showLine(l) {
    line = l;
    var S = MC.silk[l];
    swatchBox.innerHTML = S.colors.map(function (c) {
      return '<button type="button" role="listitem" class="swatch" data-name="' + esc(c[0]) + '" data-hex="' + c[1] +
        '" style="--c:' + c[1] + '" aria-pressed="false"><i></i><span>' + esc(c[0]) + "</span></button>";
    }).join("");
    fabricBox.innerHTML = S.photos.map(function (n) {
      return '<figure><img src="' + S.prefix + n + '.webp" loading="lazy" alt="Ảnh vải thật ' + esc(S.name) + '"></figure>';
    }).join("");
    $$(".palette__tabs button").forEach(function (b) { b.setAttribute("aria-selected", b.dataset.line === l ? "true" : "false"); });
    var lua = document.querySelector('select[name="lua"]');
    if (lua && lua.value !== "Nhờ Min tư vấn") lua.value = S.name;
    fillColours();
    pick(S.colors[0][0], S.colors[0][1]);
  }
  swatchBox.addEventListener("click", function (e) {
    var b = e.target.closest(".swatch"); if (b) pick(b.dataset.name, b.dataset.hex);
  });
  $$(".palette__tabs button").forEach(function (b) {
    b.addEventListener("click", function () { showLine(b.dataset.line); });
  });

  /* -------------------------------------------------------------- slip -- */
  var form = $(".slip");
  var msg = $(".slip__msg");
  var mau = form.elements.mau;
  mau.innerHTML = '<option value="">Chưa chọn, nhờ Min tư vấn</option>' +
    all.map(function (l) { return "<option>" + esc(l) + "</option>"; }).join("");

  function fillColours() {
    var sel = form.elements.mauvai, lua = form.elements.lua.value;
    var S = lua === "Lụa Ruby" ? MC.silk.ruby : lua === "Lụa Tô Châu" ? MC.silk.tochau : null;
    var keep = sel.value;
    sel.innerHTML = '<option value="">Nhờ Min tư vấn</option>' +
      (S ? S.colors.map(function (c) { return "<option>" + esc(c[0]) + "</option>"; }).join("") : "");
    sel.value = keep;
  }
  function refresh() {
    var f = form.elements;
    var v = function (k) { return (f[k].value || "").trim(); };
    var lines = ["Chào Min, mình muốn đặt may ạ."];
    if (v("ten")) lines.push("Tên: " + v("ten"));
    lines.push("Mẫu: " + (v("mau") || "nhờ Min tư vấn"));
    lines.push("Lụa: " + v("lua") + (v("mauvai") ? ", màu " + v("mauvai") : ""));
    var m = [];
    if (v("cao")) m.push("cao " + v("cao") + "cm");
    if (v("v1")) m.push("V1 " + v("v1"));
    if (v("v2")) m.push("V2 " + v("v2"));
    if (v("v3")) m.push("V3 " + v("v3"));
    if (v("kg")) m.push(v("kg") + "kg");
    lines.push("Số đo: " + (m.length ? m.join(", ") : "mình sẽ gửi sau"));
    if (v("dai")) lines.push("Chiều dài mong muốn: " + v("dai"));
    if (v("note")) lines.push("Ghi chú: " + v("note"));
    msg.textContent = lines.join("\n");
  }
  form.addEventListener("input", refresh);
  form.elements.lua.addEventListener("change", function () { fillColours(); refresh(); });

  $("[data-copy]").addEventListener("click", function () {
    var t = msg.textContent, toast = $(".slip__toast");
    var done = function () { toast.textContent = "Đã sao chép. Nàng dán vào Zalo hoặc tin nhắn gửi Min nhé."; };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(t).then(done, fallback);
    } else fallback();
    function fallback() {
      var ta = document.createElement("textarea"); ta.value = t; document.body.appendChild(ta);
      ta.select(); try { document.execCommand("copy"); done(); } catch (e) { toast.textContent = "Nàng bôi đen tin nhắn và sao chép giúp Min nhé."; }
      ta.remove();
    }
  });

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-pick]"); if (!b) return;
    mau.value = all[+b.dataset.pick]; refresh();
    $("#dat-may").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    b.textContent = "Đã thêm vào phiếu";
    setTimeout(function () { b.textContent = "Chọn mẫu này"; }, 2400);
  });

  showLine("tochau");
  refresh();

  /* ---------------------------------------- signature: the tape measure -- */
  var needle = $(".tape__num"), tape = $(".tape"), CM = 150, last = -1;
  function tick() {
    var max = document.documentElement.scrollHeight - innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    var cm = Math.round(p * CM);
    if (cm !== last) { needle.textContent = cm; last = cm; }
    tape.style.setProperty("--tp", p.toFixed(4));
    tape.classList.toggle("is-end", p > 0.985);
  }
  addEventListener("scroll", function () { requestAnimationFrame(tick); }, { passive: true });
  addEventListener("resize", tick);
  tick();
})();
