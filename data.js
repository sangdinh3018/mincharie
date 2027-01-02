/* MIN CHARIE: toàn bộ dữ liệu của trang nằm ở đây. Sửa tên, giá, ngày rồi lưu là trang tự cập nhật.
   - price: mỗi dòng là một món, ["tên món", "giá"]. Giá để "" thì trang ghi "Hỏi Min".
     Hai món chỉ chọn một (ví dụ chân váy 1 lớp hoặc 2 lớp) thì thêm chữ nhóm giống nhau ở cuối.
   - open: giờ ra mắt của mẫu. Trước giờ đó trang chỉ hiện "hẹn 21:00", tới giờ tự mở.
   - an: true là mẫu đang ẩn, trang không hiện.
   - Trang điều hành cũng ghi vào file này (nút Sửa ở tab Website). Sửa tay thì lấy bản mới nhất về trước.
   - Muốn xem trước cả 7 mẫu: thêm ?xem=het vào cuối đường link. */
window.MC = {
  zalo: "https://zalo.me/0919842193",
  link: "https://sangdinh3018.github.io/mincharie/",

  /* Các đợt may Tết, xếp theo ngày. Hết đợt trước trang tự chuyển sang đợt sau; thêm đợt mới thì thêm một dòng.
     hang: câu nói với khách về ngày nhận hoặc gửi hàng của đợt đó. */
  dot: [
    { ten: "Xuân Thảnh đợt 1", so: 1, mo: "2026-12-20T00:00:00+07:00", dong: "2026-12-28T00:00:00+07:00",
      hanChu: "24:00 ngày 27/12", hang: "Chị nhận hàng dự kiến từ 03/01 đến 10/01/2027" },
    { ten: "Xuân Thảnh đợt 2", so: 2, mo: "2026-12-28T00:00:00+07:00", dong: "2027-01-07T00:00:00+07:00",
      hanChu: "24:00 ngày 06/01", hang: "Min gửi hàng trước ngày 17/01/2027" }
  ],

  /* 7 mẫu Xuân Thảnh, theo bảng giá Quỳnh chốt ngày 18/12/2026. */
  xt: [
    { id: "yen-chi", so: 1, cat: "dao-pho", name: "Yên Chi", note: "Set lụa chéo vai ( có thể mặc 2 kiểu chéo 2 bên vai) cùng chân váy ngắn mix tà chéo (chân váy dài ngắn tùy chọn)", hook: "Yên Chi một thoáng nghiêng vai, Đỏ như xuân thắm, ngỡ ai Tết về.", open: "2026-12-20T21:00:00+07:00", img: ["assets/up/yen-chi-20261230000445-1.webp", "assets/up/yen-chi-20261230000445-2.webp", "assets/up/yen-chi-20261230000445-3.webp"], price: [["Áo", "430.000"], ["Chân váy", "380.000"]] },
    { id: "ruou-xuan", so: 2, cat: "dam", name: "Rượu Xuân", note: "Đầm V cổ đổ, tay bồng, eo xếp nếp, đuôi cá, kèm tà choàng", hook: "\"Rượu xuân chưa nhấp đã say, Đỏ nghiêng vạt lụa, vương tay áo bồng.\"", open: "2026-12-23T07:13:00+07:00", img: ["assets/xt/2-a", "assets/xt/2-b", "assets/up/ruou-xuan-20261230001318-1.webp"], clip: "assets/clip/hero.mp4", price: [["", "830.000"]] },
    { id: "nau-tram", so: 3, cat: "set-do", name: "Nâu Trầm", note: "Set lụa - áo nâu cổ bẻ tay chum, chân váy đuôi cá nhẹ", hook: "Giữa ngày Tết thắm muôn màu, Em mang một sắc trầm nâu, dịu dàng.", open: "2026-12-22T21:00:00+07:00", img: ["assets/xt/3-a", "assets/xt/3-b", "assets/up/nau-tram-20261230001616-1.webp"], price: [["Áo", "430.000"], ["Chân váy", "425.000"]] },
    { id: "nut-duyen", so: 4, cat: "dam", name: "Nút Duyên", note: "Đầm lụa cổ yếm đổ nếp, xoắn eo, đuôi cá", hook: "Xuân về thắt một nút duyên, Ngang eo lụa giữ nét hiền cho nhau.", open: "2026-12-23T21:00:00+07:00", img: ["assets/up/nut-duyen-20261230001806-1.webp", "assets/up/nut-duyen-20261230001806-2.webp", "assets/up/nut-duyen-20261230001806-3.webp", "assets/up/nut-duyen-20261230001806-4.webp", "assets/up/nut-duyen-20261230001806-5.webp", "assets/up/nut-duyen-20261230001806-6.webp"], clip: "assets/clip/4.mp4", price: [["", "750.000"]] },
    { id: "loc-biec", so: 5, cat: "dam", name: "Lộc Biếc", note: "Đầm lụa lệch xoắn vai, tay hến, đuôi cá", hook: "\"Đầu năm hái lộc trên cành, Em mang lộc biếc dệt thành đầm xuân.\"", open: "2026-12-24T21:00:00+07:00", img: ["assets/up/loc-biec-20261230002401-1.webp", "assets/up/loc-biec-20261230002401-2.webp", "assets/up/loc-biec-20261230002401-3.webp"], price: [["", "880.000"]] },
    { id: "canh-en", so: 6, cat: "set-do", name: "Cánh Én", note: "Áo đen 2 cổ: cổ đổ trước hoặc cổ thuyền sau, tay cánh tiên, chân váy đuôi cá", hook: "Én về chao cánh gọi xuân, Đậu trên tay áo, bâng khuâng chẳng rời", open: "2026-12-25T21:00:00+07:00", img: ["assets/xt/6-b", "assets/up/canh-en-20261230011456-1.webp", "assets/up/canh-en-20261230011456-2.webp", "assets/up/canh-en-20261230011456-3.webp"], clip: "assets/clip/6.mp4", price: [["Áo Cánh Én", "390.000"], ["Chân váy Tiên Cá đuôicá nhẹ 1 lớp", "425.000", "váy"], ["Chân váy Tiên Cá đuôicá nhẹ 2 lớp", "475.000", "váy"]] },
    { id: "may-som", so: 7, cat: "set-do", name: "Mây Sớm", note: "Set sơ mi lụa be nhấn đường gân( có thể bỏ đường gân), chân váy bí chun gấu", hook: "Sớm xuân mây ghé hiên nhà, Vương lên áo lụa, la đà bước em.", open: "2026-12-26T21:00:00+07:00", img: ["assets/xt/7-a", "assets/xt/7-b", "assets/up/may-som-20261230012113-1.webp", "assets/up/may-som-20261230012113-2.webp"], clip: "assets/clip/7.mp4", price: [["Sơ mi", "480.000"], ["Chân váy", "450.000"]] }
  ],

  cats: [["ao-dai", "Áo dài du xuân"], ["dam", "Đầm đi tiệc"], ["set-do", "Set đi làm"], ["dao-pho", "Dạo phố"], ["mac-nha", "Mặc nhà"], ["phu-kien", "Phụ kiện"]],

  /* Tủ đồ, theo "Min Charie - Catalog.pdf". Bảy mẫu Xuân Thảnh ở trên tự vào tủ khi tới giờ ra mắt. */
  items: [
    /* Áo dài du xuân */
    { id: "p18", cat: "ao-dai", name: "Áo dài Xuân Kiều", note: "Áo dài Nha Xá - 4 tà", hook: "Xuân sang, Kiều bước bên hoa, Áo dài vạt lụa thướt tha nắng vàng.", open: "2026-12-30T08:37:00+07:00", img: ["assets/up/ao-dai-xuan-kieu-20261230013555-1.webp", "assets/up/ao-dai-xuan-kieu-20261230013555-2.webp", "assets/up/ao-dai-xuan-kieu-20261230013555-3.webp", "assets/up/ao-dai-xuan-kieu-20261230013555-4.webp", "assets/up/ao-dai-xuan-kieu-20270101001441-1.jpg", "assets/up/ao-dai-xuan-kieu-20270101001441-2.jpg", "assets/up/ao-dai-xuan-kieu-20270101001441-3.jpg", "assets/up/ao-dai-xuan-kieu-20270101001441-4.jpg"], price: [["Áo", "1.900.000"], ["Quần", "650.000"]] },
    { id: "p19", cat: "ao-dai", name: "Áo dài Hoa Xuân 4 tà", note: "Áo dài Ren Hoa", hook: "Một tà áo lụa, một chiều nắng trong Hoa Xuân thêu dệt ước mong Năm mới an yên, ấm nồng mọi nhà", img: ["assets/up/ao-dai-hoa-xuan-4-ta-20270101003011-1.jpg", "assets/up/ao-dai-hoa-xuan-4-ta-20270101003011-2.jpg", "assets/up/ao-dai-hoa-xuan-4-ta-20270101003011-3.jpg", "assets/up/ao-dai-hoa-xuan-4-ta-20270101003011-4.jpg", "assets/up/ao-dai-hoa-xuan-4-ta-20270101003011-5.jpg"], price: [["Áo dài", "999.000"], ["Quần áo dài", "399.000"]] },
    { id: "p20", cat: "ao-dai", name: "Áo dài Yếm Ngọc", note: "Áo dài Yếm hở lưng", hook: "Yếm Ngọc buông nhẹ bờ vai Lưng trần khẽ hé nắng mai dịu dàng", img: ["assets/p/20-a.webp", "assets/p/20-b.webp", "assets/up/ao-dai-yem-ngoc-20270101172638-1.jpg", "assets/up/ao-dai-yem-ngoc-20270101172638-2.jpg", "assets/up/ao-dai-yem-ngoc-20270101172638-3.jpg"], price: [["", "790.000"]] },

    /* Đầm đi tiệc */
    { id: "p25", cat: "dam", name: "Đầm Dạ Nguyệt", note: "Đầm 2 dây, có mút ngực, hở lưng", hook: "Dạ Nguyệt lụa mướt ngà ngà, Lưng trần dây mảnh, trăng xa ngẩn nhìn", img: ["assets/up/dam-da-nguyet-20270101173129-1.jpg", "assets/up/dam-da-nguyet-20270101173129-2.jpg", "assets/up/dam-da-nguyet-20270101173129-3.jpg", "assets/up/dam-da-nguyet-20270101173129-4.jpg", "assets/up/dam-da-nguyet-20270101173129-5.jpg"], price: [["", "750.000"]] },
    { id: "p26", cat: "dam", name: "Đầm Yếm Ngọc", note: "Đầm Yếm hở lưng", hook: "Đầm Yếm Ngọc trắng tinh khôi Lưng trần khẽ hé, rạng ngời sắc xuân", img: ["assets/up/dam-yem-ngoc-20270101173428-1.jpg", "assets/up/dam-yem-ngoc-20270101173428-2.jpg", "assets/up/dam-yem-ngoc-20270101173428-3.jpg"], price: [["", "750.000"]] },
    { id: "p27", cat: "dam", name: "Đầm Hoàng Hôn", note: "Đầm 2 dây hở lưng Camel", hook: "Hoàng Hôn lụa óng sắc cam Lưng trần dây mảnh, nắng làm say ai", img: ["assets/up/dam-hoang-hon-20270101173736-1.jpg", "assets/up/dam-hoang-hon-20270101173736-2.jpg", "assets/up/dam-hoang-hon-20270101173736-3.jpg", "assets/up/dam-hoang-hon-20270101173736-4.jpg"], price: [["", "680.000"]] },
    { id: "p28", cat: "dam", name: "Đầm Bạch Liên", note: "Đầm cổ sâu có thể chỉnh cao hơn, hở lưng có thể cao hơn chút", hook: "Sen trắng đâu chỉ trong đầm Bạch Liên một dáng, ngàn năm say lòng", img: ["assets/up/dam-bach-lien-20270101174231-1.jpg", "assets/up/dam-bach-lien-20270101174231-2.jpg", "assets/up/dam-bach-lien-20270101174231-3.jpg", "assets/up/dam-bach-lien-20270101174231-4.jpg", "assets/up/dam-bach-lien-20270101174231-5.jpg", "assets/up/dam-bach-lien-20270101174231-6.jpg"], price: [["", "750.000"]] },
    { id: "p29", cat: "dam", name: "Đầm Nắng Mai", note: "Đầm cổ V, đuôi cá", hook: "Nắng Mai vàng óng lụa mềm Cổ sâu buộc nhẹ, một đêm nhớ hoài", img: ["assets/p/29-a.webp", "assets/p/29-b.webp", "assets/up/dam-nang-mai-20270101174434-1.jpg", "assets/up/dam-nang-mai-20270101174434-2.jpg", "assets/up/dam-nang-mai-20270101174434-3.jpg"], price: [["", "750.000"]] },
    { id: "p30", cat: "dam", name: "Đầm Sương Lam", note: "Đầm cổ đổ tay dài, lưng kín", hook: "Sương Lam lụa biếc như mây Cổ đổ mềm mại, ngất ngây bao người", img: ["assets/p/30-a.webp", "assets/up/dam-suong-lam-20270101174738-1.jpg", "assets/up/dam-suong-lam-20270101174738-2.jpg", "assets/up/dam-suong-lam-20270101174738-3.jpg", "assets/up/dam-suong-lam-20270101174738-4.jpg", "assets/up/dam-suong-lam-20270101174738-5.jpg"], price: [["", "750.000"]] },
    { id: "p31", cat: "dam", name: "Đầm Dạ khúc", note: "Đầm nhún tròn ngực ôm vừa", hook: "Dạ Khúc lụa óng xanh đêm Nút xoắn nơi ngực, dáng mềm lả lơi", img: ["assets/up/dam-da-khuc-20270101175006-1.jpg", "assets/up/dam-da-khuc-20270101175006-2.jpg", "assets/up/dam-da-khuc-20270101175006-3.jpg", "assets/up/dam-da-khuc-20270101175006-4.jpg", "assets/up/dam-da-khuc-20270101175006-5.jpg", "assets/up/dam-da-khuc-20270101175006-6.jpg"], price: [["", "780.000"]] },
    { id: "p32", cat: "dam", name: "Đầm Hạc Thanh", note: "Đầm cổ đổ xoắn vai 1 bên, đuôi cá, nịnh dáng", hook: "Hạc Thanh lụa trắng kiêu sa Cổ đổ xoắn nhẹ, mượt mà bờ vai", img: ["assets/up/dam-hac-thanh-20270101175313-1.jpg", "assets/up/dam-hac-thanh-20270101175313-2.jpg", "assets/up/dam-hac-thanh-20270101175313-3.jpg", "assets/up/dam-hac-thanh-20270101175313-4.jpg", "assets/up/dam-hac-thanh-20270101175313-5.jpg"], price: [["", "780.000"]] },
    { id: "p33", cat: "dam", name: "Đầm Thu Vân", note: "Đầm 2 dây cổ đổ phom A hoặc đuôi cá nhẹ", hook: "Thu Vân lụa óng mượt mà Hai dây cổ đổ, thướt tha dáng hình", img: ["assets/p/33-a.webp", "assets/p/33-b.webp", "assets/up/dam-thu-van-20270101175616-1.jpg", "assets/up/dam-thu-van-20270101175616-2.jpg", "assets/up/dam-thu-van-20270101175616-3.jpg", "assets/up/dam-thu-van-20270101175616-4.jpg"], price: [["", "720.000"]] },
    { id: "p34", cat: "dam", name: "Đầm Sương Mai", note: "Đầm 2 dây đuôi cá basic cổ V / cổ U/ tùy chọn", hook: "Sương Mai lụa biếc dịu dàng Hai dây buông mảnh, nhẹ nhàng dáng xuân", img: ["assets/up/dam-suong-mai-20270101180536-1.jpg", "assets/up/dam-suong-mai-20270101180536-2.jpg", "assets/up/dam-suong-mai-20270101180536-3.jpg", "assets/up/dam-suong-mai-20270101180536-4.jpg", "assets/up/dam-suong-mai-20270101180536-5.jpg", "assets/up/dam-suong-mai-20270101180536-6.jpg", "assets/up/dam-suong-mai-20270101180536-7.jpg"], price: [["", "700.000"]] },
    { id: "p35", cat: "dam", name: "Đầm 2 dây basic xẻ tà", note: "cổ V / cổ U", an: true, img: ["assets/p/35-a.webp", "assets/p/35-b.webp"], price: [["", "700.000"]] },
    { id: "p36", cat: "dam", name: "Đầm Hẹn Ước", note: "Đầm tay hến buộc nơ", hook: "Hẹn Ước thắt nút đôi ta Nơ mềm khẽ buộc, thiết tha cả đời", img: ["assets/up/dam-hen-uoc-20270101180901-1.jpg", "assets/up/dam-hen-uoc-20270101180901-2.jpg", "assets/up/dam-hen-uoc-20270101180901-3.jpg", "assets/up/dam-hen-uoc-20270101180901-4.jpg", "assets/up/dam-hen-uoc-20270101180901-5.jpg", "assets/up/dam-hen-uoc-20270101180901-6.jpg", "assets/up/dam-hen-uoc-20270101180901-7.jpg"], price: [["", "750.000"]] },
    { id: "p37", cat: "dam", name: "Đầm tay hến cổ M2", note: "", an: true, img: ["assets/p/37-a.webp", "assets/p/37-b.webp"], price: [["", "680.000"]] },
    { id: "p38", cat: "dam", name: "Đầm tay hến cổ M3", note: "", an: true, img: ["assets/p/38-a.webp", "assets/p/38-b.webp"], price: [["", "680.000"]] },
    { id: "p39", cat: "dam", name: "Đầm Nhã Vy", note: "Đầm tay hến đuôi cá, cổ V/ cổ U", hook: "Nhã Vy tay hến mong manh Dáng ôm lụa mướt, ai đành quên em", img: ["assets/up/dam-nha-vy-20270101181349-1.jpg", "assets/up/dam-nha-vy-20270101181349-2.jpg", "assets/up/dam-nha-vy-20270101181349-3.jpg", "assets/up/dam-nha-vy-20270101181349-4.jpg", "assets/up/dam-nha-vy-20270101181349-5.jpg", "assets/up/dam-nha-vy-20270101181349-6.jpg", "assets/up/dam-nha-vy-20270101181502-1.jpg", "assets/up/dam-nha-vy-20270101181502-2.jpg"], price: [["", "700.000"]] },
    { id: "p40", cat: "dam", name: "Đầm Chồi Xuân", note: "Đầm khoét nách mẫu cổ vuông, phom ôm đuôi cá", hook: "Chồi Xuân xanh mướt dáng ai Khoét nách cổ rộng, bờ vai gọi mời", img: ["assets/up/dam-choi-xuan-20270101181828-1.jpg", "assets/up/dam-choi-xuan-20270101181828-2.jpg", "assets/up/dam-choi-xuan-20270101181828-3.jpg", "assets/up/dam-choi-xuan-20270101181828-4.jpg", "assets/up/dam-choi-xuan-20270101181828-5.jpg"], price: [["", "700.000"]] },
    { id: "p41", cat: "dam", name: "Đầm Thong Dong", note: "Đầm 2 dây suông, cổ có thể thay đổi tùy ý", hook: "Thong Dong lụa óng màu rêu Hai dây suông nhẹ, gió chiều lả lơi", img: ["assets/p/41-a.webp", "assets/p/41-b.webp", "assets/up/dam-thong-dong-20270101182056-1.jpg", "assets/up/dam-thong-dong-20270101182056-2.jpg"], price: [["", "650.000"]] },
    { id: "p42", cat: "dam", name: "Đầm 2 dây ôm vừa", note: "", an: true, img: ["assets/p/42-a.webp", "assets/p/42-b.webp"], price: [["", ""]] },
    { id: "p43", cat: "dam", name: "Đầm Khói Sương", note: "Đầm xoắn lưng, rộng vừa phải", hook: "Khói Sương suông nhẹ mơ màng Lưng xoắn khẽ hở, ai mang nhớ về", img: ["assets/up/dam-khoi-suong-20270101182855-1.jpg", "assets/up/dam-khoi-suong-20270101182855-2.jpg"], price: [["", "680.000"]] },
    { id: "p44", cat: "dam", name: "Đầm Thạch Anh", note: "Đầm khoét nách phom ôm vừa phải, cổ đáp", hook: "Thạch Anh tím biếc lung linh Ôm eo khoét nách, dáng hình kiêu sa", img: ["assets/up/dam-thach-anh-20270101183535-1.jpg", "assets/up/dam-thach-anh-20270101183535-2.jpg", "assets/up/dam-thach-anh-20270101183535-3.jpg", "assets/up/dam-thach-anh-20270101183535-4.jpg"], price: [["", "700.000"]] },

    /* Set đi làm */
    { id: "p48", cat: "set-do", name: "Set Thanh Nhã", note: "", hook: "Sáng mai phố thị vội vàng Thanh Nhã một set, nhẹ nhàng bước đi", img: ["assets/up/set-thanh-nha-20270101184159-1.jpg", "assets/up/set-thanh-nha-20270101184159-2.jpg", "assets/up/set-thanh-nha-20270101184159-3.jpg"], price: [["Sơ mi suông Thanh Nhã", "450.000"], ["Quần suông cạp rời Thanh Nhã", "430.000"]] },
    { id: "p49", cat: "set-do", name: "Set Nguyệt Quang", note: "", hook: "Trăng rơi xuống áo em rồi Nguyệt Quang một bước, cả đời người say", img: ["assets/up/set-nguyet-quang-20270101185035-1.jpg", "assets/up/set-nguyet-quang-20270101185035-2.jpg", "assets/up/set-nguyet-quang-20270101185035-3.jpg", "assets/up/set-nguyet-quang-20270101185035-4.jpg", "assets/up/set-nguyet-quang-20270101185035-5.jpg", "assets/up/set-nguyet-quang-20270101185035-6.jpg"], price: [["Áo Nơ Vương", "380.000"], ["Chân váy Tiên Cá đuôi cá nhẹ", "425.000"]] },
    { id: "p50", cat: "set-do", name: "Set Xuân Son", note: "", hook: "Xuân Son đỏ thắm môi son Váy trắng nơ cổ, vẹn tròn năm nay", img: ["assets/up/set-xuan-son-20270101185427-1.jpg", "assets/up/set-xuan-son-20270101185427-2.jpg", "assets/up/set-xuan-son-20270101185427-3.jpg", "assets/up/set-xuan-son-20270101185427-4.jpg", "assets/up/set-xuan-son-20270101185427-5.jpg"], price: [["Áo Nơ Vương", "380.000"], ["Chân váy Vũ Khúc xòe ít", "425.000"]] },
    { id: "p51", cat: "set-do", name: "Se Duyên", note: "", hook: "Se Duyên dây buộc nhẹ nhàng Ba nơ thắt khẽ, lỡ làng tim ai", img: ["assets/up/se-duyen-20270101190035-1.jpg", "assets/up/se-duyen-20270101190035-2.jpg", "assets/up/se-duyen-20270101190035-3.jpg", "assets/up/se-duyen-20270101190035-4.jpg", "assets/up/se-duyen-20270101190035-5.jpg", "assets/up/se-duyen-20270101190035-6.jpg"], price: [["Áo Se Duyên", "430.000"], ["Chân váy Vũ Khúc xòe nhiều", "425.000"], ["Quần suông cạp rời Thanh Nhã", "430.000"]] },
    { id: "p52", cat: "set-do", name: "Áo buộc nơ và chân váy chấm bi", note: "", an: true, img: ["assets/p/52-a.webp", "assets/p/52-b.webp"], price: [["Áo buộc nơ", "430.000"], ["Chân váy đuôi cá chấm bi", "425.000"]] },
    { id: "p54", cat: "set-do", name: "Phố Chiều", note: "", hook: "Phố Chiều lụa xám dịu êm Áo suông quần rộng, bên thềm gió bay", img: ["assets/p/54-b.webp", "assets/up/pho-chieu-20270101190403-1.jpg", "assets/up/pho-chieu-20270101190403-2.jpg", "assets/up/pho-chieu-20270101190403-3.jpg"], price: [["Áo suông cộc tay Phố Chiều", "350.000"], ["Quần suông cạp liền Thanh Nhã", "430.000"]] },
    { id: "p55", cat: "set-do", name: "Nắng Sớm", note: "", hook: "Nắng Sớm rơi nhẹ bên thềm Tay cộc váy ngắn, dịu mềm bước chân", img: ["assets/up/nang-som-20270101190840-1.jpg", "assets/up/nang-som-20270101190840-2.jpg", "assets/up/nang-som-20270101190840-3.jpg", "assets/up/nang-som-20270101190840-4.jpg", "assets/up/nang-som-20270101190840-5.jpg", "assets/up/nang-som-20270101190840-6.jpg"], price: [["Áo suông cộc tay Phố Chiều", "350.000"], ["Chân váy ngắn Sải bước thẳng canh lót quần", "350.000"]] },
    { id: "p56", cat: "set-do", name: "Mây Hồng", note: "", hook: "Mây Hồng bồng bềnh tay xinh Váy trắng ngắn nhẹ, dáng xinh ngọt ngào", img: ["assets/up/may-hong-20270101191340-1.jpg", "assets/up/may-hong-20270101191340-2.jpg", "assets/up/may-hong-20270101191340-3.jpg"], price: [["Áo Mây Hồng - áo eo tay chuông", "390.000"], ["Chân váy ngắn Sải Bước thẳng canh", "350.000"]] },
    { id: "p57", cat: "set-do", name: "Áo tay hến M1", note: "", an: true, img: ["assets/p/57-a.webp", "assets/p/57-b.webp"], price: [["Áo tay hến M1", "390.000"], ["Chân váy đuôi cá 1L", "425.000"]] },
    { id: "p58", cat: "set-do", name: "Thủy Tiên", note: "", hook: "Thủy Tiên xanh biếc như mơ Áo khoét váy cá, ngẩn ngơ bao người", img: ["assets/up/thuy-tien-20270101195514-1.jpg", "assets/up/thuy-tien-20270101195514-2.jpg", "assets/up/thuy-tien-20270101195514-3.jpg"], price: [["Áo khoét nách Thủy Tiên m1", "295.000"], ["Chân váy Tiên cá đuôi cá nhẹ", "425.000"]] },
    { id: "p59", cat: "set-do", name: "Sơ mi Trúc Lá", note: "Sơ mi suông cổ nhọn, măng sec tay to", hook: "Trúc Lá cổ nhọn thanh tao Sơ mi lụa mướt, dáng nào cũng xinh", img: ["assets/p/59-a.webp", "assets/p/59-b.webp", "assets/up/so-mi-truc-la-20270101200034-1.jpg", "assets/up/so-mi-truc-la-20270101200034-2.jpg", "assets/up/so-mi-truc-la-20270101200034-3.jpg", "assets/up/so-mi-truc-la-20270101200034-4.jpg", "assets/up/so-mi-truc-la-20270101200034-5.jpg"], price: [["", "450.000"]] },
    { id: "p60", cat: "set-do", name: "Quần Tự Tại", note: "Quần suông chun mềm", hook: "Tự Tại quần lụa thênh thang Lưng chun êm ái, nhẹ nhàng bước đi", img: ["assets/up/quan-tu-tai-20270101200728-1.jpg", "assets/up/quan-tu-tai-20270101200728-2.jpg", "assets/up/quan-tu-tai-20270101200728-3.jpg"], price: [["Quần Tự Tại", "399.000"], ["Sơ mi Thanh Nhã", "450.000"]] },

    /* Dạo phố */
    { id: "p63", cat: "dao-pho", name: "Hạ Vy", note: "Áo yếm tết cổ, kín lưng, quần suông chun mềm", hook: "Hạ Vy áo trắng nhẹ tênh Cổ tết dây mảnh, chông chênh nắng chiều", img: ["assets/p/63-b.webp", "assets/up/ao-yem-ha-vy-20270101202640-1.jpg"], price: [["Áo yếm Hạ Vy", "350.000"], ["Quần Tự Tại", "399.000"]] },
    { id: "p64", cat: "dao-pho", name: "Ngân Hà", note: "", img: ["assets/up/ao-sol-20270101202954-1.jpg", "assets/up/ao-sol-20270101202954-2.jpg", "assets/up/ao-sol-20270101202954-3.jpg"], price: [["Áo Dạ Khúc", "380.000"], ["Chân váy ngắn Sải Bước canh thẳng", "350.000"]] },
    { id: "p65", cat: "dao-pho", name: "Nắng Hạ", note: "", hook: "Nắng Hạ vàng nhạt dịu dàng Áo khoét quần rộng, nhẹ nhàng dạo chơi", img: ["assets/up/nang-ha-20270101203936-1.jpg", "assets/up/nang-ha-20270101203936-2.jpg", "assets/up/nang-ha-20270101203936-3.jpg", "assets/up/nang-ha-20270101203936-4.jpg"], price: [["Áo Thủy Tiên m2", "295.000"], ["Quần Thanh Nhã cạp liền", "430.000"]] },
    { id: "p66", cat: "dao-pho", name: "Thư Thái", note: "", hook: "Thư Thái áo lụa quần chun Lụa mềm êm ái, ung dung cả ngày", img: ["assets/up/thu-thai-20270101204524-1.jpg", "assets/up/thu-thai-20270101204524-2.jpg", "assets/up/thu-thai-20270101204524-3.jpg", "assets/up/thu-thai-20270101204524-4.jpg", "assets/up/thu-thai-20270101204524-5.jpg", "assets/up/thu-thai-20270101204524-6.jpg", "assets/up/thu-thai-20270101204524-7.jpg", "assets/up/thu-thai-20270101204524-8.jpg"], price: [["Áo Thủy Tiên m1 nhún eo", "295.000"], ["Quần Tự Tại chun gấu", "399.000"]] },
    { id: "p67", cat: "dao-pho", name: "Áo hai dây Dải Lụa các mẫu", note: "", hook: "Dải Lụa muôn kiểu hai dây Mỗi màu một dáng, nhẹ bay dáng người", img: ["assets/up/ao-hai-day-cac-mau-20270102003743-1.jpg", "assets/up/ao-hai-day-cac-mau-20270102003743-2.jpg", "assets/up/ao-hai-day-dai-lua-cac-mau-20270102033333-1.jpg", "assets/up/ao-hai-day-dai-lua-cac-mau-20270102033333-2.jpg"], price: [["", "350.000"]] },
    { id: "p68", cat: "dao-pho", name: "Áo Thủy Tiên m1", note: "", img: ["assets/up/ao-khoet-nach-m1-20270102004134-1.jpg", "assets/up/ao-khoet-nach-m1-20270102004134-2.jpg", "assets/up/ao-khoet-nach-m1-20270102004134-3.jpg", "assets/up/ao-khoet-nach-m1-20270102004134-4.jpg", "assets/up/ao-khoet-nach-m1-20270102004134-5.jpg", "assets/up/ao-khoet-nach-m1-20270102004134-6.jpg"], price: [["", "295.000"]] },

    /* Mặc nhà */
    { id: "p70", cat: "mac-nha", name: "Bộ mặc nhà 2 dây", note: "", img: ["assets/p/70-a.webp", "assets/p/70-b.webp", "assets/up/bo-mac-nha-2-day-20270102004244-1.jpg", "assets/up/bo-mac-nha-2-day-20270102004244-2.jpg", "assets/up/bo-mac-nha-2-day-20270102004244-3.jpg", "assets/up/bo-mac-nha-2-day-20270102004244-4.jpg"], price: [["Áo", "220.000"], ["Quần", "190.000"]] },
    { id: "p71", cat: "mac-nha", name: "Bộ mặc nhà cổ đổ", note: "", img: ["assets/p/71-a.webp", "assets/p/71-b.webp", "assets/up/bo-mac-nha-co-do-20270101204938-1.jpg", "assets/up/bo-mac-nha-co-do-20270101204938-2.jpg"], price: [["Áo 2 dây cổ đổ", "350.000"], ["Quần sooc váy", "290.000", "quần"], ["Quần Thanh Nhã cạp liền", "430.000", "quần"]] },
    { id: "p72", cat: "mac-nha", name: "Bộ mặc nhà sát nách", note: "", img: ["assets/p/72-a.webp", "assets/p/72-b.webp", "assets/up/bo-mac-nha-sat-nach-20270102004340-1.jpg"], price: [["Áo Thủy Tiên", "295.000"], ["Quần sooc", "190.000"]] },
    { id: "p73", cat: "mac-nha", name: "Bộ mặc nhà 2 dây", note: "", img: ["assets/p/73-a.webp", "assets/p/73-b.webp", "assets/up/bo-mac-nha-2-day-20270102004418-1.jpg"], price: [["Áo", "220.000"], ["Quần sooc", "190.000"]] },
    { id: "p74", cat: "mac-nha", name: "Bộ mặc nhà sát nách", note: "có mặt sau", img: ["assets/p/74-a.webp", "assets/p/74-b.webp", "assets/up/bo-mac-nha-sat-nach-20270102004507-1.jpg", "assets/up/bo-mac-nha-sat-nach-20270102004507-2.jpg", "assets/up/bo-mac-nha-sat-nach-20270102004507-3.jpg", "assets/up/bo-mac-nha-sat-nach-20270102004507-4.jpg"], price: [["Áo", "295.000"], ["Quần", "190.000"]] },

    /* Phụ kiện */
    { id: "p76", cat: "phu-kien", name: "Dây buộc tóc loại to", note: "", img: ["assets/p/76-a.webp","assets/p/76-b.webp"], price: [["", "50.000"]] },
    { id: "p77", cat: "phu-kien", name: "Dây buộc tóc", note: "", img: ["assets/p/77-a.webp","assets/p/77-b.webp"], price: [["", "38.000"]] }
  ],

  /* Nỗi lo hay gặp và mẫu hợp. pick: id của mẫu, trang lấy 3 mẫu đầu tiên đã ra mắt. */
  lo: [
    { q: "Sợ lộ bụng dưới", a: "Chị ưu tiên kiểu có nếp xoắn hoặc xếp ở eo, hoặc dáng suông thả nhẹ, lụa sẽ bớt bám vào bụng. Khi gửi số đo, chị ghi thêm một dòng để Min chừa eo cho dễ thở.", pick: ["nut-duyen", "ruou-xuan", "nau-tram", "p43", "p41"] },
    { q: "Ngại bắp tay to", a: "Tay bồng, tay hến và tay dài cho bắp tay khoảng trống, không bó sát. Chị đo thêm vòng bắp tay rồi ghi vào phiếu, Min may theo.", pick: ["canh-en", "ruou-xuan", "nau-tram", "p37", "p30"] },
    { q: "Vừa eo lại chật hông", a: "Đây là lúc nên may đo: mỗi vòng của chị có thể rơi vào một size khác nhau. Chị nhập ba số đo ở phần tìm size để thấy ngay mình lệch ở đâu.", pick: ["p50", "p49", "p57"], go: ["#so-do", "Tìm size của chị"] },
    { q: "Lụa trông như đồ ngủ", a: "Chọn kiểu có cổ, có khuy hoặc phối áo với chân váy, quần suông thì bộ lụa ra dáng đi làm, đi tiệc hẳn. Phần chất liệu bên dưới có video quay cận để chị xem lụa thật.", pick: ["may-som", "nau-tram", "p48", "p51", "p60"], go: ["#chat-lua", "Xem lụa quay cận"] },
    { q: "May online sợ không vừa", a: "Chị gửi chiều cao và số đo ba vòng, Min tư vấn trước khi may. Nhận đồ rồi mà chưa vừa ý, Min hỗ trợ điều chỉnh trong vòng 7 ngày.", pick: [], go: ["#so-do", "Xem cách đo"] }
  ],

  /* Bảng size chính thức: số đo cơ thể (cm), [size, ngực từ, ngực đến, eo từ, eo đến, mông từ, mông đến]. */
  size: [
    ["XS", 0, 80, 0, 62, 0, 86], ["S", 81, 84, 63, 66, 87, 90], ["M", 85, 88, 67, 70, 91, 94], ["L", 89, 92, 71, 74, 95, 98],
    ["XL", 93, 96, 75, 78, 99, 102], ["XXL", 97, 100, 79, 82, 103, 106], ["XXXL", 101, 104, 83, 86, 107, 110],
    ["4XL", 105, 108, 87, 88, 111, 114], ["5XL", 109, 112, 89, 92, 115, 118]
  ],

  /* Màu trên màn hình là màu ước lượng theo tên. tet: màu Min gợi ý cho dịp Tết. */
  silk: {
    ruby: { name: "Lụa Ruby", tet: ["Đỏ Rượu","Đỏ Classic","Be Kem","Trắng Sữa","Xanh Navy","Xanh Cốm Non","Hồng Khói","Đen"],
      photos: ["assets/fab-ruby-10.webp","assets/fab-ruby-11.webp","assets/fab-ruby-12.webp","assets/fab-ruby-13.webp","assets/fab-ruby-14.webp","assets/fab-ruby-15.webp"],
      colors: [
        ["Đỏ Classic", "#A3162A"], ["Đỏ Rượu", "#5E1A24"], ["Hồng Phấn", "#E9B9C0"], ["Hồng Khói", "#C8A2A6"],
        ["Hồng Nâu", "#A5706B"], ["Nâu Sữa", "#B08E74"], ["Nâu Choco", "#4A2F25"], ["Nâu Dark", "#3E2A22"],
        ["Vàng", "#E3C15A"], ["Be Kem", "#E6D6BF"], ["Trắng Sữa", "#F3EEE2"], ["Trắng Tinh", "#F7F5F0"],
        ["Xanh Cốm Non", "#C3CF8A"], ["Xanh Matcha", "#8F9A5B"], ["Rêu", "#5E6B3F"], ["Xanh Bạc Hà", "#A8D5C2"],
        ["Xanh Mint", "#B4DCCB"], ["Xanh Baby", "#B3CFE8"], ["Xanh Royal", "#2F4FA0"], ["Xanh Navy", "#1F2A4A"],
        ["Tím", "#7A4F9A"], ["Bạc", "#C9C6C0"], ["Xám Trầm", "#6F6C69"], ["Đen", "#151414"]
      ] },
    tochau: { name: "Lụa Tô Châu", tet: ["Đỏ Vang","Đỏ Nhung","Be Kem","Xanh Navy","Xanh Cốm"],
      photos: ["assets/fab-tochau-11.webp","assets/fab-tochau-12.webp","assets/fab-tochau-13.webp","assets/fab-tochau-14.webp","assets/fab-tochau-15.webp","assets/fab-tochau-16.webp"],
      colors: [
        ["Cam Đất", "#B5562E"], ["Đỏ Vang", "#6E1F2A"], ["Đỏ Nhung", "#8E1B2B"], ["Nâu Cacao", "#5A3A2C"],
        ["Nâu Khô", "#7A5A45"], ["Cafe Sữa", "#A9876A"], ["Nâu Nude", "#C49A84"], ["Hồng Tro", "#C9A3A0"],
        ["Kem Ánh Vàng", "#EAD9B0"], ["Kem Vàng", "#EFDCA8"], ["Be Kem", "#E6D6BF"], ["Trắng Tinh", "#F7F5F0"],
        ["Vàng Mơ", "#E8B96A"], ["Xanh Cốm", "#B5C27A"], ["Xanh Matcha", "#8F9A5B"], ["Xanh Ô-liu", "#6B6B3A"],
        ["Xanh Ngọc", "#4F9A8F"], ["Xanh Pastel", "#A9CFD0"], ["Baby Blue", "#A9C6E0"], ["Xanh Classic", "#3B6E9E"],
        ["Xanh Royal", "#2F4FA0"], ["Xanh Navy", "#1F2A4A"], ["Ánh Bạc", "#C9C6C0"], ["Xám Trầm", "#6F6C69"]
      ] }
  }
};
