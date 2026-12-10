// 16 chủ đề – 81 bài (Toán 3, Kết nối tri thức với cuộc sống – KNTT).
// Tập 1: Chủ đề 1–7 (Bài 1–44) | Tập 2: Chủ đề 8–16 (Bài 45–81).
// `kind` chọn dạng bài sinh tự động (xem lib/generate.js và lib/grade3Vol1.js).
const L = (no, title, kind) => ({ no, title, kind })

export const TOPICS = [
  // ===== TẬP 1: CHỦ ĐỀ 1–7 (BÀI 1–44) =====
  { no: 1, vol: 1, title: 'Ôn tập và bổ sung', lessons: [
    L(1, 'Ôn tập các số đến 1 000', 'g3_num1000'),
    L(2, 'Ôn tập phép cộng, phép trừ trong phạm vi 1 000', 'g3_addsub1000'),
    L(3, 'Tìm thành phần trong phép cộng, phép trừ', 'g3_find_addsub'),
    L(4, 'Ôn tập bảng nhân 2; 5, bảng chia 2; 5', 'g3_muldiv_2_5'),
    L(5, 'Bảng nhân 3, bảng chia 3', 'g3_muldiv_3'),
    L(6, 'Bảng nhân 4, bảng chia 4', 'g3_muldiv_4'),
    L(7, 'Ôn tập hình học và đo lường', 'g3_geo_meas_rev'),
    L(8, 'Luyện tập chung', 'g3_muldiv_0_1'),
  ] },
  { no: 2, vol: 1, title: 'Bảng nhân, bảng chia', lessons: [
    L(9, 'Bảng nhân 6, bảng chia 6', 'g3_muldiv_6'),
    L(10, 'Bảng nhân 7, bảng chia 7', 'g3_muldiv_7'),
    L(11, 'Bảng nhân 8, bảng chia 8', 'g3_muldiv_8'),
    L(12, 'Bảng nhân 9, bảng chia 9', 'g3_muldiv_9'),
    L(13, 'Tìm thành phần trong phép nhân, phép chia', 'g3_find_muldiv'),
    L(14, 'Một phần mấy', 'g3_fraction'),
    L(15, 'Luyện tập chung', 'g3_ch2_rev'),
  ] },
  { no: 3, vol: 1, title: 'Làm quen với hình phẳng, hình khối', lessons: [
    L(16, 'Điểm ở giữa, trung điểm của đoạn thẳng', 'g3_midpoint'),
    L(17, 'Hình tròn. Tâm, bán kính, đường kính của hình tròn', 'g3_circle'),
    L(18, 'Góc, góc vuông, góc không vuông', 'g3_angle'),
    L(19, 'Hình tam giác, hình tứ giác. Hình chữ nhật, hình vuông', 'g3_poly_rect'),
    L(20, 'Thực hành vẽ góc vuông, vẽ đường tròn, hình vuông, hình chữ nhật và vẽ trang trí', 'g3_draw_geo'),
    L(21, 'Khối lập phương, khối hộp chữ nhật', 'g3_solid3d'),
    L(22, 'Luyện tập chung', 'g3_ch3_rev'),
  ] },
  { no: 4, vol: 1, title: 'Phép nhân, phép chia trong phạm vi 100', lessons: [
    L(23, 'Nhân số có hai chữ số với số có một chữ số', 'g3_mul2x1'),
    L(24, 'Gấp một số lên một số lần', 'g3_times'),
    L(25, 'Phép chia hết, phép chia có dư', 'g3_div_rem'),
    L(26, 'Chia số có hai chữ số cho số có một chữ số', 'g3_div2x1'),
    L(27, 'Giảm một số đi một số lần', 'g3_reduce'),
    L(28, 'Bài toán giải bằng hai bước tính', 'g3_word2step'),
    L(29, 'Luyện tập chung', 'g3_ch4_rev'),
  ] },
  { no: 5, vol: 1, title: 'Một số đơn vị đo độ dài, khối lượng, dung tích, nhiệt độ', lessons: [
    L(30, 'Mi-li-mét', 'g3_mm'),
    L(31, 'Gam', 'g3_gram'),
    L(32, 'Mi-li-lít', 'g3_ml'),
    L(33, 'Nhiệt độ. Đơn vị đo nhiệt độ', 'g3_temp'),
    L(34, 'Thực hành và trải nghiệm với các đơn vị mi-li-mét, gam, mi-li-lít, độ C', 'g3_meas_exp'),
    L(35, 'Luyện tập chung', 'g3_ch5_rev'),
  ] },
  { no: 6, vol: 1, title: 'Phép nhân, phép chia trong phạm vi 1 000', lessons: [
    L(36, 'Nhân số có ba chữ số với số có một chữ số', 'g3_mul3x1'),
    L(37, 'Chia số có ba chữ số cho số có một chữ số', 'g3_div3x1'),
    L(38, 'Biểu thức số. Tính giá trị của biểu thức số', 'g3_expr'),
    L(39, 'So sánh số lớn gấp mấy lần số bé', 'g3_ratio'),
    L(40, 'Luyện tập chung', 'g3_ch6_rev'),
  ] },
  { no: 7, vol: 1, title: 'Ôn tập học kì 1', lessons: [
    L(41, 'Ôn tập phép nhân, phép chia trong phạm vi 100, 1 000', 'g3_hk1_muldiv'),
    L(42, 'Ôn tập biểu thức số', 'g3_hk1_expr'),
    L(43, 'Ôn tập hình học và đo lường', 'g3_hk1_geomeas'),
    L(44, 'Ôn tập chung', 'g3_hk1_all'),
  ] },

  // ===== TẬP 2: CHỦ ĐỀ 8–16 (BÀI 45–81) =====
  { no: 8, vol: 2, title: 'Các số đến 10 000', lessons: [
    L(45, 'Các số có bốn chữ số. Số 10 000', 'g3v2_num10k'),
    L(46, 'So sánh các số trong phạm vi 10 000', 'g3v2_cmp10k'),
    L(47, 'Làm quen với chữ số La Mã', 'g3v2_roman'),
    L(48, 'Làm tròn số đến hàng chục, hàng trăm', 'g3v2_round10_100'),
    L(49, 'Luyện tập chung', 'g3v2_ch8_rev'),
  ] },
  { no: 9, vol: 2, title: 'Chu vi, diện tích một số hình phẳng', lessons: [
    L(50, 'Chu vi hình tam giác, hình tứ giác, hình chữ nhật, hình vuông', 'g3v2_perimeter'),
    L(51, 'Diện tích của một hình. Xăng-ti-mét vuông', 'g3v2_area_cm2'),
    L(52, 'Diện tích hình chữ nhật, diện tích hình vuông', 'g3v2_area_rect'),
    L(53, 'Luyện tập chung', 'g3v2_ch9_rev'),
  ] },
  { no: 10, vol: 2, title: 'Cộng, trừ, nhân, chia trong phạm vi 10 000', lessons: [
    L(54, 'Phép cộng trong phạm vi 10 000', 'g3v2_add10k'),
    L(55, 'Phép trừ trong phạm vi 10 000', 'g3v2_sub10k'),
    L(56, 'Nhân số có bốn chữ số với số có một chữ số', 'g3v2_mul4x1'),
    L(57, 'Chia số có bốn chữ số cho số có một chữ số', 'g3v2_div4x1'),
    L(58, 'Luyện tập chung', 'g3v2_ch10_rev'),
  ] },
  { no: 11, vol: 2, title: 'Các số đến 100 000', lessons: [
    L(59, 'Các số có năm chữ số. Số 100 000', 'g3v2_num100k'),
    L(60, 'So sánh các số trong phạm vi 100 000', 'g3v2_cmp100k'),
    L(61, 'Làm tròn số đến hàng nghìn, hàng chục nghìn', 'g3v2_round1k_10k'),
    L(62, 'Luyện tập chung', 'g3v2_ch11_rev'),
  ] },
  { no: 12, vol: 2, title: 'Cộng, trừ trong phạm vi 100 000', lessons: [
    L(63, 'Phép cộng trong phạm vi 100 000', 'g3v2_add100k'),
    L(64, 'Phép trừ trong phạm vi 100 000', 'g3v2_sub100k'),
    L(65, 'Luyện tập chung', 'g3v2_ch12_rev'),
  ] },
  { no: 13, vol: 2, title: 'Xem đồng hồ. Tháng – năm. Tiền Việt Nam', lessons: [
    L(66, 'Xem đồng hồ. Tháng – năm', 'g3v2_clock_month'),
    L(67, 'Thực hành xem đồng hồ, xem lịch', 'g3v2_calendar_time'),
    L(68, 'Tiền Việt Nam', 'g3v2_money'),
    L(69, 'Luyện tập chung', 'g3v2_ch13_rev'),
  ] },
  { no: 14, vol: 2, title: 'Nhân, chia trong phạm vi 100 000', lessons: [
    L(70, 'Nhân số có năm chữ số với số có một chữ số', 'g3v2_mul5x1'),
    L(71, 'Chia số có năm chữ số cho số có một chữ số', 'g3v2_div5x1'),
    L(72, 'Luyện tập chung', 'g3v2_ch14_rev'),
  ] },
  { no: 15, vol: 2, title: 'Làm quen với yếu tố thống kê, xác suất', lessons: [
    L(73, 'Thu thập, phân loại, ghi chép số liệu. Bảng số liệu', 'g3v2_stats_table'),
    L(74, 'Khả năng xảy ra của một sự kiện', 'g3v2_probability'),
    L(75, 'Thực hành và trải nghiệm thu thập, phân loại, ghi chép số liệu, đọc bảng số liệu', 'g3v2_stats_exp'),
  ] },
  { no: 16, vol: 2, title: 'Ôn tập cuối năm', lessons: [
    L(76, 'Ôn tập các số trong phạm vi 10 000, 100 000', 'g3v2_final_nums'),
    L(77, 'Ôn tập phép cộng, phép trừ trong phạm vi 100 000', 'g3v2_final_addsub'),
    L(78, 'Ôn tập phép nhân, phép chia trong phạm vi 100 000', 'g3v2_final_muldiv'),
    L(79, 'Ôn tập hình học và đo lường', 'g3v2_final_geomeas'),
    L(80, 'Ôn tập bảng số liệu, khả năng xảy ra của một sự kiện', 'g3v2_final_stats'),
    L(81, 'Ôn tập chung', 'g3v2_final_all'),
  ] },
]

export const LESSONS = TOPICS.flatMap((t) => t.lessons.map((l) => ({ ...l, topic: t.no, vol: t.vol, topicTitle: t.title })))
export const lessonByNo = (no) => LESSONS.find((l) => l.no === no) || LESSONS[0]

export const GOALS = [
  { id: 'kp', label: 'Khám phá' },
  { id: 'hd', label: 'Hoạt động' },
  { id: 'lt', label: 'Luyện tập' },
]
