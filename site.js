/* Min Charie Ver 2. Trang tĩnh: phiếu may, số đo, tên khách chỉ lưu trong trình duyệt, không gửi đi đâu.
   Trang chỉ đếm số lượt xem mẫu và bấm Zalo (hàm dem), không kèm thông tin nào của khách. */
(function () {
  "use strict";
  var MC = window.MC;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var thamSo = new URLSearchParams(location.search);
  var itDong = matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Tiện ích ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function so(gia) { return gia ? parseInt(String(gia).replace(/\D/g, ""), 10) : null; }
  function tien(n) { return n == null ? "Hỏi Min" : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ"; }
  function khongDau(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d"); }
  function so2(n) { return (n < 10 ? "0" : "") + n; }
  /* ?ngay=2026-12-28T10:00 để thử trang vào một thời điểm khác */
  var lech = thamSo.get("ngay") ? new Date(thamSo.get("ngay") + ":00+07:00") - Date.now() : 0;
  if (isNaN(lech)) lech = 0;
  function luc() { return Date.now() + lech; }
  /* Ngày theo giờ Việt Nam, dù khách ở múi giờ nào */
  function ngayVN(t) { var d = new Date(t + 7 * 36e5); return { d: d.getUTCDate(), m: d.getUTCMonth() + 1, h: d.getUTCHours(), so: Math.floor((t + 7 * 36e5) / 864e5) }; }

  /* ---------- Đếm lượt xem mẫu, lượt bấm Zalo ----------
     Chỉ gửi loại và mã mẫu. Trong một lần vào trang, xem lại cùng mẫu chỉ tính một.
     Không đếm: bản xem thử, khung xem trong trang điều hành, và máy của shop (mở một lần từ trang điều hành là máy đó thôi tính). */
  var DEM = { url: "https://zrsxqywgzycafgqlrmxx.supabase.co/rest/v1/rpc/web_dem_ghi", khoa: "sb_publishable_-a3okBb7RTCYNcidGGQ6qw_h3Vel-lU" }, daDem = {};
  if (thamSo.has("khong-dem")) {
    try { localStorage.setItem("mc-khong-dem", "1"); } catch (e) { /* bỏ qua */ }
    daDem.tat = 1; thamSo.delete("khong-dem"); history.replaceState(null, "", location.pathname + (String(thamSo) ? "?" + thamSo : "") + location.hash);
  }
  function dem(loai, mau) {
    var k = "mc-dem-" + loai + "-" + mau;
    try {
      if (daDem.tat || daDem[k] || location.href.indexOf(MC.link) !== 0 || window.top !== window.self || navigator.webdriver || thamSo.has("xem") || thamSo.has("ngay")) return;
      daDem[k] = 1;
      try { if (localStorage.getItem("mc-khong-dem") || sessionStorage.getItem(k)) return; sessionStorage.setItem(k, "1"); } catch (e) { /* trình duyệt chặn lưu thì vẫn đếm một lần */ }
      fetch(DEM.url, { method: "POST", keepalive: true, credentials: "omit", referrerPolicy: "no-referrer", headers: { apikey: DEM.khoa, "Content-Type": "application/json" }, body: JSON.stringify({ p_loai: loai, p_mau: mau }) }).catch(function () { /* đếm hụt cũng không sao */ });
    } catch (e) { /* đếm hỏng không được làm hỏng trang */ }
  }
  document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest('a[href^="https://zalo.me"]'); if (a) dem("zalo", "_chung"); });

  /* ---------- Mẫu ---------- */
  var xemHet = thamSo.get("xem") === "het";
  /* an: mẫu Min tạm ẩn. open: giờ mở bán, mẫu nào cũng đặt được */
  MC.xt = MC.xt.filter(function (m) { return !m.an; }); MC.items = MC.items.filter(function (m) { return !m.an; });
  MC.xt.forEach(function (m) { m.tet = true; });
  MC.xt.concat(MC.items).forEach(function (m) { m.luc = m.open ? Date.parse(m.open) : 0; });
  function daMo(m) { return !m.luc || xemHet || luc() >= m.luc; }
  function tatCa() { return MC.xt.concat(MC.items).filter(daMo); }
  /* Ảnh Xuân Thảnh cũ có hai cỡ và ghi không kèm đuôi; ảnh khác là một file */
  function haiCo(s) { return !/\.\w+$/.test(s); }
  function tim(id) { return tatCa().filter(function (m) { return m.id === id; })[0]; }
  function anh(m, i, sizes, them) {
    var s = m.img[i], alt = esc(m.name + (m.note ? ", " + m.note : "") + (i ? ", góc khác" : ""));
    var nguon = haiCo(s) ? 'src="' + s + '-480.webp" srcset="' + s + "-480.webp 480w, " + s + '-960.webp 960w" sizes="' + sizes + '" width="480" height="640"' : 'src="' + s + '" width="640" height="854"';
    return "<img " + nguon + ' alt="' + alt + '" decoding="async" ' + (them || 'loading="lazy"') + ">";
  }
  /* Nhóm "chọn một": mặc định lấy món đầu tiên của nhóm */
  function macDinh(m) {
    var nhom = {};
    return m.price.map(function (p) { if (!p[2]) return true; if (nhom[p[2]]) return false; nhom[p[2]] = 1; return true; });
  }
  function caBo(m) {
    var chon = macDinh(m), t = 0, thieu = false;
    m.price.forEach(function (p, i) { if (chon[i]) { var g = so(p[1]); if (g == null) thieu = true; else t += g; } });
    return thieu && !t ? null : t;
  }
  function dongGia(m) {
    return m.price.map(function (p) { return "<span>" + (p[0] ? "<i style='font-style:normal'>" + esc(p[0]) + "</i>" : "<i style='font-style:normal'>Giá may</i>") + "<b>" + tien(so(p[1])) + "</b></span>"; }).join("");
  }
  function giaGon(m) {
    if (m.price.length === 1) return tien(so(m.price[0][1]));
    return m.price.map(function (p) { return esc(p[0]) + " " + (p[1] ? tien(so(p[1])) : "hỏi Min"); }).join("<br>");
  }
  function theMau(m, sizes) {
    return '<button type="button" class="mau" data-mau="' + m.id + '"><span class="mau-anh">' + anh(m, 0, sizes) + (m.img[1] ? anh(m, 1, sizes, 'loading="lazy" class="hai" aria-hidden="true"') : "") +
      (m.tet ? '<span class="nhan-tet">Đồ Tết</span>' : "") + '</span><span class="mau-ten">' + esc(m.name) + (m.note && !m.tet ? " <small>(" + esc(m.note) + ")</small>" : "") + '</span><span class="mau-gia">' + giaGon(m) + "</span></button>";
  }

  /* ---------- Giá "từ" ở đầu trang: tự tính từ dữ liệu ---------- */
  (function () {
    var thap = { dam: Infinity, vay: Infinity, ao: Infinity };
    MC.xt.concat(MC.items.filter(daMo)).forEach(function (m) {
      m.price.forEach(function (p) {
        var g = so(p[1]), t = khongDau(p[0] || m.name); if (!g) return;
        if (m.cat === "dam") thap.dam = Math.min(thap.dam, g);
        else if (t.indexOf("chan vay") === 0) thap.vay = Math.min(thap.vay, g);
        else if (/^(ao|so mi)/.test(t) && m.cat !== "ao-dai") thap.ao = Math.min(thap.ao, g);
      });
    });
    $$("[data-tu]").forEach(function (e) { e.textContent = tien(thap[e.dataset.tu]); });
  })();

  /* ---------- Đợt may: dải thông báo, đếm ngược ---------- */
  var cacDot = [].concat(MC.dot), dot, mo, dong;
  /* Đợt đang nhận; hết đợt này thì sang đợt sau, hết cả thì giữ đợt cuối */
  function chonDot() {
    var t = luc();
    dot = cacDot.filter(function (d) { return t < Date.parse(d.dong); })[0] || cacDot[cacDot.length - 1];
    mo = Date.parse(dot.mo); dong = Date.parse(dot.dong);
  }
  chonDot();
  function dangNhan() { return luc() >= mo && luc() < dong; }
  function veDot() {
    chonDot();
    var t = luc(), con = dong - t, hop = $("#dem-nguoc"), chu;
    var ngay = Math.floor(con / 864e5), gio = Math.floor(con / 36e5) % 24, phut = Math.floor(con / 6e4) % 60;
    if (t < mo) { chu = dot.ten + " mở nhận đơn ngày " + ngayVN(mo).d + "/" + ngayVN(mo).m; hop.hidden = true; }
    else if (con > 0) {
      chu = ngay >= 1 ? "Đồ Tết Xuân Thảnh: còn " + ngay + " ngày " + gio + " giờ|" + " để đặt may đợt " + dot.so : "Hôm nay chốt đơn đồ Tết đợt " + dot.so + ", Min khoá sổ lúc " + dot.hanChu;
      hop.hidden = false;
      hop.innerHTML = "<div><b>" + ngay + "</b><span>ngày</span></div><div><b>" + so2(gio) + "</b><span>giờ</span></div><div><b>" + so2(phut) + "</b><span>phút</span></div>";
      $("#xt-han").textContent = "Đợt may " + dot.so + " nhận đơn đến " + dot.hanChu + ". " + dot.hang + ".";
    } else {
      chu = dot.ten + " đã khoá sổ. Chị nhắn Min để hỏi đợt tiếp theo";
      hop.hidden = true;
      $("#xt-han").textContent = "Đợt " + dot.so + " đã khoá sổ lúc " + dot.hanChu + ". Chị thích mẫu nào cứ thêm vào phiếu, Min báo lại lịch may gần nhất.";
    }
    chu = chu.split("|"); $("#bao-chu").innerHTML = esc(chu[0]) + (chu[1] ? '<span class="dai">' + esc(chu[1]) + "</span>" : "");
    var cuoi = ngayVN(dong - 6e4);
    $("#loi-tet").textContent = t < mo ? MC.xt.length + " mẫu Xuân Thảnh sắp mở nhận đơn" : con > 0 ? MC.xt.length + " mẫu Xuân Thảnh, nhận đơn đến hết " + cuoi.d + "/" + cuoi.m : MC.xt.length + " mẫu Xuân Thảnh, hỏi lịch đợt tiếp theo";
    $$("[data-het]").forEach(function (e) { e.hidden = t > Date.parse(e.dataset.het); });
  }

  /* ---------- Dãy Xuân Thảnh ---------- */
  function henGio(m) {
    var a = ngayVN(m.luc), b = ngayVN(luc());
    var ngay = a.so === b.so ? "tối nay" : a.so - b.so === 1 ? "tối mai" : "ngày " + a.d + "/" + a.m;
    return a.h + ":00 " + ngay;
  }
  var ray = $("#ray"), dauVet = "";
  ray.setAttribute("aria-label", MC.xt.length + " mẫu Xuân Thảnh, vuốt ngang để xem");
  function veRay() {
    var vet = MC.xt.map(function (m) { return daMo(m) ? 1 : henGio(m); }).join() + "|" + MC.items.filter(daMo).length;
    if (vet === dauVet) return false; dauVet = vet;
    ray.innerHTML = MC.xt.map(function (m) {
      if (!daMo(m)) return '<li><div class="mau kin"><span class="mau-anh"><b aria-hidden="true">' + m.so + '</b></span><span class="the"><span class="the-hieu">Mẫu số ' + m.so + "</span><strong>Hẹn chị " + henGio(m) + "</strong><small>Min mở mẫu này trên Threads và ngay tại đây.</small></span></div></li>";
      return '<li><button type="button" class="mau" data-mau="' + m.id + '"><span class="mau-anh">' + anh(m, 0, "(max-width: 760px) 74vw, 316px") + (m.img[1] ? anh(m, 1, "316px", 'loading="lazy" class="hai" aria-hidden="true"') : "") +
        '</span><span class="the"><span class="the-hieu">Min Charie</span><strong>' + esc(m.name) + "</strong><small>" + esc(m.note) + '</small><span class="gia">' + dongGia(m) + "</span></span></button></li>";
    }).join("");
    nutRay();
    return true;
  }
  function nutRay() {
    var het = ray.scrollWidth - ray.clientWidth - 4;
    $('[data-ray="-1"]').disabled = ray.scrollLeft <= 4;
    $('[data-ray="1"]').disabled = ray.scrollLeft >= het;
  }
  $$("[data-ray]").forEach(function (b) {
    b.addEventListener("click", function () { ray.scrollBy({ left: +b.dataset.ray * (ray.firstElementChild.offsetWidth + 20) * 2, behavior: itDong.matches ? "auto" : "smooth" }); });
  });
  ray.addEventListener("scroll", nutRay, { passive: true });

  /* ---------- Nỗi lo ---------- */
  var loDs = $("#lo-ds"), loDap = $("#lo-dap"), loDang = 0;
  loDs.innerHTML = MC.lo.map(function (l, i) { return '<button type="button" data-lo="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(l.q) + "</button>"; }).join("");
  function veLo(dong) {
    var l = MC.lo[loDang], m = l.pick.map(tim).filter(Boolean).slice(0, 3);
    loDap.innerHTML = "<p>" + esc(l.a) + "</p>" + (m.length ? '<div class="lo-mau">' + m.map(function (x) { return theMau(x, "(max-width: 760px) 30vw, 220px"); }).join("") + "</div>" : "") + (l.go ? '<a class="nut nut-vien-dam" href="' + l.go[0] + '">' + esc(l.go[1]) + "</a>" : "");
    if (dong) { loDap.classList.remove("vao"); void loDap.offsetWidth; loDap.classList.add("vao"); }
  }
  loDs.addEventListener("click", function (e) {
    var b = e.target.closest("[data-lo]"); if (!b) return;
    loDang = +b.dataset.lo;
    $$("button", loDs).forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
    veLo(true);
  });

  /* ---------- Tủ đồ ---------- */
  var nhom = "", hien = 0, MOT_LAN = 12;
  var locNhom = $("#loc-nhom"), oTim = $("#tim"), oGia = $("#loc-gia"), luoi = $("#luoi"), xemThem = $("#xem-them");
  locNhom.innerHTML = [["", "Tất cả"]].concat(MC.cats).map(function (c) { return '<button type="button" data-nhom="' + c[0] + '" aria-pressed="' + (c[0] === "") + '">' + esc(c[1]) + "</button>"; }).join("");
  function locMau() {
    var tu = khongDau(oTim.value.trim()).split(/\s+/).filter(Boolean), g = oGia.value ? oGia.value.split("-").map(Number) : null;
    return tatCa().filter(function (m) {
      if (nhom && m.cat !== nhom) return false;
      if (g) { var c = caBo(m); if (c == null || c < g[0] || c > g[1] || (g[0] === 0 && c >= g[1])) return false; }
      if (!tu.length) return true;
      var ten = khongDau([m.name, m.note, m.price.map(function (p) { return p[0]; }).join(" "), m.tet ? "tet xuan thanh" : "", MC.cats.filter(function (c) { return c[0] === m.cat; })[0][1]].join(" "));
      return tu.every(function (t) { return ten.indexOf(t) > -1; });
    });
  }
  function veTu(giu) {
    var ds = locMau(); if (!giu) hien = MOT_LAN;
    luoi.innerHTML = ds.slice(0, hien).map(function (m) { return "<li>" + theMau(m, "(max-width: 760px) 46vw, (max-width: 1060px) 30vw, 300px") + "</li>"; }).join("");
    $("#ket-qua").textContent = ds.length ? "Đang xem " + Math.min(hien, ds.length) + " trong " + ds.length + " mẫu" : "";
    if (!ds.length) luoi.innerHTML = '<li class="trong" style="grid-column:1/-1"><p>Min chưa thấy mẫu nào khớp. Chị thử từ khác, hoặc nhắn Min mô tả kiểu chị thích.</p><p style="margin-top:14px"><button type="button" class="nut nut-vien-dam" id="xoa-loc">Bỏ bộ lọc</button></p></li>';
    xemThem.hidden = ds.length <= hien;
  }
  function chonNhom(id) {
    nhom = id;
    $$("button", locNhom).forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.nhom === id); });
  }
  locNhom.addEventListener("click", function (e) { var b = e.target.closest("[data-nhom]"); if (b) { chonNhom(b.dataset.nhom); veTu(); } });
  oTim.addEventListener("input", function () { veTu(); });
  oGia.addEventListener("change", function () { veTu(); });
  luoi.addEventListener("click", function (e) { if (e.target.id === "xoa-loc") { oTim.value = ""; oGia.value = ""; chonNhom(""); veTu(); oTim.focus(); } });
  xemThem.addEventListener("click", function () {
    var cu = hien; hien += MOT_LAN; veTu(true);
    var n = luoi.children[cu]; if (n) $("button", n).focus({ preventScroll: true });
  });

  /* ---------- Phiếu may: lưu trên máy khách ---------- */
  var KHOA = "mincharie-phieu", phieu = { mon: [], mau: "", kh: {} };
  try { var cu = JSON.parse(localStorage.getItem(KHOA)); if (cu && Array.isArray(cu.mon)) phieu = { mon: cu.mon, mau: cu.mau || "", kh: cu.kh || {} }; } catch (e) { /* trình duyệt chặn lưu thì thôi */ }
  function luu() { try { localStorage.setItem(KHOA, JSON.stringify(phieu)); } catch (e) { /* bỏ qua */ } }
  var form = $("#phieu-form"), tin = $("#tin");
  function giaMon(x) { var m = tim(x.id), t = 0, hoi = false; if (!m) return { t: 0, hoi: true }; x.chon.forEach(function (i) { var p = m.price[i]; var g = p && so(p[1]); if (g) t += g; else hoi = true; }); return { t: t, hoi: hoi }; }
  function tenMon(x) { var m = tim(x.id); return m.price.length > 1 ? x.chon.map(function (i) { return m.price[i][0]; }).join(", ") : ""; }

  function vePhieu() {
    phieu.mon = phieu.mon.filter(function (x) { var m = tim(x.id); return m && x.chon && x.chon.length && x.chon.every(function (i) { return m.price[i]; }); });
    $$("[data-dem]").forEach(function (e) { e.textContent = phieu.mon.length; });
    var tong = 0, hoi = false, gio = $("#gio");
    if (!phieu.mon.length) {
      gio.innerHTML = '<div class="gio-trong"><p>Phiếu đang trống. Chị mở một mẫu rồi bấm "Thêm vào phiếu may". Chưa chọn được mẫu, chị vẫn gửi số đo và màu thích cho Min tư vấn trước.</p><a class="nut nut-vien-dam" href="#tu-do">Mở tủ đồ</a></div>';
    } else {
      gio.innerHTML = '<ul class="gio-ds">' + phieu.mon.map(function (x, i) {
        var m = tim(x.id), g = giaMon(x), t = tenMon(x); tong += g.t; hoi = hoi || g.hoi;
        return "<li>" + anh(m, 0, "62px") + "<div><b>" + esc(m.name) + "</b><small>" + (t ? esc(t) + "<br>" : "") + "Màu: " + esc(x.mau || "như ảnh") + "</small><small>" + (g.t ? tien(g.t) : "Hỏi Min giá") + '</small></div><button type="button" class="bo" data-bo="' + i + '" aria-label="Bỏ ' + esc(m.name) + ' khỏi phiếu">Bỏ</button></li>';
      }).join("") + '</ul><p class="tam-tinh"><span>Tạm tính tiền may</span><span>' + tien(tong) + (hoi ? " + hỏi Min" : "") + '</span></p><p class="nho">Chưa gồm phí ship. Min xác nhận tổng tiền và tiền cọc khi chốt đơn.</p>';
    }
    veTin(tong, hoi);
    luu();
  }
  function veTin(tong, hoi) {
    var k = phieu.kh, d = ["Chào Min, mình" + (k.ten ? " là " + k.ten + "," : "") + (phieu.mon.length ? " muốn đặt may:" : " muốn nhờ Min tư vấn đồ lụa.")];
    phieu.mon.forEach(function (x, i) {
      var m = tim(x.id), g = giaMon(x), t = tenMon(x);
      d.push(i + 1 + ". " + m.name + (m.note ? " (" + m.note + ")" : "") + (t ? ": " + t : "") + ". Màu: " + (x.mau || "như ảnh") + ". " + (g.t ? tien(g.t) : "Nhờ Min báo giá"));
    });
    if (phieu.mon.length && tong) d.push("Tạm tính: " + tien(tong) + (hoi ? " (còn món chưa có giá)" : "") + ", chưa gồm ship");
    if (!phieu.mon.length && phieu.mau) d.push("Màu mình thích: " + phieu.mau);
    var doi = [["cao", "Cao", " cm"], ["nang", "Nặng", " kg"], ["nguc", "Ngực", ""], ["eo", "Eo", ""], ["mong", "Mông", ""]].filter(function (f) { return k[f[0]]; }).map(function (f) { return f[1] + " " + k[f[0]] + f[2]; });
    if (doi.length) { d.push("", "Số đo: " + doi.join(", ")); var s = timSize(k); if (s.chinh) d.push("Size tham khảo: " + s.chinh); }
    if (k.ngay) d.push("Cần mặc trước: " + k.ngay);
    if (k.ghi) d.push("Ghi chú: " + k.ghi);
    if (phieu.mon.some(function (x) { return tim(x.id).tet; }) && !dangNhan() && luc() >= dong) d.push("Nhờ Min báo giúp mình lịch may gần nhất nhé.");
    tin.value = d.join("\n");
  }
  ["ten", "cao", "nguc", "eo", "mong", "nang", "ngay", "ghi"].forEach(function (n) { if (phieu.kh[n]) form.elements[n].value = phieu.kh[n]; });
  form.addEventListener("input", function (e) {
    phieu.kh[e.target.name] = e.target.value.trim();
    if (oDo[e.target.name]) { oDo[e.target.name].value = e.target.value; veDo(); }
    vePhieu();
  });
  $("#gio").addEventListener("click", function (e) {
    var b = e.target.closest("[data-bo]"); if (!b) return;
    phieu.mon.splice(+b.dataset.bo, 1); vePhieu(); nhan("Đã bỏ khỏi phiếu may");
    ($(".bo") || $("#gio a")).focus({ preventScroll: true });
  });
  $("#xoa-phieu").addEventListener("click", function () {
    phieu = { mon: [], mau: "", kh: {} }; form.reset(); $$("input", $("#do")).forEach(function (i) { i.value = ""; });
    veDo(); vePhieu(); try { localStorage.removeItem(KHOA); } catch (e) { /* bỏ qua */ } nhan("Đã xoá phiếu trên máy này");
  });

  function chep(chu) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(chu).then(function () { return true; }, function () { return chepCu(chu); });
    return Promise.resolve(chepCu(chu));
  }
  function chepCu(chu) {
    var o = document.createElement("textarea"), ok = false; o.value = chu; o.style.cssText = "position:fixed;top:0;opacity:0"; o.readOnly = true;
    document.body.appendChild(o); o.select(); o.setSelectionRange(0, chu.length);
    try { ok = document.execCommand("copy"); } catch (e) { /* bỏ qua */ }
    o.remove(); return ok;
  }
  function chepTin() {
    return chep(tin.value).then(function (ok) {
      if (!ok) { tin.focus(); tin.select(); }
      nhan(ok ? "Đã chép tin nhắn, chị dán vào ô chat là xong" : "Máy chưa cho chép tự động. Chị bấm giữ ô tin nhắn để chép nhé");
      return ok;
    });
  }
  $("#chep").addEventListener("click", chepTin);
  $("#gui-zalo").addEventListener("click", function () { dem("zalo", "_phieu"); chepTin(); window.open(MC.zalo, "_blank", "noopener"); });

  /* ---------- Lời nhắn nhỏ ---------- */
  var oNhan = $("#nhan"), hen;
  function nhan(chu, link) {
    clearTimeout(hen); oNhan.innerHTML = esc(chu) + (link ? '<a href="' + link[0] + '">' + esc(link[1]) + "</a>" : ""); oNhan.classList.add("hien");
    hen = setTimeout(function () { oNhan.classList.remove("hien"); }, 4200);
  }

  /* ---------- Tìm size ---------- */
  var VONG = [["nguc", "Ngực", 1], ["eo", "Eo", 3], ["mong", "Mông", 5]], GH = { nguc: [50, 160], eo: [40, 150], mong: [55, 170] };
  function doc(v) { var n = parseFloat(String(v == null ? "" : v).replace(",", ".")); return isFinite(n) && n > 0 ? n : null; }
  /* Rơi giữa hai size thì lấy size lớn hơn, theo ghi chú của bảng size */
  function bac(n, cot) { for (var i = 0; i < MC.size.length; i++) if (n <= MC.size[i][cot + 1]) return i; return MC.size.length; }
  function timSize(k) {
    var kq = { vong: {}, chinh: "", lon: -1, sai: false, thieu: 0 };
    VONG.forEach(function (v) {
      var n = doc(k[v[0]]); if (n == null) { kq.thieu++; return; }
      if (n < GH[v[0]][0] || n > GH[v[0]][1]) { kq.sai = true; kq.vong[v[0]] = -1; return; }
      var b = bac(n, v[2]); kq.vong[v[0]] = b; kq.lon = Math.max(kq.lon, b);
    });
    if (!kq.sai && !kq.thieu) kq.chinh = kq.lon < MC.size.length ? MC.size[kq.lon][0] : "ngoài bảng size, nhờ Min tư vấn";
    return kq;
  }
  var oDo = {};
  $("#do").innerHTML = VONG.map(function (v) {
    return '<div class="do-dong"><label for="do-' + v[0] + '">' + v[1] + '</label><span></span><input id="do-' + v[0] + '" data-do="' + v[0] + '" type="text" inputmode="decimal" maxlength="5" placeholder="cm" autocomplete="off"><div class="day" aria-hidden="true" data-day="' + v[0] + '">' + MC.size.map(function (s, i) { return '<span style="left:' + (i / 9 * 100).toFixed(3) + '%">' + s[0].replace(/^X(X+)L$/, function (a, x) { return x.length + 1 + "XL"; }) + "</span>"; }).join("") + "<i></i></div></div>";
  }).join("");
  $$("[data-do]").forEach(function (i) {
    oDo[i.dataset.do] = i; if (phieu.kh[i.dataset.do]) i.value = phieu.kh[i.dataset.do];
    i.addEventListener("input", function () { phieu.kh[i.dataset.do] = i.value.trim(); form.elements[i.dataset.do].value = i.value; veDo(); vePhieu(); });
  });
  $("#bang").innerHTML = MC.size.map(function (s) { return '<tr data-size="' + s[0] + '"><th scope="row">' + s[0].replace(/^X(X+)L$/, function (a, x) { return a + " (" + (x.length + 1) + "XL)"; }) + "</th><td>" + [1, 3, 5].map(function (c) { return s[c] ? s[c] + " đến " + s[c + 1] : "đến " + s[c + 1]; }).join("</td><td>") + "</td></tr>"; }).join("");
  function veDo() {
    var k = {}, h = $("#do-ket"); VONG.forEach(function (v) { k[v[0]] = oDo[v[0]].value; });
    var r = timSize(k), n = MC.size.length;
    VONG.forEach(function (v) {
      var day = $('[data-day="' + v[0] + '"]'), b = r.vong[v[0]], kim = $("i", day), x = doc(k[v[0]]);
      $$("span", day).forEach(function (s, i) { s.classList.toggle("trung", i === b); });
      if (b == null || b < 0) { kim.style.left = "0"; kim.style.transform = ""; return; }
      var tu = b < n ? (MC.size[b][v[2]] || MC.size[b][v[2] + 1] - 6) : 0, den = b < n ? MC.size[b][v[2] + 1] : 0;
      var trong = b < n ? Math.min(1, Math.max(0, (x - tu) / (den - tu || 1))) : 1;
      kim.style.left = "calc(" + (Math.min(b + trong, n) / n * 100).toFixed(2) + "% - 2px)"; kim.style.transform = "none";
    });
    $$("#bang tr").forEach(function (t, i) { t.classList.toggle("trung", !r.sai && !r.thieu && i === r.lon); });
    var ten = function (b) { return b < n ? MC.size[b][0] : "trên 5XL"; };
    if (r.sai) h.innerHTML = "<p><b>Chị xem lại số đo giúp Min.</b></p><p>Có một số nằm ngoài khoảng thường gặp. Min dùng đơn vị cm, không phải inch.</p>";
    else if (r.thieu === 3) h.innerHTML = "<p><b>Nhập ba số đo để xem size.</b></p><p>Ví dụ ngực 86, eo 71, mông 96: eo và mông rơi vào L, ngực lại là M. Mặc đồ may sẵn sẽ có một vòng bị rộng hoặc chật.</p>";
    else if (r.thieu) h.innerHTML = "<p><b>Còn thiếu " + r.thieu + " số đo nữa.</b></p><p>" + VONG.filter(function (v) { return r.vong[v[0]] != null; }).map(function (v) { return v[1] + " của chị là size " + ten(r.vong[v[0]]); }).join(". ") + ".</p>";
    else {
      var b = VONG.map(function (v) { return r.vong[v[0]]; }), bang = b[0] === b[1] && b[1] === b[2];
      var loi = r.lon >= n ? "<p>Số đo của chị nằm ngoài bảng size. Chị cứ thêm số đo vào phiếu và nhắn Min để được tư vấn.</p>"
        : bang ? "<p>Cả ba vòng của chị cùng nằm ở size " + ten(b[0]) + ".</p>"
        : "<p>Ngực size " + ten(b[0]) + ", eo size " + ten(b[1]) + ", mông size " + ten(b[2]) + ". Mặc đồ may sẵn, chị phải lấy size " + ten(r.lon) + " rồi chịu rộng ở vòng còn lại. Min may theo đúng từng số đo này.</p>";
      h.innerHTML = "<p>" + (r.lon >= n ? "Kết quả" : "Size tham khảo") + "</p><strong>" + ten(r.lon) + "</strong>" + loi + '<a class="nut nut-dam" href="#phieu">Số đo đã vào phiếu, xem phiếu</a>';
    }
  }

  /* ---------- Bảng màu lụa ---------- */
  var loai = "ruby", mauDang = "", oMau = $("#o-mau"), goc = document.documentElement;
  function sang(hex) { var n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255; }
  function tenMau(l, t) { return t + " (" + MC.silk[l].name + ")"; }
  function maMau(ten) { for (var l in MC.silk) for (var i = 0; i < MC.silk[l].colors.length; i++) if (tenMau(l, MC.silk[l].colors[i][0]) === ten) return MC.silk[l].colors[i][1]; return ""; }
  function chonMau(t) {
    var c = MC.silk[loai].colors.filter(function (x) { return x[0] === t; })[0] || MC.silk[loai].colors[0];
    mauDang = c[0]; goc.style.setProperty("--silk", c[1]); goc.style.setProperty("--tren-lua", sang(c[1]) > 0.58 ? "#2A1619" : "#fff"); $("#tam-lua").classList.toggle("nhat", sang(c[1]) > 0.5); goc.style.setProperty("--bong-lua", sang(c[1]) > 0.58 ? "rgba(255,255,255,.6)" : "rgba(0,0,0,.5)");
    $("#tam-ten").textContent = c[0]; $("#mau-dang").textContent = "Đang xem: " + c[0] + ", " + MC.silk[loai].name;
    $$("button", oMau).forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.ten === c[0]); });
  }
  function veMau(t) {
    var s = MC.silk[loai];
    oMau.innerHTML = s.colors.map(function (c) { var tet = s.tet.indexOf(c[0]) > -1; return '<button type="button" data-ten="' + esc(c[0]) + '" title="' + esc(c[0]) + '" aria-label="' + esc(c[0]) + (tet ? ", gợi ý cho Tết" : "") + '" aria-pressed="false"' + (tet ? ' class="tet"' : "") + ' style="--c:' + c[1] + '"></button>'; }).join("");
    $$("[data-loai]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.loai === loai); });
    chonMau(t);
  }
  oMau.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) chonMau(b.dataset.ten); });
  $$("[data-loai]").forEach(function (b) { b.addEventListener("click", function () { loai = b.dataset.loai; veMau(mauDang); }); });
  $("#dung-mau").addEventListener("click", function () {
    phieu.mau = tenMau(loai, mauDang);
    var n = phieu.mon.length, chua = phieu.mon.filter(function (x) { return !x.mau; });
    chua.forEach(function (x) { x.mau = phieu.mau; });
    vePhieu();
    nhan(chua.length ? "Đã đặt màu " + mauDang + " cho món chưa chọn màu" : n ? "Món thêm sau sẽ dùng màu " + mauDang : "Đã nhớ màu " + mauDang + " cho phiếu may", ["#phieu", "Xem phiếu"]);
  });

  /* ---------- Tấm xem mẫu ---------- */
  var xem = $("#xem"), truoc = null;
  function moMau(id, tuLink) {
    var m = tim(id); if (!m) return false;
    dem("xem", m.id);
    var chon = macDinh(m), nhieu = m.price.length > 1, tam = m.img.length + (m.clip ? 1 : 0);
    var opt = '<option value="">Giữ màu như ảnh</option>' + ["ruby", "tochau"].map(function (l) { return '<optgroup label="' + MC.silk[l].name + '">' + MC.silk[l].colors.map(function (c) { var t = tenMau(l, c[0]); return '<option value="' + esc(t) + '"' + (t === phieu.mau ? " selected" : "") + ">" + esc(c[0]) + "</option>"; }).join("") + "</optgroup>"; }).join("");
    xem.innerHTML = '<button type="button" class="dong" data-dong aria-label="Đóng"></button><div class="xem-khung"><div class="xem-anh" tabindex="0" aria-label="Ảnh của mẫu, vuốt ngang để xem thêm">' +
      m.img.map(function (x, i) { return anh(m, i, "(max-width: 760px) 100vw, 520px", i ? undefined : " "); }).join("") +
      (m.clip ? '<video controls muted loop playsinline preload="none" poster="' + m.img[0] + (haiCo(m.img[0]) ? "-480.webp" : "") + '" src="' + m.clip + '" aria-label="Video mẫu ' + esc(m.name) + '"></video>' : "") + "</div>" +
      (tam > 1 ? '<button type="button" class="xem-lui" data-lat="-1" aria-label="Ảnh trước" disabled></button><button type="button" class="xem-toi" data-lat="1" aria-label="Ảnh sau"></button><span class="xem-so" aria-hidden="true">1/' + tam + "</span>" : "") + "</div>" +
      '<div class="xem-chu"><h2 id="xem-ten">' + esc(m.name) + "</h2>" + (m.note ? "<p>" + esc(m.note) + "</p>" : "") + (m.hook ? '<p class="hook">' + esc(m.hook) + "</p>" : "") +
      '<fieldset class="mon"><legend>' + (nhieu ? "Chị lấy món nào?" : "Giá may theo số đo") + "</legend>" + m.price.map(function (p, i) {
        return "<label>" + '<input type="checkbox" value="' + i + '" data-n="' + esc(p[2] || "") + '"' + (chon[i] ? " checked" : "") + (nhieu ? "" : " hidden") + "><span>" + esc(p[0] || m.name) + "</span><b>" + tien(so(p[1])) + "</b></label>";
      }).join("") + "</fieldset>" +
      (m.cat === "phu-kien" ? "" : '<div class="xem-mau"><label class="o"><span>Màu lụa</span><select id="xem-mau">' + opt + '</select></label><i aria-hidden="true"></i></div>') +
      '<div class="xem-nut"><button type="button" class="nut nut-dam" data-them="' + m.id + '">Thêm vào phiếu may</button><button type="button" class="nut nut-vien-dam" data-hoi="' + m.id + '">Hỏi Min qua Zalo</button></div>' +
      '<ul class="xem-hua">' + (m.tet ? (dangNhan() ? "<li>Nhận đơn đến " + dot.hanChu + "</li><li>" + dot.hang + "</li>" : luc() >= dong ? "<li>Đợt " + dot.so + " đã khoá sổ, Min báo lại lịch may gần nhất</li>" : "") : "<li>Min may 5 đến 7 ngày rồi gửi</li>") +
      "<li>Cọc 200.000đ mỗi sản phẩm</li><li>Hỗ trợ điều chỉnh đồ trong vòng 7 ngày</li></ul><button type=\"button\" class=\"chia\" data-chia=\"" + m.id + "\">Gửi mẫu này cho bạn bè</button></div>";
    if (!nhieu) $$(".mon input", xem).forEach(function (i) { i.style.display = "none"; });
    if (tam > 1) $(".xem-anh", xem).addEventListener("scroll", function () { var n = Math.round(this.scrollLeft / this.clientWidth); $(".xem-so", xem).textContent = n + 1 + "/" + tam; $(".xem-lui", xem).disabled = n < 1; $(".xem-toi", xem).disabled = n > tam - 2; $$("video", this).forEach(function (v) { if (n !== tam - 1) v.pause(); }); }, { passive: true });
    mauO();
    truoc = tuLink ? null : document.activeElement;
    if (!xem.open) { if (xem.showModal) xem.showModal(); else xem.setAttribute("open", ""); }
    document.body.classList.add("khoa"); xem.scrollTop = 0;
    history.replaceState(null, "", "#mau=" + m.id);
    return true;
  }
  function mauO() { var s = $("#xem-mau"); if (!s) return; var c = maMau(s.value); $(".xem-mau", xem).classList.toggle("nhu-anh", !c); $(".xem-mau i", xem).style.setProperty("--c", c || "transparent"); }
  function dongMau() { if (xem.close) xem.close(); else { xem.removeAttribute("open"); sauDong(); } }
  function sauDong() {
    document.body.classList.remove("khoa"); $$("video", xem).forEach(function (v) { v.pause(); });
    if (location.hash.indexOf("#mau=") === 0) history.replaceState(null, "", location.pathname + location.search);
    if (truoc && document.contains(truoc)) truoc.focus({ preventScroll: true });
  }
  xem.addEventListener("close", sauDong);
  xem.addEventListener("change", function (e) {
    if (e.target.id === "xem-mau") return mauO();
    var n = e.target.dataset.n;
    if (n && e.target.checked) $$('.mon input[data-n="' + n + '"]', xem).forEach(function (i) { if (i !== e.target) i.checked = false; });
  });
  xem.addEventListener("click", function (e) {
    if (e.target === xem || e.target.closest("[data-dong]")) return dongMau();
    var l = e.target.closest("[data-lat]"); if (l) { var k = $(".xem-anh", xem); return k.scrollBy({ left: l.dataset.lat * k.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }
    var t = e.target.closest("[data-them]"), c = e.target.closest("[data-chia]"), h = e.target.closest("[data-hoi]");
    if (h) {
      dem("zalo", h.dataset.hoi);
      var hm = tim(h.dataset.hoi), mauHoi = ($("#xem-mau") || {}).value;
      chep("Min ơi, mình muốn hỏi mẫu " + hm.name + (hm.note ? " (" + hm.note + ")" : "") + (mauHoi ? ", màu " + mauHoi : "") + ".\n" + linkMau(hm.id)).then(function (ok) { nhanTrong(ok ? "Đã chép câu hỏi, chị dán vào ô chat Zalo là xong" : "Chị nhắn Min tên mẫu " + hm.name + " qua Zalo nhé"); });
      window.open(MC.zalo, "_blank", "noopener");
    }
    if (t) {
      var chon = $$(".mon input", xem).filter(function (i) { return i.checked; }).map(function (i) { return +i.value; });
      if (!chon.length) return nhanTrong("Chị chọn ít nhất một món nhé");
      phieu.mon.push({ id: t.dataset.them, chon: chon, mau: ($("#xem-mau") || {}).value || "" });
      var ten = tim(t.dataset.them).name; vePhieu(); dongMau();
      $$("[data-dem]").forEach(function (d) { d.classList.remove("nay"); void d.offsetWidth; d.classList.add("nay"); });
      nhan("Đã thêm " + ten, ["#phieu", "Xem phiếu"]);
    }
    if (c) {
      var link = linkMau(c.dataset.chia), nd = { title: "Min Charie", text: tim(c.dataset.chia).name + ", lụa may đo Min Charie", url: link };
      if (navigator.share && matchMedia("(pointer: coarse)").matches) navigator.share(nd).catch(function () { /* khách bấm huỷ */ });
      else chep(link).then(function (ok) { nhanTrong(ok ? "Đã chép đường link của mẫu" : link); });
    }
  });
  /* Trong tấm xem mẫu, lời nhắn hiện ngay trên nút vì hộp thoại che phần còn lại */
  function nhanTrong(chu) { var p = $("#nhan-trong", xem); if (!p) { p = document.createElement("p"); p.id = "nhan-trong"; p.setAttribute("role", "status"); p.style.cssText = "font-weight:600;color:var(--man);overflow-wrap:anywhere"; $(".xem-nut", xem).appendChild(p); } p.textContent = chu; }
  document.addEventListener("click", function (e) { var b = e.target.closest("[data-mau]"); if (b) moMau(b.dataset.mau); });
  /* Mẫu đã có trang xem trước riêng thì gửi link đó, để Zalo, Facebook, Threads hiện đúng ảnh và tên mẫu */
  function linkMau(id) { var g = location.protocol === "file:" ? MC.link : location.origin + location.pathname.replace(/index\.html$/, ""); return g + ((window.MC_CHIA || []).indexOf(id) > -1 ? "m/" + id + "/" : "#mau=" + id); }
  function theoLink() { var h = location.hash.match(/^#mau=([\w-]+)/); if (h && !moMau(h[1], true)) location.hash = "#xuan-thanh"; }
  addEventListener("hashchange", theoLink);

  /* ---------- Mục lục điện thoại, thước dây theo cuộn, mục đang xem ---------- */
  var moMuc = $("#mo-muc"), muc = $("#muc");
  function datMuc(o) { moMuc.setAttribute("aria-expanded", o); muc.classList.toggle("mo", o); }
  moMuc.addEventListener("click", function () { datMuc(moMuc.getAttribute("aria-expanded") !== "true"); });
  muc.addEventListener("click", function (e) { if (e.target.closest("a")) datMuc(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && muc.classList.contains("mo")) { datMuc(false); moMuc.focus(); } });
  document.addEventListener("click", function (e) { if (muc.classList.contains("mo") && !e.target.closest("#dau")) datMuc(false); });
  var thuoc = $("#thuoc"), cho = false;
  function cuon() { cho = false; var h = goc.scrollHeight - innerHeight; thuoc.style.transform = "translateX(" + (Math.min(1, h > 0 ? scrollY / h : 0) * 100 - 100).toFixed(2) + "%)"; }
  addEventListener("scroll", function () { if (!cho) { cho = true; requestAnimationFrame(cuon); } }, { passive: true });
  addEventListener("resize", function () { cuon(); nutRay(); });

  /* ---------- Vẽ lần đầu ---------- */
  veDot(); veRay(); veLo(false); veTu(); veDo(); vePhieu(); veMau("Đỏ Rượu"); cuon();
  setInterval(function () { veDot(); if (veRay()) { veLo(false); if (!xem.open) veTu(true); } }, 30000);

  if ("IntersectionObserver" in window) {
    var link = {}; $$("a", muc).forEach(function (a) { link[a.getAttribute("href").slice(1)] = a; });
    var theoMuc = new IntersectionObserver(function (ds) { ds.forEach(function (d) { var a = link[d.target.id]; if (!a) return; if (d.isIntersecting) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); }); }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(link).forEach(function (id) { theoMuc.observe(document.getElementById(id)); });

    /* Hiện dần: chỉ áp cho phần còn ở dưới màn hình */
    if (!itDong.matches) {
      var hienDan = new IntersectionObserver(function (ds) { ds.forEach(function (d) { if (d.isIntersecting) { d.target.classList.add("thay"); hienDan.unobserve(d.target); } }); }, { rootMargin: "0px 0px 12% 0px" });
      $$(".xt-dau, .ray, .noi-lo-luoi > *, .tua-hang, .loc, .mau-chon > h2, .chat-lua h2, .chat-ds, .buoc li, .hua, .so-do-luoi > *, .to-dau, .hoi-dap-luoi > *").forEach(function (e) { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add("hien-dan"); hienDan.observe(e); } });
      $$(".buoc li").forEach(function (e, i) { e.style.transitionDelay = i * 60 + "ms"; });
    }

    /* Video: chỉ tải và chạy khi nhìn thấy, có nút dừng, tôn trọng chế độ tiết kiệm */
    var tietKiem = navigator.connection && navigator.connection.saveData;
    var phim = new IntersectionObserver(function (ds) { ds.forEach(function (d) {
      var v = $("video", d.target), n = $(".phim-nut", d.target); n.hidden = false;
      if (!d.isIntersecting) { v.pause(); return; }
      if (d.target.dataset.dung) return;
      if (!v.src) v.src = v.dataset.src;
      var p = v.play(); if (p) p.catch(function () { d.target.dataset.dung = "1"; nutPhim(d.target); });
    }); }, { threshold: 0.35 });
    var nutPhim = function (f) { var n = $(".phim-nut", f), d = !!f.dataset.dung; n.classList.toggle("dung", d); n.setAttribute("aria-label", d ? "Phát video" : "Dừng video"); };
    var batPhim = function () { $$("[data-phim]").forEach(function (f) {
      if (itDong.matches || tietKiem) f.dataset.dung = "1";
      nutPhim(f); phim.observe(f);
      $(".phim-nut", f).addEventListener("click", function () {
        var v = $("video", f);
        if (f.dataset.dung) { delete f.dataset.dung; if (!v.src) v.src = v.dataset.src; v.play(); } else { f.dataset.dung = "1"; v.pause(); }
        nutPhim(f);
      });
    }); };
    if (document.readyState === "complete") batPhim(); else addEventListener("load", batPhim);
  }
  theoLink();
})();
