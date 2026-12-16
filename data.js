/* Min Charie: dữ liệu sản phẩm và bảng màu, lấy từ "Min Charie - Catalog.pdf".
   Sửa giá hoặc tên ở đây là trang tự cập nhật.
   img: số trang trong catalog (ảnh nằm ở assets/p/<trang>-a.webp và -b.webp).
   price: mỗi dòng là một món, [tên món, giá]. Giá để trống "" thì trang ghi "Hỏi Min". */
window.MC = {
  chapters: [
    { id: "ao-dai", name: "Áo dài", cover: "assets/cover-aodai.webp",
      intro: "Rạng rỡ du xuân và ghi dấu trong mọi dịp trọng đại cùng áo dài lụa MinCharie, may đo chuẩn xác theo số đo riêng để khéo léo tôn lên vẻ đẹp nền nã, kiêu sa của nàng.",
      items: [
        { name: "Áo dài Xuân Kiều", note: "cam gạch", img: 18, price: [["Áo", "999.000"], ["Quần", "400.000"]] },
        { name: "Áo dài Xuân Kiều", note: "vàng", img: 19, price: [["Áo", "999.000"], ["Quần", "400.000"]] },
        { name: "Áo dài lụa trơn", note: "", img: 20, price: [["", "750.000"]] }
      ] },
    { id: "dam", name: "Đầm", cover: "assets/cover-dam.webp",
      intro: "Tỏa sáng trong mọi bữa tiệc cùng đồ lụa cao cấp MinCharie, được may đo vừa vặn để tôn vinh trọn vẹn nét thanh lịch, kiêu kỳ và quyến rũ của riêng nàng.",
      items: [
        { name: "Đầm Đài Các", img: 22, price: [["", "750.000"]] },
        { name: "Đầm Trang Nhã", img: 23, price: [["", "780.000"]] },
        { name: "Đầm Diên Hy", img: 24, price: [["", "780.000"]] },
        { name: "Đầm 2 dây mút ngực", img: 25, price: [["", "750.000"]] },
        { name: "Đầm yếm / Áo dài yếm", img: 26, price: [["", "750.000"]] },
        { name: "Đầm Camel", img: 27, price: [["", "680.000"]] },
        { name: "Đầm Amy", img: 28, price: [["", "750.000"]] },
        { name: "Đầm Mơ", img: 29, price: [["", "750.000"]] },
        { name: "Đầm cổ đổ tay dài mẫu 2", img: 30, price: [["", "750.000"]] },
        { name: "Đầm Sol", img: 31, price: [["", "780.000"]] },
        { name: "Đầm Min", img: 32, price: [["", "780.000"]] },
        { name: "Đầm 2 dây cổ đổ", note: "phom A hoặc đuôi cá nhẹ", img: 33, price: [["", "720.000"]] },
        { name: "Đầm 2 dây basic", note: "cổ V / cổ U", img: 34, price: [["", "700.000"]] },
        { name: "Đầm 2 dây basic xẻ tà", note: "cổ V / cổ U", img: 35, price: [["", "700.000"]] },
        { name: "Đầm tay hến buộc nơ", img: 36, price: [["", "750.000"]] },
        { name: "Đầm tay hến cổ M2", img: 37, price: [["", "680.000"]] },
        { name: "Đầm tay hến cổ M3", img: 38, price: [["", "680.000"]] },
        { name: "Đầm tay hến cổ M1", img: 39, price: [["", "680.000"]] },
        { name: "Đầm khoét nách M1", img: 40, price: [["", "700.000"]] },
        { name: "Đầm 2 dây suông", img: 41, price: [["", "680.000"]] },
        { name: "Đầm 2 dây ôm vừa", img: 42, price: [["", ""]] },
        { name: "Đầm khoét nách suông M2", img: 43, price: [["", "680.000"]] },
        { name: "Đầm khoét nách ôm M1", img: 44, price: [["", "700.000"]] }
      ] },
    { id: "set-do", name: "Set đồ", cover: "assets/cover-set.webp",
      intro: "Nâng tầm phong thái công sở. May đo hoàn hảo theo vóc dáng, khéo léo khắc họa nét sang trọng, tinh tế và mang lại cảm giác êm mềm tự tin suốt ngày dài.",
      items: [
        { name: "Set Nhã Uyển", img: 46, price: [["Sơ mi gân basic", "480.000"], ["Sơ mi gân premium", "550.000"], ["Chân váy bí", "450.000"]] },
        { name: "Set Thanh Tú", img: 47, price: [["Sơ mi tay xếp", "430.000"], ["Chân váy đuôi cá 1L", "425.000"]] },
        { name: "Sơ mi suông và quần suông", img: 48, price: [["Áo sơ mi suông", "480.000"], ["Quần suông mẫu 2", "430.000"]] },
        { name: "Áo nơ cổ và chân váy đuôi cá", img: 49, price: [["Áo nơ cổ", "380.000"], ["Chân váy đuôi cá", "425.000"]] },
        { name: "Áo nơ cổ và chân váy A xéo canh", img: 50, price: [["Áo nơ cổ", "380.000"], ["Chân váy A xéo canh M1", "425.000"]] },
        { name: "Áo buộc nơ và chân váy A xéo canh", img: 51, price: [["Áo buộc nơ", "420.000"], ["Chân váy A xéo canh M2", "425.000"]] },
        { name: "Áo buộc nơ và chân váy chấm bi", img: 52, price: [["Áo buộc nơ", "420.000"], ["Chân váy đuôi cá chấm bi", "425.000"]] },
        { name: "Áo eo tay xòe ngắn", img: 53, price: [["Áo eo tay xòe ngắn", "390.000"], ["Chân váy đuôi cá 1L", "425.000"]] },
        { name: "Áo suông và quần suông", img: 54, price: [["Áo suông", "350.000"], ["Quần suông M1", "430.000"]] },
        { name: "Áo eo tay chuông", note: "trắng", img: 55, price: [["Áo eo tay chuông", "390.000"], ["Chân váy ngắn M1", "350.000"]] },
        { name: "Áo eo tay chuông", note: "hồng", img: 56, price: [["Áo eo tay chuông", "390.000"], ["Chân váy ngắn M1", "350.000"]] },
        { name: "Áo tay hến M1", img: 57, price: [["Áo tay hến M1", "390.000"], ["Chân váy đuôi cá 1L", "425.000"]] },
        { name: "Áo khoét nách và chân váy", img: 58, price: [["Áo khoét nách M1", "295.000"], ["Chân váy đuôi cá 1L", "425.000"]] },
        { name: "Áo sơ mi cổ nhọn", img: 59, price: [["", "430.000"]] },
        { name: "Quần suông chun", img: 60, price: [["", "410.000"]] }
      ] },
    { id: "dao-pho", name: "Dạo phố", cover: "assets/cover-dapho.webp",
      intro: "Thả dáng xuống phố thật thảnh thơi cùng MinCharie, may đo vừa vặn cho riêng nàng, nhẹ nhàng, thướt tha và tràn đầy vẻ tự nhiên quyến rũ.",
      items: [
        { name: "Set Yên Chi", img: 62, price: [["Cả set", "800.000"], ["Áo", "430.000"], ["Chân váy", "390.000"]] },
        { name: "Áo yếm tết cổ", img: 63, price: [["Áo yếm tết cổ", "350.000"], ["Quần suông M1", "430.000"]] },
        { name: "Áo Sol", img: 64, price: [["Áo Sol", "380.000"], ["Chân váy ngắn M1", "350.000"]] },
        { name: "Áo khoét nách M2", img: 65, price: [["", "295.000"]] },
        { name: "Bộ áo quần dạo phố", img: 66, price: [["Áo", "295.000"], ["Quần", "399.000"]] },
        { name: "Áo hai dây", img: 67, price: [["", "350.000"]] },
        { name: "Áo khoét nách M1", img: 68, price: [["", "295.000"]] }
      ] },
    { id: "mac-nha", name: "Mặc nhà", cover: "assets/cover-macnha.webp",
      intro: "Yêu thương bản thân ngay tại nhà cùng lụa cao cấp MinCharie, được may đo êm mềm theo vóc dáng, vỗ về làn da và mang lại cảm giác thư thái, dịu dàng trọn vẹn.",
      items: [
        { name: "Bộ mặc nhà 2 dây", note: "xanh cốm", img: 70, price: [["Áo", "220.000"], ["Quần", "190.000"]] },
        { name: "Bộ mặc nhà cổ đổ", img: 71, price: [["Áo", "350.000"], ["Quần ngắn", "280.000"], ["Quần dài", "430.000"]] },
        { name: "Bộ mặc nhà sát nách", note: "hồng", img: 72, price: [["Áo", "295.000"], ["Quần", "190.000"]] },
        { name: "Bộ mặc nhà 2 dây", note: "vàng be", img: 73, price: [["Áo", "220.000"], ["Quần", "190.000"]] },
        { name: "Bộ mặc nhà sát nách", note: "có mặt sau", img: 74, price: [["Áo", "295.000"], ["Quần", "190.000"]] }
      ] },
    { id: "phu-kien", name: "Phụ kiện", cover: "assets/cover-phukien.webp",
      intro: "Điểm xuyết nét dịu dàng cùng phụ kiện lụa cao cấp MinCharie, mềm mại, tinh tế, vừa là điểm nhấn sang trọng, vừa chăm sóc nàng từ những chi tiết nhỏ nhất.",
      items: [
        { name: "Dây buộc tóc loại to", img: 76, price: [["", "50.000"]] },
        { name: "Dây buộc tóc", img: 77, price: [["", "38.000"]] }
      ] }
  ],

  /* Màu hiển thị là màu ước lượng theo tên, chỉ để tham khảo. */
  silk: {
    tochau: {
      name: "Lụa Tô Châu", photos: [11, 12, 13, 14, 15, 16], prefix: "assets/fab-tochau-",
      colors: [
        ["Cam Đất", "#B5562E"], ["Đỏ Vang", "#6E1F2A"], ["Đỏ Nhung", "#8E1B2B"], ["Nâu Cacao", "#5A3A2C"],
        ["Nâu Khô", "#7A5A45"], ["Cafe Sữa", "#A9876A"], ["Nâu Nude", "#C49A84"], ["Hồng Tro", "#C9A3A0"],
        ["Kem Ánh Vàng", "#EAD9B0"], ["Kem Vàng", "#EFDCA8"], ["Be Kem", "#E6D6BF"], ["Trắng Tinh", "#F7F5F0"],
        ["Vàng Mơ", "#E8B96A"], ["Xanh Cốm", "#B5C27A"], ["Xanh Matcha", "#8F9A5B"], ["Xanh Ô-liu", "#6B6B3A"],
        ["Xanh Ngọc", "#4F9A8F"], ["Xanh Pastel", "#A9CFD0"], ["Baby Blue", "#A9C6E0"], ["Xanh Classic", "#3B6E9E"],
        ["Xanh Royal", "#2F4FA0"], ["Xanh Navy", "#1F2A4A"], ["Ánh Bạc", "#C9C6C0"], ["Xám Trầm", "#6F6C69"]
      ] },
    ruby: {
      name: "Lụa Ruby", photos: [10, 11, 12, 13, 14, 15], prefix: "assets/fab-ruby-",
      colors: [
        ["Đỏ Classic", "#A3162A"], ["Đỏ Rượu", "#5E1A24"], ["Hồng Phấn", "#E9B9C0"], ["Hồng Khói", "#C8A2A6"],
        ["Hồng Nâu", "#A5706B"], ["Nâu Sữa", "#B08E74"], ["Nâu Choco", "#4A2F25"], ["Nâu Dark", "#3E2A22"],
        ["Vàng", "#E3C15A"], ["Be Kem", "#E6D6BF"], ["Trắng Sữa", "#F3EEE2"], ["Trắng Tinh", "#F7F5F0"],
        ["Xanh Cốm Non", "#C3CF8A"], ["Xanh Matcha", "#8F9A5B"], ["Rêu", "#5E6B3F"], ["Xanh Bạc Hà", "#A8D5C2"],
        ["Xanh Mint", "#B4DCCB"], ["Xanh Baby", "#B3CFE8"], ["Xanh Royal", "#2F4FA0"], ["Xanh Navy", "#1F2A4A"],
        ["Tím", "#7A4F9A"], ["Bạc", "#C9C6C0"], ["Xám Trầm", "#6F6C69"], ["Đen", "#151414"]
      ] }
  }
};
