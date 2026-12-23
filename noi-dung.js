/* ============================================================
   NỘI DUNG TRANG WEB. Muốn sửa chữ, chỉ cần sửa file này.
   - ten:   tên hiện dưới khung video
   - loai:  thể loại
   - khach: tên khách hàng (để trống "" thì không hiện)
   - link:  link bản đầy đủ trên TikTok, YouTube... (để trống "" thì không hiện)
   - cy:    vị trí cắt khung theo chiều dọc, 0% là trên cùng, 100% là dưới cùng
   - dang:  dáng khung: the, tron, nhong, vom, xien, luc, bat, ngu, meo, hoa
   ============================================================ */
window.NOI_DUNG = {
  // số điện thoại để trống "" thì không hiện trên trang
  lienHe: { dienThoai: "", email: "quocdung111285@gmail.com" },

  linhVuc: [
    { ma: "food", ten: "Món ăn & review", moTa: "Nhà hàng, quán ăn, food tour", showreel: 10.5, video: [
      { file: "food-1", ten: "Bánh mì sốt bơ trứng", loai: "Review quán", khach: "", link: "", dang: "the" },
      { file: "food-3", ten: "Tôm hùm sốt", loai: "Nhà hàng", khach: "", link: "", dang: "the" },
      { file: "food-2", ten: "Buffet nướng", loai: "Review quán", khach: "", link: "", dang: "tron", cy: "55%" },
      { file: "food-4", ten: "Cơm niêu", loai: "Nhà hàng", khach: "", link: "", dang: "nhong" },
      { file: "food-5", ten: "Món Thái", loai: "Food tour", khach: "", link: "", dang: "nhong" },
    ]},
    { ma: "beauty", ten: "Cưới & làm đẹp", moTa: "Makeup, cưới, thời trang, quà tặng", showreel: 19, video: [
      { file: "beauty-3", ten: "Hoa giấy Huế", loai: "Quà tặng", khach: "", link: "", dang: "tron", cy: "62%" },
      { file: "beauty-2", ten: "Chụp cưới ngoại cảnh", loai: "Cưới", khach: "", link: "", dang: "nhong" },
      { file: "beauty-1", ten: "Layout cô dâu", loai: "Makeup cưới", khach: "", link: "", dang: "vom", to: 1.3 },
      { file: "beauty-4", ten: "Váy thiết kế", loai: "Thời trang", khach: "", link: "", dang: "nhong" },
      { file: "beauty-5", ten: "Cách đánh má hồng", loai: "Hướng dẫn makeup", khach: "", link: "", dang: "tron", cy: "45%" },
    ]},
    { ma: "power", ten: "Gym & nhà máy", moTa: "Phòng tập, sản xuất, công nghiệp", showreel: 27.6, video: [
      { file: "power-1", ten: "Gym, kickboxing, group X", loai: "Phòng tập", khach: "", link: "", dang: "xien" },
      { file: "power-3", ten: "Nhà máy thép cuộn", loai: "Sản xuất", khach: "", link: "", dang: "xien" },
      { file: "power-2", ten: "Tập tạ giảm mỡ", loai: "Huấn luyện viên", khach: "", link: "", dang: "xien" },
      { file: "power-4", ten: "Ống hút giấy", loai: "Sản xuất", khach: "", link: "", dang: "xien" },
      { file: "power-5", ten: "Xưởng nước mắm", loai: "Sản xuất", khach: "", link: "", dang: "xien" },
    ]},
    { ma: "calm", ten: "Homestay & cà phê", moTa: "Không gian, phóng sự, đời sống", showreel: 35.9, video: [
      { file: "calm-3", ten: "Không gian quán cà phê", loai: "Cà phê", khach: "", link: "", dang: "nhong" },
      { file: "calm-1", ten: "Hẹn hò tại gia", loai: "Homestay", khach: "", link: "", dang: "vom", to: 1.3 },
      { file: "calm-4", ten: "Nghệ nhân đan lát Ninh Bình", loai: "Phóng sự", khach: "", link: "", dang: "tron", cy: "28%" },
      { file: "calm-2", ten: "24 giờ staycation", loai: "Homestay", khach: "", link: "", dang: "vom" },
      { file: "calm-5", ten: "Một ngày ở làng nghề", loai: "Phóng sự", khach: "", link: "", dang: "nhong" },
    ]},
    { ma: "play", ten: "Motion & thú cưng", moTa: "Motion graphic, quảng cáo, thú cưng", showreel: 46.9, video: [
      { file: "play-1", ten: "Khai trương ở Hạ Long", loai: "Motion graphic", khach: "", link: "", dang: "the", nghieng: -5 },
      { file: "play-2", ten: "Mèo tam thể", loai: "Quảng cáo thú cưng", khach: "", link: "", dang: "meo", cy: "45%" },
      { file: "play-3", ten: "Menu mùa đông", loai: "Motion graphic", khach: "", link: "", dang: "the", nghieng: 3 },
      { file: "play-4", ten: "Mèo lông ngắn", loai: "Quảng cáo thú cưng", khach: "", link: "", dang: "meo", cy: "48%" },
      { file: "play-5", ten: "Mini game chọn món", loai: "Motion graphic", khach: "", link: "", dang: "the", nghieng: 5 },
    ]},
    { ma: "edu", ten: "Giáo dục", moTa: "Luyện thi, du học, chuyện học viên", showreel: 54.9, video: [
      { file: "edu-1", ten: "Chuyện học viên", loai: "Phỏng vấn", khach: "", link: "", dang: "luc", cy: "62%" },
      { file: "edu-2", ten: "Tư vấn du học", loai: "Talking head", khach: "", link: "", dang: "tron", cy: "42%" },
      { file: "edu-3", ten: "Luyện thi môn Sinh", loai: "Talking head", khach: "", link: "", dang: "ngu", cy: "50%" },
      { file: "edu-4", ten: "Luyện thi lớp 6", loai: "Giới thiệu khoá học", khach: "", link: "", dang: "bat", cy: "30%" },
    ]},
    { ma: "biz", ten: "Y tế & doanh nghiệp", moTa: "Phòng khám, nội thất, đào tạo, công nghệ", showreel: 58.1, video: [
      { file: "biz-1", ten: "Điều trị mụn", loai: "Phòng khám da liễu", khach: "", link: "", dang: "nhong" },
      { file: "biz-2", ten: "Collagen dưới da", loai: "Phòng khám da liễu", khach: "", link: "", dang: "nhong" },
      { file: "biz-3", ten: "Website doanh nghiệp", loai: "Công nghệ", khach: "", link: "", dang: "the" },
      { file: "biz-4", ten: "Nội thất gỗ", loai: "Video YouTube", khach: "", link: "", dang: "the", ngang: true },
      { file: "biz-5", ten: "Huấn luyện an toàn lao động", loai: "Đào tạo", khach: "", link: "", dang: "the", ngang: true },
    ]},
    { ma: "epic", ten: "Du lịch & sự kiện", moTa: "Flycam, recap, lễ hội", showreel: 64.5, video: [
      { file: "epic-1", ten: "Vịnh Hạ Long", loai: "Flycam", khach: "", link: "", dang: "nhong" },
      { file: "epic-4", ten: "Recap 2026", loai: "Recap sự kiện", khach: "", link: "", dang: "the", ngang: true },
      { file: "epic-2", ten: "Một cuối tuần ở vùng cao", loai: "Du lịch trải nghiệm", khach: "", link: "", dang: "nhong" },
      { file: "epic-3", ten: "Xe du lịch", loai: "Motion graphic", khach: "", link: "", dang: "tron", vuong: true },
    ]},
  ],

  /* các phần trong showreel: [giây bắt đầu, tên, màu nền, icon] */
  phan: [
    [10.5, "Món ăn & review", "food", "egg"], [19, "Cưới & làm đẹp", "beauty", "heart"], [27.6, "Gym & nhà máy", "power", "dumb"],
    [35.9, "Homestay & cà phê", "calm", "cup"], [46.9, "Motion & thú cưng", "play", "paw"], [54.9, "Giáo dục", "edu", "pi"],
    [58.1, "Y tế", "med", "cross"], [61.3, "Doanh nghiệp", "biz", "case"], [64.5, "Du lịch & sự kiện", "epic", "plane"],
  ],
};
