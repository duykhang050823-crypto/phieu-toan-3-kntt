// Kho 100 Phong cách phiếu Toán 3 – KNTT (10 danh mục × 10 mẫu, màu sắc hiện đại, giàu tính khám phá lớp 3)
// Giữ nguyên 7 ID cốt lõi (space, school, forest, ocean, farm, festival, bw) để tương thích 100% tính năng & mẫu đã lưu.

export function normalizeVi(str = '') {
  return String(str)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim()
}

export const THEME_CATEGORIES = [
  { id: 'all', label: 'Tất cả (100)' },
  { id: 'vietnam', label: 'Khám phá Việt Nam' },
  { id: 'stem', label: 'STEM & Rô-bốt' },
  { id: 'detective', label: 'Thám tử & Giải mã' },
  { id: 'academic', label: 'Sổ tay Học thuật' },
  { id: 'nature', label: 'Thiên nhiên kì thú' },
  { id: 'sport', label: 'Thể thao & Trại hè' },
  { id: 'life', label: 'Nông trại & Đời sống' },
  { id: 'history', label: 'Lịch sử & Lễ hội Việt' },
  { id: 'animals', label: 'Động vật thông minh' },
  { id: 'minimal', label: 'Tối giản & Đề kiểm tra' },
]

// [id, cat, name, desc, accent, secondary, soft, band, paper, deco4, border, frame, lineArt]
const RAW_THEMES = [
  // 1. Khám phá Việt Nam (10)
  ['vn_fansipan', 'vietnam', 'Đỉnh Phan-xi-păng', 'Xanh núi Tây Bắc – cam bình minh chinh phục', '#0f766e', '#ea580c', '#f0fdfa', '#fed7aa', '#fafefe', ['tree', 'cloud', 'sun', 'star'], 'zigzag', 'solid', false],
  ['vn_cantho', 'vietnam', 'Cầu Cần Thơ', 'Xanh sông Hậu – vàng nắng phương Nam rực rỡ', '#0369a1', '#ca8a04', '#e0f2fe', '#fef08a', '#f8fdff', ['boat', 'sun', 'cloud', 'leaf'], 'wave', 'solid', false],
  ['vn_halong', 'vietnam', 'Vịnh Hạ Long', 'Xanh ngọc bích kỳ quan – xanh trời thanh bình', '#0d9488', '#0284c7', '#ccfbf1', '#bae6fd', '#f7fefe', ['boat', 'sun', 'fish', 'cloud'], 'sea_wave', 'solid', false],
  ['vn_hoian', 'vietnam', 'Phố cổ Hội An', 'Vàng tường cổ ấm áp – đỏ đèn lồng rực rỡ', '#b45309', '#dc2626', '#fef3c7', '#fde68a', '#fffdf6', ['lantern', 'boat', 'flower', 'star'], 'lanterns', 'solid', false],
  ['vn_mydinh', 'vietnam', 'Sân vận động Mỹ Đình', 'Xanh sân cỏ thể thao – đỏ cờ sao năng động', '#15803d', '#dc2626', '#dcfce7', '#fecaca', '#f9fefb', ['sphere', 'star', 'drum', 'sun'], 'solid_bold', 'solid', false],
  ['vn_dalat', 'vietnam', 'Đồi thông Đà Lạt', 'Xanh thông trầm dịu – kem sương sớm tinh tế', '#166534', '#0f766e', '#ecfdf5', '#a7f3d0', '#fafefc', ['tree', 'flower', 'cloud', 'leaf'], 'corner_leaf', 'solid', false],
  ['vn_phuquoc', 'vietnam', 'Đảo ngọc Phú Quốc', 'Xanh lam biển đảo – cam hoàng hôn rực sáng', '#0891b2', '#ea580c', '#ecfeff', '#fed7aa', '#f8feff', ['sun', 'boat', 'starfish', 'crab'], 'sea_wave', 'solid', false],
  ['vn_hue', 'vietnam', 'Cố đô Huế mộng mơ', 'Tím trầm cố đô – vàng cung đình trang nhã', '#6d28d9', '#ca8a04', '#f5f3ff', '#fef08a', '#fcfbff', ['lantern', 'flower', 'boat', 'cloud'], 'double', 'double', false],
  ['vn_mekong', 'vietnam', 'Chợ nổi miền Tây', 'Xanh sông nước Cửu Long – cam trái cây chín', '#0f766e', '#d97706', '#ecfdf5', '#fed7aa', '#fafefc', ['boat', 'apple', 'sun', 'leaf'], 'wave', 'solid', false],
  ['vn_hagiang', 'vietnam', 'Cao nguyên đá Hà Giang', 'Xám đá hùng vĩ – hồng tam giác mạch dịu nhẹ', '#334155', '#be185d', '#f1f5f9', '#fce7f3', '#ffffff', ['flower', 'tree', 'cloud', 'sun'], 'chamfer', 'solid', false],

  // 2. STEM & Rô-bốt (10)
  ['space', 'stem', 'Vũ trụ & Rô-bốt STEM', 'Tím chàm khám phá – xanh quỹ đạo năng động', '#4f46e5', '#0284c7', '#eef2ff', '#e0e7ff', '#fafbff', ['rocket', 'astronaut', 'robot', 'planet'], 'stars', 'solid', false],
  ['stem_lab', 'stem', 'Phòng thí nghiệm xanh', 'Xanh ngọc khoa học – lam sáng hiện đại', '#0f766e', '#2563eb', '#f0fdfa', '#ccfbf1', '#f9fefe', ['robot', 'cube', 'sphere', 'cylinder'], 'double', 'double', false],
  ['stem_circuit', 'stem', 'Mạch điện pastel', 'Xanh cyan công nghệ – vàng đồng mạch điện', '#0891b2', '#ca8a04', '#ecfeff', '#fef08a', '#f8feff', ['robot', 'cube', 'star', 'box'], 'chamfer', 'solid', false],
  ['stem_satellite', 'stem', 'Vệ tinh quỹ đạo', 'Xanh navy không gian – tím ánh sao sắc nét', '#1e3a8a', '#7c3aed', '#eff6ff', '#e0e7ff', '#f8faff', ['planet', 'rocket', 'astronaut', 'star'], 'galaxy_band', 'solid', false],
  ['stem_coding', 'stem', 'Lập trình nhí', 'Tím indigo logic – xanh ngọc tươi sáng', '#6d28d9', '#0d9488', '#f5f3ff', '#ccfbf1', '#fcfbff', ['robot', 'cube', 'star', 'rocket'], 'corner_robot', 'solid', false],
  ['stem_blueprint', 'stem', 'Bản thiết kế Blueprint', 'Xanh kỹ thuật chuẩn xác – trắng tinh gọn', '#1d4ed8', '#0284c7', '#eff6ff', '#dbeafe', '#f8fbff', ['cube', 'cylinder', 'box', 'pencil'], 'double_offset', 'solid', false],
  ['stem_mars', 'stem', 'Thám hiểm sao Hỏa', 'Đỏ gạch hành tinh đỏ – xanh vũ trụ sâu', '#c2410c', '#1e40af', '#ffedd5', '#fed7aa', '#fffcfa', ['rocket', 'planet', 'astronaut', 'robot'], 'dash_dot', 'dashed', false],
  ['stem_solar', 'stem', 'Năng lượng mặt trời', 'Cam năng lượng – xanh trời quang đãng', '#ea580c', '#0284c7', '#fff7ed', '#fde68a', '#fffdf9', ['sun', 'rocket', 'planet', 'star'], 'solid_bold', 'solid', false],
  ['stem_geo3d', 'stem', 'Hình khối không gian 3D', 'Xanh cổ vịt – vàng hình học trực quan', '#0369a1', '#ca8a04', '#f0f9ff', '#fef08a', '#ffffff', ['cube', 'cylinder', 'sphere', 'box'], 'chain_link', 'solid', false],
  ['stem_inventor', 'stem', 'Nhà sáng chế nhí', 'Xanh lục bảo – cam sáng tạo nổi bật', '#047857', '#ea580c', '#ecfdf5', '#fed7aa', '#fafefc', ['robot', 'pencil', 'cube', 'star'], 'corner_star', 'solid', false],

  // 3. Thám tử & Giải mã (10)
  ['det_treasure', 'detective', 'Bản đồ kho báu', 'Nâu bản đồ cổ – vàng kho báu khám phá', '#92400e', '#ca8a04', '#fef3c7', '#fde68a', '#fffdf5', ['boat', 'star', 'tree', 'crab'], 'sketch_hand', 'dashed', false],
  ['det_cipher', 'detective', 'Sổ tay mật mã', 'Xanh than bí ẩn – vàng mã hóa sắc nét', '#1e293b', '#d97706', '#f1f5f9', '#fef08a', '#ffffff', ['book', 'pencil', 'star', 'cube'], 'classic_notebook', 'solid', false],
  ['det_maze', 'detective', 'Mê cung cổ đại', 'Xanh rêu đá cổ – cam đuốc thám hiểm', '#166534', '#c2410c', '#ecfdf5', '#fed7aa', '#fafef9', ['cube', 'star', 'leaf', 'sun'], 'chamfer', 'solid', false],
  ['det_roman', 'detective', 'La Mã cổ đại', 'Đỏ rượu vang cổ điển – vàng đồng La Mã', '#991b1b', '#b45309', '#fef2f2', '#fde68a', '#fffdf8', ['book', 'star', 'drum', 'sun'], 'double', 'double', false],
  ['det_magnifier', 'detective', 'Kính lúp thám tử', 'Xanh navy điều tra – xanh ngọc manh mối', '#1e40af', '#0f766e', '#eff6ff', '#ccfbf1', '#f8fbff', ['book', 'pencil', 'star', 'robot'], 'double_offset', 'solid', false],
  ['det_footprint', 'detective', 'Dấu chân bí ẩn', 'Nâu đất rừng – xanh lá dã ngoại', '#78350f', '#15803d', '#fef3c7', '#dcfce7', '#fffdf7', ['squirrel', 'leaf', 'tree', 'star'], 'dash_dot', 'dashed', false],
  ['det_nightcode', 'detective', 'Mật thư đêm sao', 'Tím đêm huyền bí – vàng ánh sao sáng', '#4338ca', '#ca8a04', '#eef2ff', '#fef08a', '#fafaff', ['star', 'planet', 'cloud', 'book'], 'stars', 'solid', false],
  ['det_vault', 'detective', 'Hầm ngầm khoa học', 'Xám thép hiện đại – xanh cyan mật khẩu', '#334155', '#0891b2', '#f1f5f9', '#cffafe', '#ffffff', ['cube', 'box', 'robot', 'star'], 'chain_link', 'solid', false],
  ['det_goldkey', 'detective', 'Chiếc chìa khóa vàng', 'Vàng đồng sang trọng – xanh chàm nổi bật', '#a16207', '#1d4ed8', '#fefce8', '#dbeafe', '#fffef7', ['star', 'book', 'cube', 'pencil'], 'corner_star', 'solid', false],
  ['det_casefile', 'detective', 'Hồ sơ phá án Toán 3', 'Xanh xám hồ sơ – đỏ dấu đóng sắc sảo', '#475569', '#dc2626', '#f8fafc', '#fee2e2', '#ffffff', ['book', 'pencil', 'star', 'box'], 'stitch', 'dashed', false],

  // 4. Sổ tay Học thuật (10)
  ['aca_bullet', 'academic', 'Bullet Journal tối giản', 'Xanh lam trầm – xám ghi chú tinh gọn', '#0f766e', '#475569', '#f0fdfa', '#e2e8f0', '#ffffff', ['pencil', 'book', 'star', 'cube'], 'soft_shadow', 'solid', false],
  ['aca_oly', 'academic', 'Giấy ô ly tiểu học', 'Xanh mực học trò – xanh kẻ ô ly quen thuộc', '#1d4ed8', '#0284c7', '#eff6ff', '#dbeafe', '#ffffff', ['pencil', 'book', 'star', 'apple'], 'classic_notebook', 'solid', false],
  ['aca_dotgrid', 'academic', 'Lưới Dot-grid hiện đại', 'Tím than sạch sẽ – cam đánh dấu rõ nét', '#3730a3', '#ea580c', '#eef2ff', '#ffedd5', '#ffffff', ['cube', 'pencil', 'book', 'star'], 'dotted', 'dotted', false],
  ['aca_board', 'academic', 'Bảng xanh hiện đại', 'Xanh bảng lớp chuẩn – vàng phấn ấm áp', '#166534', '#ca8a04', '#ecfdf5', '#dcfce7', '#f9fefb', ['book', 'pencil', 'star', 'apple'], 'classic_notebook', 'solid', false],
  ['aca_compass', 'academic', 'Compa – Ê ke hình học', 'Xanh kỹ thuật – vàng thước kẻ chuẩn mực', '#0369a1', '#ca8a04', '#f0f9ff', '#fef08a', '#ffffff', ['cube', 'cylinder', 'sphere', 'box'], 'chamfer', 'solid', false],
  ['school', 'academic', 'Lớp 3 học thuật', 'Xanh dương năng động – vàng điểm nhấn sáng', '#1e40af', '#d97706', '#eff6ff', '#fde68a', '#ffffff', ['book', 'pencil', 'star', 'cube'], 'double_offset', 'solid', false],
  ['aca_mathnote', 'academic', 'Sổ tay Toán học', 'Xanh mực tím – bố cục gọn gàng khoa học', '#4f46e5', '#0284c7', '#eef2ff', '#dbeafe', '#ffffff', ['pencil', 'cube', 'book', 'star'], 'stitch', 'dashed', false],
  ['aca_library', 'academic', 'Thư viện tri thức', 'Nâu kệ sách cổ điển – xanh ngọc thư thái', '#92400e', '#0f766e', '#fef3c7', '#ccfbf1', '#fffdf8', ['book', 'pencil', 'apple', 'star'], 'double', 'double', false],
  ['aca_desk', 'academic', 'Góc học tập gọn gàng', 'Xanh mint sạch sẽ – xám slate hiện đại', '#0d9488', '#334155', '#f0fdfa', '#ccfbf1', '#ffffff', ['book', 'pencil', 'cube', 'star'], 'soft_round', 'solid', false],
  ['aca_highlight', 'academic', 'Bút màu ghi chú', 'Cam năng lượng – xanh lam phân mục rõ ràng', '#ea580c', '#0284c7', '#fff7ed', '#bae6fd', '#fffdf9', ['pencil', 'star', 'book', 'flower'], 'corner_pencil', 'solid', false],

  // 5. Thiên nhiên kì thú (10)
  ['forest', 'nature', 'Rừng nhiệt đới', 'Xanh rêu tươi – nâu gỗ ấm, viền dây leo lá cây', '#15803d', '#78350f', '#ecfccb', '#d9f99d', '#fcfdf8', ['squirrel', 'tree', 'leaf', 'mushroom'], 'vines', 'solid', false],
  ['ocean', 'nature', 'Đại dương sâu', 'Xanh biển sâu – cam san hô, viền sóng nước', '#0369a1', '#ea580c', '#e0f2fe', '#bae6fd', '#f8fdff', ['submarine', 'seahorse', 'starfish', 'crab'], 'wave', 'solid', false],
  ['nat_solarsys', 'nature', 'Hệ Mặt Trời kì thú', 'Chàm vũ trụ – vàng mặt trời & hành tinh', '#3730a3', '#d97706', '#eef2ff', '#fef08a', '#fafaff', ['sun', 'planet', 'star', 'rocket'], 'galaxy_band', 'solid', false],
  ['nat_pine', 'nature', 'Đồi thông sương sớm', 'Xanh thông trầm – xanh ngọc dịu nhẹ', '#166534', '#0d9488', '#ecfdf5', '#a7f3d0', '#fafefc', ['tree', 'cloud', 'leaf', 'sun'], 'double', 'double', false],
  ['nat_coral', 'nature', 'Rạn san hô nhiệt đới', 'Cam san hô tươi – xanh ngọc biển trong', '#ea580c', '#0d9488', '#ffedd5', '#99f6e4', '#fffcfa', ['starfish', 'crab', 'fish', 'seahorse'], 'sea_wave', 'solid', false],
  ['nat_waterfall', 'nature', 'Thác nước hùng vĩ', 'Xanh lam mát lành – xanh ngọc bọt nước', '#0284c7', '#0f766e', '#e0f2fe', '#ccfbf1', '#f7fdff', ['cloud', 'tree', 'leaf', 'sun'], 'wave', 'solid', false],
  ['nat_sunflower', 'nature', 'Cánh đồng hướng dương', 'Vàng hướng dương – xanh lá khỏe khoắn', '#b45309', '#65a30d', '#fef9c3', '#fde047', '#fffef5', ['flower', 'sun', 'bee', 'leaf'], 'corner_flower', 'solid', false],
  ['nat_rainbow', 'nature', 'Cầu vồng sau mưa', 'Tím sáng hài hòa – xanh trời tươi mát', '#7c3aed', '#0284c7', '#f3e8ff', '#e0f2fe', '#ffffff', ['sun', 'cloud', 'star', 'balloon'], 'cloud_puff', 'solid', false],
  ['nat_spring', 'nature', 'Sắc xuân hoa đào', 'Hồng đào trang nhã – xanh lá non dịu mắt', '#be185d', '#15803d', '#fdf2f8', '#dcfce7', '#fffcfd', ['flower', 'leaf', 'bee', 'sun'], 'spring_wreath', 'solid', false],
  ['nat_autumn', 'nature', 'Thu vàng lá phong', 'Cam đất ấm áp – vàng thu thanh lịch', '#c2410c', '#ca8a04', '#ffedd5', '#fed7aa', '#fffdf8', ['leaf', 'squirrel', 'sun', 'tree'], 'corner_leaf', 'solid', false],

  // 6. Thể thao & Trại hè (10)
  ['spt_camp6', 'sport', 'Trại hè tháng 6', 'Xanh lều trại – cam lửa trại sôi nổi', '#166534', '#ea580c', '#dcfce7', '#fed7aa', '#fafef9', ['tree', 'star', 'sun', 'kite'], 'bunting_flags', 'solid', false],
  ['spt_chess', 'sport', 'Cờ vua trí tuệ', 'Xám than chiến thuật – vàng cúp vô địch', '#1e293b', '#ca8a04', '#f1f5f9', '#fef08a', '#ffffff', ['cube', 'star', 'book', 'sphere'], 'double', 'double', false],
  ['spt_football', 'sport', 'Sân cỏ bóng đá', 'Xanh sân cỏ – xanh navy vạch sân khỏe khoắn', '#15803d', '#0f172a', '#dcfce7', '#bbf7d0', '#f9fefb', ['sphere', 'star', 'sun', 'balloon'], 'solid_bold', 'solid', false],
  ['spt_rowing', 'sport', 'Chèo thuyền vượt sóng', 'Xanh biển thể thao – cam áo phao năng động', '#0284c7', '#ea580c', '#e0f2fe', '#fed7aa', '#f8fdff', ['boat', 'sun', 'fish', 'cloud'], 'sea_wave', 'solid', false],
  ['spt_race', 'sport', 'Đường đua tốc độ', 'Đỏ thể thao – xám đường đua cá tính', '#dc2626', '#334155', '#fee2e2', '#e2e8f0', '#ffffff', ['train', 'star', 'rocket', 'sun'], 'dash_dot', 'dashed', false],
  ['spt_picnic', 'sport', 'Cắm trại dã ngoại', 'Xanh thông dã ngoại – vàng nắng ngoài trời', '#047857', '#d97706', '#ecfdf5', '#fef3c7', '#f9fefb', ['tree', 'sun', 'leaf', 'cloud'], 'fence', 'solid', false],
  ['spt_swim', 'sport', 'Bơi lội mùa hè', 'Xanh hồ bơi mát – cam phao bơi nổi bật', '#0891b2', '#f97316', '#ecfeff', '#ffedd5', '#f8feff', ['fish', 'sun', 'starfish', 'cloud'], 'wave', 'solid', false],
  ['spt_bike', 'sport', 'Đạp xe cuối tuần', 'Xanh ngọc sáng – vàng nắng mai tươi mới', '#0d9488', '#d97706', '#f0fdfa', '#fef3c7', '#f9fefe', ['sun', 'tree', 'cloud', 'flower'], 'soft_round', 'solid', false],
  ['spt_badminton', 'sport', 'Cầu lông năng động', 'Xanh dương sân đấu – xanh chanh tươi trẻ', '#1d4ed8', '#65a30d', '#eff6ff', '#ecfccb', '#ffffff', ['sphere', 'star', 'sun', 'cloud'], 'double_offset', 'solid', false],
  ['spt_kite', 'sport', 'Thả diều cuối tuần', 'Xanh trời rộng – đỏ cam cánh diều bay cao', '#0369a1', '#ea580c', '#f0f9ff', '#fed7aa', '#ffffff', ['kite', 'cloud', 'sun', 'leaf'], 'dotted', 'dotted', false],

  // 7. Nông trại & Đời sống (10)
  ['farm', 'life', 'Thu hoạch mùa màng', 'Vàng lúa chín – xanh lá mạ, viền hàng rào gỗ', '#b45309', '#65a30d', '#fef9c3', '#d9f99d', '#fffef7', ['windmill', 'chick', 'wheat', 'carrot'], 'fence', 'solid', false],
  ['lif_market', 'life', 'Siêu thị mini Toán 3', 'Xanh siêu thị – cam thẻ giá thực tế sinh động', '#0f766e', '#ea580c', '#f0fdfa', '#fed7aa', '#ffffff', ['apple', 'cheese', 'box', 'star'], 'double_offset', 'solid', false],
  ['lif_lemonade', 'life', 'Quầy nước chanh', 'Vàng chanh tươi mát – xanh bạc hà giải nhiệt', '#ca8a04', '#0d9488', '#fefce8', '#ccfbf1', '#fffef8', ['sun', 'leaf', 'star', 'flower'], 'scallop', 'solid', false],
  ['lif_bakery', 'life', 'Tiệm bánh ngọt ngào', 'Nâu caramel ấm áp – cam mật ong thân thiện', '#9a3412', '#d97706', '#ffedd5', '#fde68a', '#fffcfa', ['cheese', 'wheat', 'star', 'heart'], 'stitch', 'dashed', false],
  ['lif_orange', 'life', 'Vườn cam trĩu quả', 'Cam chín mọng – xanh vườn cây tươi khỏe', '#c2410c', '#15803d', '#ffedd5', '#dcfce7', '#fffdf8', ['apple', 'leaf', 'sun', 'bee'], 'vines', 'solid', false],
  ['lif_morning', 'life', 'Chợ quê buổi sáng', 'Nâu mộc mạc – xanh rau củ gần gũi đời sống', '#92400e', '#16a34a', '#fef3c7', '#dcfce7', '#fffdf7', ['carrot', 'apple', 'wheat', 'sun'], 'fence', 'solid', false],
  ['lif_windmill', 'life', 'Cối xay gió đồng quê', 'Xanh trời quang – đỏ cối xay nổi bật', '#0369a1', '#dc2626', '#e0f2fe', '#fecaca', '#f9fdff', ['windmill', 'cloud', 'flower', 'wheat'], 'double', 'double', false],
  ['lif_honey', 'life', 'Mật ong rừng nguyên chất', 'Vàng mật ong – nâu tổ ong ấm áp', '#b45309', '#eab308', '#fef9c3', '#fde68a', '#fffef5', ['bee', 'beehive', 'flower', 'sun'], 'corner_bee', 'solid', false],
  ['lif_kitchen', 'life', 'Bếp ăn khoa học', 'Đỏ cà chua dịu – xanh ngọc gọn gàng', '#dc2626', '#0f766e', '#fef2f2', '#ccfbf1', '#fffcfc', ['apple', 'carrot', 'cheese', 'star'], 'soft_round', 'solid', false],
  ['lif_stationery', 'life', 'Cửa hàng văn phòng phẩm', 'Xanh dương tươi – vàng bút chì quen thuộc', '#2563eb', '#ca8a04', '#eff6ff', '#fef08a', '#ffffff', ['pencil', 'book', 'box', 'cube'], 'corner_pencil', 'solid', false],

  // 8. Lịch sử & Lễ hội Việt (10)
  ['his_giong', 'history', 'Thánh Gióng vươn vai', 'Xanh tre làng Gióng – đỏ son hào khí Việt', '#166534', '#dc2626', '#ecfdf5', '#fecaca', '#fafef9', ['leaf', 'drum', 'sun', 'star'], 'double_offset', 'solid', false],
  ['his_coloa', 'history', 'Thành Cổ Loa', 'Nâu đất thành cổ – vàng đồng trống Đông Sơn', '#92400e', '#ca8a04', '#fef3c7', '#fde68a', '#fffdf6', ['drum', 'star', 'tree', 'sun'], 'double', 'double', false],
  ['his_midautumn', 'history', 'Đêm hội Trung thu', 'Đỏ đèn ông sao – vàng trăng rằm ấm áp', '#b91c1c', '#d97706', '#fef2f2', '#fef08a', '#fffdf7', ['lantern', 'star', 'drum', 'cloud'], 'midautumn_star', 'solid', false],
  ['his_tet', 'history', 'Chợ Tết quê hương', 'Đỏ son may mắn – vàng hoa mai rực rỡ', '#dc2626', '#eab308', '#fee2e2', '#fef08a', '#fffdf6', ['banhchung', 'flower', 'lantern', 'drum'], 'tet_apricot', 'solid', false],
  ['festival', 'history', 'Lễ hội Việt Nam', 'Đỏ cam dịu – vàng ấm, viền hoa mai & đèn lồng', '#c2410c', '#ca8a04', '#ffedd5', '#fed7aa', '#fffdf8', ['lantern', 'banhchung', 'drum', 'lantern'], 'lanterns', 'solid', false],
  ['his_teachers', 'history', 'Ngày hội Tri ân 20/11', 'Hồng mận trang trọng – xanh bảng lớp thân thương', '#be185d', '#0f766e', '#fce7f3', '#ccfbf1', '#fffbfd', ['flower', 'book', 'heart', 'pencil'], 'corner_flower', 'solid', false],
  ['his_children', 'history', 'Quốc tế Thiếu nhi 1/6', 'Xanh tươi trẻ – cam bóng bay rộn ràng', '#0284c7', '#ea580c', '#e0f2fe', '#fed7aa', '#f9fdff', ['balloon', 'star', 'kite', 'sun'], 'balloon_chain', 'solid', false],
  ['his_folk', 'history', 'Trò chơi dân gian', 'Nâu đất – xanh tre mộc mạc vui tươi', '#9a3412', '#15803d', '#ffedd5', '#dcfce7', '#fffdf8', ['kite', 'drum', 'leaf', 'sun'], 'bunting_flags', 'solid', false],
  ['his_ceramic', 'history', 'Gốm xanh Bát Tràng', 'Xanh lam men gốm – trắng sứ tinh tế', '#1e40af', '#0369a1', '#eff6ff', '#dbeafe', '#ffffff', ['flower', 'leaf', 'fish', 'star'], 'classic_notebook', 'solid', false],
  ['his_kite', 'history', 'Diều sáo đồng quê', 'Xanh gió đồng – vàng chiều thả diều', '#0369a1', '#ca8a04', '#e0f2fe', '#fef9c3', '#f9fdff', ['kite', 'cloud', 'wheat', 'sun'], 'corner_cloud', 'dashed', false],

  // 9. Động vật thông minh (10)
  ['ani_squirrel', 'animals', 'Sóc thám hiểm', 'Nâu hạt dẻ – xanh rêu khu rừng thông minh', '#92400e', '#4d7c0f', '#fef3c7', '#d9f99d', '#fdfdf7', ['squirrel', 'leaf', 'mushroom', 'tree'], 'corner_leaf', 'solid', false],
  ['ani_owl', 'animals', 'Cú mèo tri thức', 'Chàm đêm dịu – vàng ánh đèn đọc sách', '#3730a3', '#d97706', '#eef2ff', '#fef3c7', '#fafaff', ['book', 'star', 'tree', 'pencil'], 'double', 'double', false],
  ['ani_dolphin', 'animals', 'Cá heo thông minh', 'Xanh dương đại dương – xanh ngọc năng động', '#0284c7', '#0d9488', '#e0f2fe', '#ccfbf1', '#f7fcff', ['fish', 'starfish', 'cloud', 'sun'], 'wave', 'solid', false],
  ['ani_monkey', 'animals', 'Khỉ leo cây tinh nghịch', 'Nâu ấm – xanh tán lá rừng nhiệt đới', '#b45309', '#15803d', '#fef3c7', '#dcfce7', '#fffdf7', ['tree', 'leaf', 'apple', 'sun'], 'vines', 'solid', false],
  ['ani_panda', 'animals', 'Gấu trúc rừng tre', 'Xanh trúc thanh mát – đen trắng tinh tế', '#15803d', '#334155', '#dcfce7', '#bbf7d0', '#fbfffc', ['leaf', 'tree', 'heart', 'star'], 'vines', 'solid', false],
  ['ani_fox', 'animals', 'Cáo đỏ tinh anh', 'Cam rừng rực rỡ – xanh lá thông sâu', '#c2410c', '#15803d', '#ffedd5', '#fed7aa', '#fffcf8', ['squirrel', 'leaf', 'mushroom', 'tree'], 'zigzag', 'solid', false],
  ['ani_bee', 'animals', 'Ong vàng kiến trúc sư', 'Vàng mật ong – nâu tổ ong lục giác thông minh', '#b45309', '#ca8a04', '#fef9c3', '#fde68a', '#fffef5', ['bee', 'beehive', 'flower', 'cube'], 'corner_bee', 'solid', false],
  ['ani_turtle', 'animals', 'Rùa biển vượt sóng', 'Xanh lục biển – xanh lam dịu nhẹ', '#047857', '#0369a1', '#d1fae5', '#bae6fd', '#f7fefb', ['fish', 'seahorse', 'leaf', 'starfish'], 'sea_wave', 'solid', false],
  ['ani_cat', 'animals', 'Mèo tam thể nhanh trí', 'Cam mơ ấm áp – xanh cổ vịt thân thiện', '#c2410c', '#0f766e', '#ffedd5', '#ccfbf1', '#fffdf9', ['cat', 'fish', 'star', 'pencil'], 'soft_round', 'solid', false],
  ['ani_frog', 'animals', 'Ếch xanh bên hồ', 'Xanh lá mạ – xanh hồ nước mát mẻ', '#15803d', '#0284c7', '#dcfce7', '#bae6fd', '#f9fefb', ['frog', 'leaf', 'flower', 'fish'], 'wave', 'solid', false],

  // 10. Tối giản & Đề kiểm tra (10 mẫu viền hình học sắc nét, tối ưu máy photocopy đen trắng)
  ['bw', 'minimal', 'Tối giản tiết kiệm mực', 'Nét mảnh đen trắng, không nền, tối ưu photocopy', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['star', 'cube', 'book', 'pencil'], 'bw_simple', 'dashed', true],
  ['min_exam', 'minimal', 'Đề kiểm tra chuẩn Lớp 3', 'Khung viền sắc nét chuẩn đề kiểm tra định kì', '#0f172a', '#334155', '#ffffff', '#ffffff', '#ffffff', ['book', 'pencil', 'star', 'cube'], 'bw_exam', 'solid', true],
  ['min_geo', 'minimal', 'Viền hình học sắc nét', 'Họa tiết hình học line-art siêu rõ khi photo', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['cube', 'cylinder', 'sphere', 'box'], 'bw_geo', 'solid', true],
  ['min_classic', 'minimal', 'Khung vở truyền thống', 'Viền liền thanh mảnh, thoáng mắt cho số 4–5 chữ số', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['book', 'star', 'pencil', 'apple'], 'bw_classic', 'solid', true],
  ['min_notebook', 'minimal', 'Khung đôi báo tường', 'Viền đôi trang trọng, tiết kiệm mực in tối đa', '#111827', '#4b5563', '#ffffff', '#ffffff', '#ffffff', ['book', 'pencil', 'star', 'flower'], 'bw_notebook', 'double', true],
  ['min_pencil', 'minimal', 'Nét bút chì hình học', 'Viền bút chì line-art sạch sẽ, không bệt xám', '#1f2937', '#4b5563', '#ffffff', '#ffffff', '#ffffff', ['pencil', 'book', 'cube', 'star'], 'bw_pencil', 'solid', true],
  ['min_dots', 'minimal', 'Viền chấm tròn tối giản', 'Chấm tròn hình học đen trắng cân đối, gọn gàng', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['star', 'cube', 'sphere', 'book'], 'bw_dots', 'solid', true],
  ['min_stars', 'minimal', 'Viền ngôi sao Photocopy', 'Ngôi sao nét mảnh đen trắng cho phiếu thưởng', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['star', 'rocket', 'planet', 'robot'], 'bw_stars', 'solid', true],
  ['min_floral', 'minimal', 'Viền hoa lá nét mảnh', 'Hoa lá line-art sắc nét, học sinh có thể tự tô', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['flower', 'leaf', 'tree', 'bee'], 'bw_floral', 'solid', true],
  ['min_cutout', 'minimal', 'Nét đứt thực hành cắt dán', 'Viền nét đứt rõ ràng cho bài tập thực hành hình học', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['cube', 'box', 'star', 'pencil'], 'bw_cutout', 'dashed', true],
]

export const THEMES = Object.fromEntries(
  RAW_THEMES.map(([id, cat, name, desc, accent, secondary, soft, band, paper, deco, border, frame, lineArt]) => [
    id,
    {
      id,
      cat,
      name,
      short: name,
      desc,
      accent,
      secondary,
      soft,
      band,
      paper,
      deco,
      border,
      frame,
      lineArt,
      searchKey: normalizeVi(`${name} ${desc} ${cat}`),
    },
  ]),
)

export const THEME_IDS = RAW_THEMES.map((t) => t[0])
export const THEME_LIST = THEME_IDS.map((id) => THEMES[id])
