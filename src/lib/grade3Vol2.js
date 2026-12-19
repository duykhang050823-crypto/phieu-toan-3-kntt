// Kho sinh bài tập động chuẩn SGK Toán 3 – Kết nối tri thức với cuộc sống (Tập 2: Chủ đề 8–16, Bài 45–81)
// Phân hóa rạch ròi 3 mục tiêu tiết học:
//   - kp (Khám phá): Khung quan sát mẫu (explore) + Trực quan / Bảng quy luật (placevalue, roundmachine, vizrow, cells) + Nhận diện nhanh (truefalse / mcq)
//   - hd (Hoạt động): Tính nhẩm / Đổi đơn vị (fill eq) + Thực hành chuẩn (vertical, longdiv, fill eq2, statstable) + Bài toán lời văn 1 bước (word)
//   - lt (Luyện tập): Biểu thức / So sánh (expr, compare, areacompare) + Tương tác ngược (match, racechain, minimarket, probbox, spotfix) + Vận dụng 2 bước / chia có dư (word2) + Thử thách (cipher, maze, romanmaze, robotquiz)
import { makeRng } from './rng'
import {
  ROMAN_20, areaCompareBlk, buildMaze, cellsBlk, cipherBlk, cmpBlk, exploreBlk,
  exprBlk, fillBlanks, fillEqs, fmtSp, longDiv, matchBlk, mcqBlk, miniMarketBlk,
  placeValueBlk, probBoxBlk, pyramidBlk, raceChainBlk, readVnNumber, robotQuizBlk,
  romanMazeBlk, roundMachineBlk, roundSgk, spotFixBlk, statsTableBlk, tfBlk,
  uniqueMatchPairs, vertBlock, vizRow, word1, word2,
} from './grade3Helpers'

export { roundSgk }

const DAYS_IN_MONTH = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

export function generateGrade3Vol2(kind, goal, seed) {
  const rng = makeRng(seed)

  // ===== CHỦ ĐỀ 8: CÁC SỐ ĐẾN 10 000 (Bài 45 – 49) =====
  if (kind === 'g3v2_num10k' || kind === 'g3v2_cmp10k') {
    const nums = Array.from({ length: 4 }, () => rng.int(1234, 9876))
    const isCmp = kind === 'g3v2_cmp10k'
    if (goal === 'kp') {
      const n0 = nums[0]
      const th = Math.floor(n0 / 1000), h = Math.floor((n0 % 1000) / 100), t = Math.floor((n0 % 100) / 10), u = n0 % 10
      const exp = exploreBlk(
        isCmp ? 'Khám phá quy tắc so sánh các số trong phạm vi 10 000:' : 'Khám phá cấu tạo số có bốn chữ số và số 10 000:',
        isCmp
          ? {
              badge: 'Quan sát mẫu · So sánh số đến 10 000',
              example: `${fmtSp(Math.max(nums[0], nums[1]))} > ${fmtSp(Math.min(nums[0], nums[1]))}`,
              steps: [
                'Bước 1: Số nào có NHIỀU CHỮ SỐ hơn thì lớn hơn (ví dụ: 10 000 > 9 999).',
                'Bước 2: Nếu có cùng số chữ số, so sánh từng cặp chữ số cùng hàng từ TRÁI sang PHẢI (nghìn → trăm → chục → đơn vị).',
                'Bước 3: Cặp chữ số đầu tiên khác nhau: số nào có chữ số lớn hơn thì số đó lớn hơn.',
              ],
              rule: 'So sánh số chữ số trước; nếu bằng nhau thì so sánh từ hàng cao nhất (hàng nghìn) xuống hàng đơn vị.',
              tryItems: [
                { q: `So sánh ${fmtSp(nums[0])} và ${fmtSp(nums[1])}, số lớn hơn là:`, a: fmtSp(Math.max(nums[0], nums[1])) },
                { q: 'Số lớn nhất có 4 chữ số là:', a: '9 999' },
              ],
            }
          : {
              badge: 'Quan sát mẫu · Hàng nghìn – trăm – chục – đơn vị',
              example: `${fmtSp(n0)} = ${fmtSp(th * 1000)} + ${h * 100} + ${t * 10} + ${u}`,
              steps: [
                `Số ${fmtSp(n0)} gồm ${th} nghìn, ${h} trăm, ${t} chục và ${u} đơn vị.`,
                `Đọc số từ trái sang phải: "${readVnNumber(n0)}".`,
                `10 nghìn bằng 1 chục nghìn, viết là 10 000 (số bé nhất có năm chữ số).`,
              ],
              rule: 'Số có 4 chữ số gồm 4 hàng: Nghìn, Trăm, Chục, Đơn vị. Khi viết có thể tách nhẹ hàng nghìn cho dễ đọc.',
              tryItems: [
                { q: `Chữ số hàng nghìn của ${fmtSp(nums[1])} là:`, a: String(Math.floor(nums[1] / 1000)) },
                { q: `Số liền sau của 9 999 là:`, a: '10 000' },
              ],
            },
      )
      const pv = placeValueBlk('Hoàn thành bảng cấu tạo, viết và đọc số có 4 chữ số:', [
        { num: nums[0], hide: 'read' },
        { num: nums[1], hide: 'num' },
        { num: nums[2], hide: 'digits' },
      ])
      const st = rng.int(2, 7) * 1000 + rng.int(1, 4) * 100
      const seq = cellsBlk('Điền số thích hợp vào tia số tăng dần 100 đơn vị:', [
        { vals: [st, st + 100, st + 200, st + 300, st + 400, st + 500].map(fmtSp), blanks: [2, 4], line: true },
      ])
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        ['Số 10 000 lớn hơn số 9 999.', true],
        ['Chữ số 3 trong số 3 143 có giá trị là 300.', false],
        [`Số ${fmtSp(nums[0])} gồm ${th} nghìn, ${h} trăm, ${t} chục, ${u} đơn vị.`, true],
      ])
      return [exp, pv, seq, tf]
    }
    if (goal === 'hd') {
      const b1 = fillBlanks('Phân tích các số có 4 chữ số thành tổng các hàng:', nums.map((n) => {
        const th = Math.floor(n / 1000) * 1000, h = Math.floor((n % 1000) / 100) * 100, t = Math.floor((n % 100) / 10) * 10, u = n % 10
        return [`${fmtSp(n)} = ${fmtSp(th)} +`, h, `+ ${t} + ${u}`]
      }))
      const b2 = fillEqs('Tìm số liền trước, số liền sau và số tròn nghìn:', [
        [`Số liền trước của ${fmtSp(nums[0])}`, nums[0] - 1],
        [`Số liền sau của ${fmtSp(nums[1])}`, nums[1] + 1],
        [`${Math.floor(nums[2] / 1000) * 1000} + ${nums[2] % 1000}`, nums[2]],
        ['9 999 + 1', 10000],
      ])
      const mts = rng.shuffle([
        ['Phan-xi-păng', 3143], ['Pu Ta Leng', 3049], ['Pu Si Lung', 3083], ['Bạch Mộc Lương Tử', 3046],
      ])
      const maxMt = [...mts].sort((x, y) => y[1] - x[1])[0]
      const minMt = [...mts].sort((x, y) => x[1] - y[1])[0]
      const st = statsTableBlk('Quan sát bảng chiều cao các đỉnh núi Việt Nam rồi trả lời:', {
        headers: ['Đỉnh núi', ...mts.map((m) => m[0])],
        rows: [['Chiều cao (m)', ...mts.map((m) => fmtSp(m[1]))]],
        questions: [
          { q: 'Đỉnh núi nào cao nhất trong bảng trên?', ans: `${maxMt[0]} (${fmtSp(maxMt[1])} m)` },
          { q: 'Đỉnh núi nào thấp nhất trong bảng trên?', ans: `${minMt[0]} (${fmtSp(minMt[1])} m)` },
        ],
      })
      return [b1, b2, st]
    }
    // lt
    const cmp = cmpBlk('So sánh các số và biểu thức trong phạm vi 10 000 (>, <, =):', [
      [nums[0], nums[1]],
      [nums[2], nums[3]],
      [`${Math.floor(nums[0] / 1000) * 1000} + ${nums[0] % 1000}`, nums[0]],
      [9999, 10000],
    ])
    const pairs = uniqueMatchPairs(rng, 4, (i) => {
      const n = nums[i]
      return { val: n, left: `${Math.floor(n / 1000) * 1000} + ${n % 1000}`, right: fmtSp(n) }
    })
    const mBlk = matchBlk('Nối tổng các hàng với số có 4 chữ số tương ứng:', pairs, rng)
    const maze = buildMaze(
      rng,
      'Mê cung số học: Tìm đường đi qua các ô có số LỚN HƠN 5 000:',
      () => fmtSp(rng.int(5100, 9900)),
      () => fmtSp(rng.int(1200, 4900)),
      'seahorse',
    )
    const quiz = robotQuizBlk(
      'Góc Rô-bốt đố em:',
      'Từ bốn thẻ chữ số 0, 3, 5, 8, hãy lập số lớn nhất và số bé nhất có 4 chữ số khác nhau.',
      'Số lớn nhất: 8 530 · Số bé nhất: 3 058.',
    )
    return [cmp, mBlk, maze, quiz]
  }

  if (kind === 'g3v2_roman') {
    const picked = rng.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18, 19, 20]).slice(0, 6)
    const h1 = rng.int(1, 12), m1 = rng.pick([0, 15, 30, 45])
    const h2 = rng.int(1, 12), m2 = rng.pick([10, 20, 25, 40, 50])
    if (goal === 'kp') {
      const exp = exploreBlk('Khám phá các chữ số La Mã (I, V, X) từ 1 đến 20:', {
        badge: 'Quan sát mẫu · Chữ số La Mã',
        example: 'I = 1 · V = 5 · X = 10 · IV = 4 · IX = 9',
        steps: [
          'Ba chữ số La Mã cơ bản cần nhớ: I (một), V (năm), X (mười).',
          'Viết I bên PHẢI V hoặc X thì CỘNG thêm 1: VI = 6, XI = 11, XII = 12.',
          'Viết I bên TRÁI V hoặc X thì BỚT đi 1: IV = 4, IX = 9, XIV = 14, XIX = 19.',
        ],
        rule: 'Mỗi kí hiệu I, X chỉ viết liên tiếp tối đa 3 lần (III = 3; không viết IIII cho số 4 mà viết IV).',
        tryItems: [
          { q: 'Số 14 viết bằng chữ số La Mã là:', a: 'XIV' },
          { q: 'Số La Mã XVIII đọc là:', a: '18 (Mười tám)' },
        ],
      })
      const viz = vizRow('Quan sát đồng hồ mặt số La Mã rồi đọc giờ:', [
        { vizType: 'clock', h: 150, params: { hour: h1, minute: m1, roman: true, showNumbers: true, showAnswerBox: true }, caption: 'Đồng hồ A' },
        { vizType: 'clock', h: 150, params: { hour: h2, minute: m2, roman: true, showNumbers: true, showAnswerBox: true }, caption: 'Đồng hồ B' },
      ])
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        ['Số 9 viết bằng chữ số La Mã là IX.', true],
        ['Số 4 viết bằng chữ số La Mã là IIII.', false],
        ['Số La Mã XX biểu thị số 20.', true],
      ])
      return [exp, viz, tf]
    }
    if (goal === 'hd') {
      const b1 = fillEqs('Đổi các số La Mã sau sang số tự nhiên:', picked.slice(0, 6).map((n) => [`Số La Mã ${ROMAN_20[n]}`, n]))
      const b2 = fillBlanks('Viết số La Mã thích hợp vào chỗ trống:', [
        ['Số 4 viết bằng chữ số La Mã là', 'IV', '.'],
        ['Số 9 viết bằng chữ số La Mã là', 'IX', '.'],
        ['Số 14 viết bằng chữ số La Mã là', 'XIV', '.'],
        ['Số 19 viết bằng chữ số La Mã là', 'XIX', '.'],
      ])
      const mcq = mcqBlk(
        'Khoanh vào chữ đặt trước đáp án đúng:',
        'Thế kỉ hiện tại là thế kỉ XXI (21). Vậy thế kỉ trước đó là thế kỉ thứ mấy theo số La Mã?',
        ['XVIII', 'XIX', 'XX', 'XVII'],
        2,
      )
      return [b1, b2, mcq]
    }
    // lt
    const mBlk = matchBlk(
      'Nối mỗi số La Mã với số tự nhiên tương ứng:',
      picked.slice(0, 4).map((n) => [ROMAN_20[n], String(n)]),
      rng,
    )
    const rmaze = romanMazeBlk('Mê cung Số La Mã: Đánh dấu các số La Mã LỚN HƠN 10 (từ XI đến XX):', [
      { q: 'XI', ok: true }, { q: 'IV', ok: false }, { q: 'IX', ok: false },
      { q: 'XIV', ok: true }, { q: 'XVI', ok: true }, { q: 'VII', ok: false },
      { q: 'VIII', ok: false }, { q: 'XIX', ok: true }, { q: 'XX', ok: true },
    ])
    const quiz = robotQuizBlk(
      'Góc Rô-bốt đố em (Xếp que diêm số La Mã):',
      'Cho phép tính sai xếp bằng que diêm: VI + I = V. Chỉ di chuyển ĐÚNG 1 que diêm để thành phép tính đúng.',
      'Chuyển 1 que từ dấu + sang số V bên phải: VI − I = V (hoặc giữ nguyên VI − I = V).',
    )
    return [mBlk, rmaze, quiz]
  }

  if (kind === 'g3v2_round10_100' || kind === 'g3v2_ch8_rev') {
    const n1 = rng.int(123, 986), n2 = rng.int(1214, 8986), n3 = rng.int(1234, 9467), n4 = rng.int(2150, 9649)
    if (goal === 'kp') {
      const exp = exploreBlk('Khám phá quy tắc Làm tròn số đến hàng chục, hàng trăm:', {
        badge: 'Quan sát mẫu · Quy tắc làm tròn SGK',
        example: `${fmtSp(n2)} → Hàng chục: ${fmtSp(roundSgk(n2, 10))} · Hàng trăm: ${fmtSp(roundSgk(n2, 100))}`,
        steps: [
          'Làm tròn đến hàng chục: xét chữ số hàng ĐƠN VỊ. Nếu < 5 thì làm tròn xuống; nếu ≥ 5 thì làm tròn lên.',
          'Làm tròn đến hàng trăm: xét chữ số hàng CHỤC. Nếu < 5 thì giữ nguyên chữ số hàng trăm; nếu ≥ 5 thì thêm 1 vào hàng trăm (các hàng sau viết 0).',
          `Ví dụ: ${fmtSp(n2)} có hàng chục là ${Math.floor((n2 % 100) / 10)} → làm tròn đến hàng trăm được ${fmtSp(roundSgk(n2, 100))}.`,
        ],
        rule: 'Chữ số hàng liền sau là 0, 1, 2, 3, 4 → làm tròn XUỐNG. Là 5, 6, 7, 8, 9 → làm tròn LÊN.',
        tryItems: [
          { q: `Làm tròn ${n1} đến hàng chục:`, a: String(roundSgk(n1, 10)) },
          { q: `Làm tròn ${fmtSp(n3)} đến hàng trăm:`, a: fmtSp(roundSgk(n3, 100)) },
        ],
      })
      const rm = roundMachineBlk('Cho các số đi qua Cỗ máy làm tròn số rồi viết kết quả đầu ra:', [
        { input: n2, unit: 10, label: 'Làm tròn hàng chục' },
        { input: n3, unit: 100, label: 'Làm tròn hàng trăm' },
      ])
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        ['Khi làm tròn đến hàng chục, nếu chữ số hàng đơn vị là 5 thì ta làm tròn lên.', true],
        [`Làm tròn số ${fmtSp(n2)} đến hàng trăm ta được ${fmtSp(roundSgk(n2, 100))}.`, true],
        ['Làm tròn số 2 438 đến hàng trăm ta được 2 500.', false],
      ])
      return [exp, rm, tf]
    }
    if (goal === 'hd') {
      const b1 = fillEqs('Làm tròn các số sau đến hàng chục:', [
        [`Làm tròn ${n1} đến hàng chục`, roundSgk(n1, 10)],
        [`Làm tròn ${fmtSp(n2)} đến hàng chục`, roundSgk(n2, 10)],
        [`Làm tròn ${fmtSp(n3)} đến hàng chục`, roundSgk(n3, 10)],
        [`Làm tròn ${fmtSp(n4)} đến hàng chục`, roundSgk(n4, 10)],
      ])
      const b2 = fillEqs('Làm tròn các số sau đến hàng trăm:', [
        [`Làm tròn ${n1} đến hàng trăm`, roundSgk(n1, 100)],
        [`Làm tròn ${fmtSp(n2)} đến hàng trăm`, roundSgk(n2, 100)],
        [`Làm tròn ${fmtSp(n3)} đến hàng trăm`, roundSgk(n3, 100)],
        [`Làm tròn ${fmtSp(n4)} đến hàng trăm`, roundSgk(n4, 100)],
      ])
      const w = word1(
        `Một trường tiểu học có ${n1} học sinh. Hỏi nếu làm tròn số học sinh của trường đó đến hàng trăm thì trường có khoảng bao nhiêu học sinh?`,
        [`Số học sinh: ${n1} bạn`, `Làm tròn đến hàng trăm: ? bạn`, ''],
        'Làm tròn số học sinh của trường đến hàng trăm ta được:',
        `${n1} → ${roundSgk(n1, 100)} (học sinh)`,
        `Đáp số: Khoảng ${roundSgk(n1, 100)} học sinh.`,
      )
      return [b1, b2, w]
    }
    // lt
    const cmp = cmpBlk('So sánh số gốc và số sau khi làm tròn (>, <, =):', [
      [roundSgk(n2, 100), n2],
      [roundSgk(n3, 10), n3],
      [roundSgk(n4, 100), roundSgk(n4, 10)],
      [roundSgk(2450, 100), 2500],
    ])
    const pairs = uniqueMatchPairs(rng, 4, (i) => {
      const base = [2340, 4560, 6720, 8180][i] + rng.int(1, 9)
      const r = roundSgk(base, 100)
      return { val: r, left: `Làm tròn ${fmtSp(base)} (hàng trăm)`, right: fmtSp(r) }
    })
    const mBlk = matchBlk('Nối mỗi số với kết quả làm tròn đến hàng trăm tương ứng:', pairs, rng)
    const quiz = robotQuizBlk(
      'Góc Rô-bốt đố em:',
      'Tìm số tự nhiên LỚN NHẤT và BÉ NHẤT sao cho khi làm tròn đến hàng trăm ta đều được 3 500.',
      'Số bé nhất: 3 450 · Số lớn nhất: 3 549.',
    )
    return [cmp, mBlk, quiz]
  }

  // ===== CHỦ ĐỀ 9: CHU VI, DIỆN TÍCH HÌNH PHẲNG (Bài 50 – 53) =====
  if (['g3v2_perimeter', 'g3v2_area_cm2', 'g3v2_area_rect', 'g3v2_ch9_rev'].includes(kind)) {
    const L = rng.int(9, 16), W = rng.int(4, 8), S = rng.int(6, 12)
    const wGrid = rng.int(4, 6), hGrid = rng.int(3, 4)
    const isPeri = kind === 'g3v2_perimeter'

    if (goal === 'kp') {
      const exp = exploreBlk(
        isPeri ? 'Khám phá công thức tính Chu vi hình tam giác, tứ giác, HCN, Hình vuông:' : 'Khám phá khái niệm Diện tích (cm²) và công thức tính Diện tích HCN, Hình vuông:',
        isPeri
          ? {
              badge: 'Quan sát mẫu · Chu vi hình phẳng',
              example: `P(HCN) = (dài + rộng) × 2 · P(HV) = cạnh × 4`,
              steps: [
                'Chu vi hình tam giác, hình tứ giác là TỔNG độ dài các cạnh của hình đó (cùng đơn vị đo).',
                `Chu vi hình chữ nhật dài ${L} cm, rộng ${W} cm: (${L} + ${W}) × 2 = ${(L + W) * 2} (cm).`,
                `Chu vi hình vuông cạnh ${S} cm: ${S} × 4 = ${S * 4} (cm).`,
              ],
              rule: 'Chu vi HCN = (Chiều dài + Chiều rộng) × 2 (cùng đơn vị đo). Chu vi HV = Độ dài một cạnh × 4.',
              tryItems: [
                { q: `Chu vi HCN dài ${L} cm, rộng ${W} cm là:`, a: `${(L + W) * 2} cm` },
                { q: `Chu vi HV cạnh ${S} cm là:`, a: `${S * 4} cm` },
              ],
            }
          : {
              badge: 'Quan sát mẫu · Diện tích (cm²)',
              example: `S(HCN) = dài × rộng · S(HV) = cạnh × cạnh`,
              steps: [
                'Xăng-ti-mét vuông (viết tắt: cm²) là diện tích của một hình vuông có cạnh dài 1 cm.',
                `Hình chữ nhật dài ${L} cm, rộng ${W} cm gồm ${L} × ${W} = ${L * W} ô vuông 1 cm² → Diện tích là ${L * W} cm².`,
                `Hình vuông cạnh ${S} cm có diện tích là ${S} × ${S} = ${S * S} cm².`,
              ],
              rule: 'Diện tích HCN = Chiều dài × Chiều rộng (cùng đơn vị đo). Diện tích HV = Cạnh × Cạnh.',
              tryItems: [
                { q: `Diện tích HCN ${L} cm × ${W} cm là:`, a: `${L * W} cm²` },
                { q: `Diện tích HV cạnh ${S} cm là:`, a: `${S * S} cm²` },
              ],
            },
      )
      const viz = vizRow('Quan sát các hình trên lưới ô vuông 1 cm² và tìm số đo:', [
        { vizType: 'areaGrid', h: 145, params: { shape: 'rect', w: wGrid, h: hGrid }, caption: `Hình CN (${wGrid} cm × ${hGrid} cm)` },
        { vizType: 'areaGrid', h: 145, params: { shape: 'square', w: 4, h: 4 }, caption: 'Hình vuông cạnh 4 cm' },
      ])
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        ['Muốn tính diện tích hình chữ nhật ta lấy chiều dài nhân với chiều rộng (cùng đơn vị đo).', true],
        ['Muốn tính chu vi hình chữ nhật ta lấy chiều dài cộng với chiều rộng rồi nhân với 4.', false],
        ['1 cm² là diện tích của hình vuông có cạnh dài 1 cm.', true],
      ])
      return [exp, viz, tf]
    }
    if (goal === 'hd') {
      const b1 = fillEqs('Tính chu vi và diện tích cơ bản (Số ?):', [
        [`Hình CN dài ${L} cm, rộng ${W} cm → Chu vi`, (L + W) * 2, 'cm'],
        [`Hình CN dài ${L} cm, rộng ${W} cm → Diện tích`, L * W, 'cm²'],
        [`Hình vuông cạnh ${S} cm → Chu vi`, S * 4, 'cm'],
        [`Hình vuông cạnh ${S} cm → Diện tích`, S * S, 'cm²'],
      ])
      const x = rng.int(18, 45), y = rng.int(12, 32)
      const b2 = fillEqs('Tính theo đơn vị xăng-ti-mét vuông (cm²):', [
        [`${x} cm² + ${y} cm²`, x + y, 'cm²'],
        [`${x + y} cm² − ${y} cm²`, x, 'cm²'],
        [`15 cm² × 4`, 60, 'cm²'],
        [`72 cm² : 6`, 12, 'cm²'],
      ])
      const w = isPeri
        ? word1(
            `Một mảnh vườn hình chữ nhật có chiều dài ${L + 10} m, chiều rộng ${W + 4} m. Bác nông dân rào xung quanh mảnh vườn. Hỏi hàng rào dài bao nhiêu mét?`,
            [`Chiều dài: ${L + 10} m`, `Chiều rộng: ${W + 4} m`, `Chu vi (hàng rào): ? m`],
            'Chu vi mảnh vườn (độ dài hàng rào) là:',
            `(${L + 10} + ${W + 4}) × 2 = ${(L + W + 14) * 2} (m)`,
            `Đáp số: ${(L + W + 14) * 2} m.`,
          )
        : word1(
            `Một tấm bìa hình chữ nhật có chiều dài ${L} cm, chiều rộng ${W} cm. Tính diện tích tấm bìa đó.`,
            [`Chiều dài: ${L} cm`, `Chiều rộng: ${W} cm`, `Diện tích: ? cm²`],
            'Diện tích tấm bìa hình chữ nhật là:',
            `${L} × ${W} = ${L * W} (cm²)`,
            `Đáp số: ${L * W} cm².`,
          )
      return [b1, b2, w]
    }
    // lt
    const acmp = areaCompareBlk(
      'Thử thách Cắt – Ghép & So sánh diện tích hai hình (1 ô = 1 cm²):',
      { shape: 'L', w: 5, h: 4, cutW: rng.int(1, 2), cutH: 2 },
      { shape: 'rect', w: rng.int(4, 5), h: 4 },
    )
    const cmp = cmpBlk('So sánh chu vi và diện tích (điền >, <, =):', [
      [`(${L} + ${W}) × 2`, `${S} × 4`],
      [`${L} × ${W}`, `${S} × ${S}`],
      [`(12 + 8) × 2`, `10 × 4`],
      [`12 × 5`, `8 × 8`],
    ])
    const wid = rng.int(5, 8), fac = 3
    const w2 = word2(
      `Một thửa ruộng hình chữ nhật có chiều rộng ${wid} m, chiều dài gấp ${fac} lần chiều rộng. Tính diện tích và chu vi thửa ruộng đó (trình bày phép tính diện tích).`,
      [`Chiều rộng: ${wid} m`, `Chiều dài: gấp ${fac} lần rộng`, `Diện tích: ? m²`],
      'Chiều dài thửa ruộng hình chữ nhật là:', `${wid} × ${fac} = ${wid * fac} (m)`,
      'Diện tích thửa ruộng hình chữ nhật là:', `${wid * fac} × ${wid} = ${wid * wid * fac} (m²)`,
      `Đáp số: ${wid * wid * fac} m².`,
      { mode: 'times', label1: 'Rộng', label2: 'Dài', val1: String(wid), val2: String(fac), unit: 'm', factor: fac, showTotal: false },
    )
    const quiz = robotQuizBlk(
      'Góc Rô-bốt đố em:',
      `Một hình vuông có chu vi là ${S * 4} cm. Tính diện tích của hình vuông đó.`,
      `Cạnh hình vuông là: ${S * 4} : 4 = ${S} cm. Diện tích hình vuông là: ${S} × ${S} = ${S * S} cm².`,
    )
    return [acmp, cmp, w2, quiz]
  }

  // ===== CHỦ ĐỀ 10: CỘNG, TRỪ, NHÂN, CHIA PV 10 000 (Bài 54 – 58) =====
  if (['g3v2_add10k', 'g3v2_sub10k', 'g3v2_mul4x1', 'g3v2_div4x1', 'g3v2_ch10_rev'].includes(kind)) {
    const a1 = rng.int(2345, 5420), b1 = rng.int(1235, 4180)
    const sA = rng.int(5400, 9650), sB = rng.int(1450, 4250)
    const mA = rng.int(1124, 2435), mK = rng.int(2, 4)
    const dK = rng.int(3, 5), dQ = rng.int(1120, 1850), dR = rng.int(1, dK - 1)
    const isDiv = kind === 'g3v2_div4x1' || kind === 'g3v2_ch10_rev'
    const isMul = kind === 'g3v2_mul4x1'
    const isSub = kind === 'g3v2_sub10k'

    if (goal === 'kp') {
      const exp = exploreBlk(
        isDiv
          ? 'Khám phá cách chia số có bốn chữ số cho số có một chữ số:'
          : isMul
            ? 'Khám phá cách nhân số có bốn chữ số với số có một chữ số:'
            : isSub
              ? 'Khám phá quy tắc trừ các số trong phạm vi 10 000:'
              : 'Khám phá quy tắc cộng các số trong phạm vi 10 000:',
        {
          badge: 'Quan sát mẫu · Phạm vi 10 000',
          example: isDiv ? `${dK * dQ + dR} : ${dK} = ${dQ} (dư ${dR})` : isMul ? `${mA} × ${mK} = ${mA * mK}` : isSub ? `${sA} − ${sB} = ${sA - sB}` : `${a1} + ${b1} = ${a1 + b1}`,
          steps: isDiv
            ? ['Đặt tính chia cột dọc, chia lần lượt từ trái sang phải (nghìn → trăm → chục → đơn vị).', 'Nếu lượt chia nào có số bị chia bé hơn số chia thì viết 0 ở thương rồi hạ tiếp hàng sau.', `Kiểm tra: số dư ${dR} luôn bé hơn số chia ${dK}.`]
            : isMul
              ? ['Đặt tính thẳng cột hàng đơn vị.', 'Nhân lần lượt từ phải sang trái: đơn vị → chục → trăm → nghìn.', 'Cộng thêm phần nhớ (nếu có) vào hàng liền trước.']
              : ['Viết hai số sao cho các chữ số cùng hàng (đơn vị, chục, trăm, nghìn) thẳng cột.', `Thực hiện ${isSub ? 'trừ' : 'cộng'} lần lượt từ phải sang trái, chú ý nhớ/trả 1 khi qua 10.`, 'Thử lại kết quả bằng phép tính ngược.'],
          rule: isDiv ? 'Chia từ trái sang phải; mỗi lượt hạ một chữ số.' : 'Cộng, trừ, nhân đặt tính thẳng cột và tính lần lượt từ phải sang trái.',
          tryItems: isDiv
            ? [{ q: '6 000 : 3 =', a: '2 000' }, { q: '8 400 : 4 =', a: '2 100' }]
            : isMul
              ? [{ q: '2 000 × 4 =', a: '8 000' }, { q: '1 200 × 3 =', a: '3 600' }]
              : [{ q: '3 000 + 4 000 =', a: '7 000' }, { q: '9 000 − 5 000 =', a: '4 000' }],
        },
      )
      const seq = cellsBlk('Hoàn thành dãy số tròn nghìn theo quy luật:', [
        { vals: ['2 000', '3 000', '4 000', '5 000', '6 000', '7 000'], blanks: [1, 3, 5], line: true },
      ])
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        isDiv ? [`${dK * dQ} : ${dK} = ${dQ}`, true] : isMul ? [`${mA} × ${mK} = ${mA * mK}`, true] : [`${a1} + ${b1} = ${a1 + b1}`, true],
        ['3 000 × 3 = 6 000', false],
        ['8 000 : 4 = 2 000', true],
      ])
      return [exp, seq, tf]
    }
    if (goal === 'hd') {
      const mental = fillEqs('Tính nhẩm (số tròn nghìn, tròn trăm):', [
        ['3000 + 4000', 7000], ['9000 − 5000', 4000], ['2000 × 4', 8000], ['6000 : 3', 2000],
      ])
      const mainOp = isDiv
        ? longDiv('Đặt tính rồi tính (chia số có 4 chữ số cho 1 chữ số):', [
            [dQ * dK, dK], [dQ * dK + dR, dK], [4826, 2], [6395, 3],
          ])
        : isMul
          ? vertBlock('Đặt tính rồi tính (phép nhân):', [[mA, '×', mK], [rng.int(1205, 3124), '×', 3], [rng.int(1108, 2345), '×', 4], [rng.int(1045, 1925), '×', 5]])
          : isSub
            ? vertBlock('Đặt tính rồi tính (phép trừ):', [[sA, '−', sB], [rng.int(5200, 8900), '−', rng.int(1345, 3890)], [rng.int(6100, 9800), '−', rng.int(2150, 4900)], [9000, '−', rng.int(2345, 5678)]])
            : vertBlock('Đặt tính rồi tính (phép cộng):', [[a1, '+', b1], [rng.int(1450, 4800), '+', rng.int(1320, 4500)], [rng.int(2100, 5200), '+', rng.int(1800, 4200)], [rng.int(3200, 6100), '+', rng.int(1450, 3500)]])
      const w = isDiv
        ? word1(
            `Một đội xe chở ${fmtSp(dK * dQ)} kg cam chia đều lên ${dK} xe tải. Hỏi mỗi xe tải chở bao nhiêu ki-lô-gam cam?`,
            [`Tổng số cam: ${fmtSp(dK * dQ)} kg`, `Chia đều: ${dK} xe`, `Mỗi xe: ? kg`],
            'Số ki-lô-gam cam mỗi xe tải chở là:', `${dK * dQ} : ${dK} = ${dQ} (kg)`, `Đáp số: ${fmtSp(dQ)} kg cam.`,
          )
        : isMul
          ? word1(
              `Mỗi xe tải chở được ${fmtSp(mA)} kg gạo. Hỏi ${mK} xe tải như thế chở được tất cả bao nhiêu ki-lô-gam gạo?`,
              [`1 xe tải: ${fmtSp(mA)} kg`, `${mK} xe tải: ? kg`, ''],
              `Số ki-lô-gam gạo ${mK} xe tải chở được là:`, `${mA} × ${mK} = ${mA * mK} (kg)`, `Đáp số: ${fmtSp(mA * mK)} kg gạo.`,
            )
          : word1(
              isSub
                ? `Một kho nông sản có ${fmtSp(sA)} kg cà phê. Người ta đã xuất đi ${fmtSp(sB)} kg. Hỏi trong kho còn lại bao nhiêu ki-lô-gam cà phê?`
                : `Vụ mùa năm nay, xã A thu hoạch ${fmtSp(a1)} kg thóc, xã B thu hoạch ${fmtSp(b1)} kg thóc. Hỏi cả hai xã thu hoạch tất cả bao nhiêu ki-lô-gam thóc?`,
              isSub ? [`Có: ${fmtSp(sA)} kg`, `Xuất: ${fmtSp(sB)} kg`, `Còn lại: ? kg`] : [`Xã A: ${fmtSp(a1)} kg`, `Xã B: ${fmtSp(b1)} kg`, `Cả hai: ? kg`],
              isSub ? 'Số ki-lô-gam cà phê còn lại là:' : 'Số ki-lô-gam thóc cả hai xã thu hoạch là:',
              isSub ? `${sA} − ${sB} = ${sA - sB} (kg)` : `${a1} + ${b1} = ${a1 + b1} (kg)`,
              `Đáp số: ${fmtSp(isSub ? sA - sB : a1 + b1)} kg.`,
            )
      return [mental, mainOp, w]
    }
    // lt
    const expr = exprBlk('Tính giá trị của biểu thức:', [
      `${rng.int(1200, 3200)} + ${mA} × 2`,
      `(${rng.int(1400, 2000) * 4} − 1600) : 4`,
      `9500 − ${b1} + 1250`,
    ])
    const cmp = cmpBlk('So sánh giá trị biểu thức (điền >, <, =):', [
      [`${a1} + ${b1}`, `${a1 + b1 + 100}`],
      [`${mA} × 2`, `${mA * 2}`],
      [`8000 : 4`, `1000 × 2`],
      [`${sA} − ${sB}`, `${sA - sB - 50}`],
    ])
    const w2 = word2(
      `Một trang trại nuôi gà thu hoạch được ${fmtSp(dQ * dK)} quả trứng trong tuần đầu và tuần sau thu hoạch nhiều hơn tuần đầu 1 200 quả. Hỏi cả hai tuần trang trại thu hoạch được bao nhiêu quả trứng?`,
      [`Tuần 1: ${fmtSp(dQ * dK)} quả`, `Tuần 2: nhiều hơn 1 200 quả`, `Cả hai tuần: ? quả`],
      'Số quả trứng thu hoạch tuần sau là:', `${dQ * dK} + 1200 = ${dQ * dK + 1200} (quả)`,
      'Tổng số quả trứng cả hai tuần thu hoạch là:', `${dQ * dK} + ${dQ * dK + 1200} = ${(dQ * dK) * 2 + 1200} (quả)`,
      `Đáp số: ${fmtSp((dQ * dK) * 2 + 1200)} quả trứng.`,
    )
    const ciph = cipherBlk(rng, ['2000 × 3', '8400 : 4', '4500 + 1500', '9000 − 2500', '1200 × 4', '6300 : 3'])
    return [expr, cmp, w2, ciph]
  }

  // ===== CHỦ ĐỀ 11: CÁC SỐ ĐẾN 100 000 & LÀM TRÒN HÀNG NGHÌN, CHỤC NGHÌN (Bài 59 – 62) =====
  if (['g3v2_num100k', 'g3v2_cmp100k', 'g3v2_round1k_10k', 'g3v2_ch11_rev'].includes(kind)) {
    const nums = Array.from({ length: 4 }, () => rng.int(12345, 96543))
    const isRound = kind === 'g3v2_round1k_10k' || kind === 'g3v2_ch11_rev'
    if (goal === 'kp') {
      const n0 = nums[0]
      const exp = exploreBlk(
        isRound ? 'Khám phá quy tắc Làm tròn số đến hàng nghìn, hàng chục nghìn:' : 'Khám phá cấu tạo và so sánh các số đến 100 000:',
        isRound
          ? {
              badge: 'Quan sát mẫu · Làm tròn nghìn & chục nghìn',
              example: `${fmtSp(n0)} → Hàng nghìn: ${fmtSp(roundSgk(n0, 1000))} · Chục nghìn: ${fmtSp(roundSgk(n0, 10000))}`,
              steps: [
                'Làm tròn đến hàng nghìn: xét chữ số hàng TRĂM (< 5 làm tròn xuống; ≥ 5 làm tròn lên).',
                'Làm tròn đến hàng chục nghìn: xét chữ số hàng NGHÌN (< 5 làm tròn xuống; ≥ 5 làm tròn lên).',
                'Ví dụ thực tế: Sân vận động Mỹ Đình có 40 192 chỗ ngồi → làm tròn đến hàng chục nghìn được khoảng 40 000 chỗ ngồi.',
              ],
              rule: 'Xét chữ số ngay bên phải hàng cần làm tròn: 0–4 giữ nguyên (xuống), 5–9 tăng thêm 1 (lên).',
              tryItems: [
                { q: `Làm tròn ${fmtSp(nums[1])} đến hàng nghìn:`, a: fmtSp(roundSgk(nums[1], 1000)) },
                { q: `Làm tròn ${fmtSp(nums[2])} đến hàng chục nghìn:`, a: fmtSp(roundSgk(nums[2], 10000)) },
              ],
            }
          : {
              badge: 'Quan sát mẫu · Số có 5 chữ số',
              example: `${fmtSp(n0)} = ${fmtSp(Math.floor(n0 / 10000) * 10000)} + ${fmtSp(Math.floor((n0 % 10000) / 1000) * 1000)} + ${n0 % 1000}`,
              steps: [
                'Số có 5 chữ số gồm 5 hàng: Chục nghìn, Nghìn, Trăm, Chục, Đơn vị.',
                `Số ${fmtSp(n0)} đọc là: "${readVnNumber(n0)}".`,
                '10 chục nghìn bằng 100 000 (một trăm nghìn).',
              ],
              rule: 'So sánh số đến 100 000: số nào nhiều chữ số hơn thì lớn hơn; cùng 5 chữ số thì so sánh từ hàng chục nghìn trở xuống.',
              tryItems: [
                { q: `Chữ số hàng chục nghìn của ${fmtSp(nums[1])} là:`, a: String(Math.floor(nums[1] / 10000)) },
                { q: 'Số liền sau của 99 999 là:', a: '100 000' },
              ],
            },
      )
      const second = isRound
        ? roundMachineBlk('Cho các số đi qua Cỗ máy làm tròn số rồi viết kết quả:', [
            { input: nums[0], unit: 1000, label: 'Làm tròn hàng nghìn' },
            { input: nums[1], unit: 10000, label: 'Làm tròn chục nghìn' },
          ])
        : placeValueBlk('Hoàn thành bảng cấu tạo số có 5 chữ số (đến 100 000):', [
            { num: nums[0], hide: 'read' },
            { num: nums[1], hide: 'num' },
            { num: nums[2], hide: 'digits' },
          ])
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        ['Làm tròn số 40 192 đến hàng chục nghìn ta được 40 000.', true],
        ['Khi làm tròn số 36 400 đến hàng chục nghìn, ta làm tròn xuống thành 30 000.', false],
        ['Số 100 000 lớn hơn mọi số có 5 chữ số.', true],
      ])
      return [exp, second, tf]
    }
    if (goal === 'hd') {
      const b1 = isRound
        ? fillEqs('Làm tròn các số sau đến hàng nghìn:', nums.map((n) => [`Làm tròn ${fmtSp(n)} đến hàng nghìn`, roundSgk(n, 1000)]))
        : fillBlanks('Phân tích các số có 5 chữ số thành tổng các hàng:', nums.map((n) => {
            const tt = Math.floor(n / 10000) * 10000, th = Math.floor((n % 10000) / 1000) * 1000
            return [`${fmtSp(n)} = ${fmtSp(tt)} +`, th, `+ ${n % 1000}`]
          }))
      const b2 = fillEqs('Làm tròn các số sau đến hàng chục nghìn:', nums.map((n) => [`Làm tròn ${fmtSp(n)} đến hàng chục nghìn`, roundSgk(n, 10000)]))
      const mcq = mcqBlk(
        'Khoanh vào chữ đặt trước đáp án đúng:',
        'Sân vận động quốc gia Mỹ Đình có sức chứa 40 192 chỗ ngồi. Chữ số 4 trong số 40 192 có giá trị là:',
        ['400', '4 000', '40 000', '40'],
        2,
      )
      return [b1, b2, mcq]
    }
    // lt
    const cmp = cmpBlk('So sánh các số trong phạm vi 100 000 (>, <, =):', [
      [nums[0], nums[1]],
      [roundSgk(nums[2], 1000), nums[2]],
      [99999, 100000],
      [roundSgk(nums[3], 10000), nums[3]],
    ])
    const pairs = uniqueMatchPairs(rng, 4, (i) => {
      const n = [24300, 48700, 62400, 87600][i] + rng.int(10, 99)
      const r = roundSgk(n, 10000)
      return { val: r, left: `Làm tròn ${fmtSp(n)} (chục nghìn)`, right: fmtSp(r) }
    })
    const mBlk = matchBlk('Nối mỗi số với kết quả làm tròn đến hàng chục nghìn:', pairs, rng)
    const maze = buildMaze(
      rng,
      'Mê cung 100 000: Tìm đường đi qua các số LỚN HƠN 50 000:',
      () => fmtSp(rng.int(51000, 98500)),
      () => fmtSp(rng.int(12000, 49500)),
      'bee',
    )
    const quiz = robotQuizBlk(
      'Góc Rô-bốt đố em:',
      'Viết số lớn nhất có 5 chữ số khác nhau và số bé nhất có 5 chữ số khác nhau.',
      'Số lớn nhất: 98 765 · Số bé nhất: 10 234.',
    )
    return [cmp, mBlk, maze, quiz]
  }

  // ===== CHỦ ĐỀ 12: CỘNG, TRỪ TRONG PHẠM VI 100 000 (Bài 63 – 65) =====
  if (['g3v2_add100k', 'g3v2_sub100k', 'g3v2_ch12_rev'].includes(kind)) {
    const isSub = kind === 'g3v2_sub100k'
    const a1 = rng.int(24500, 52000), b1 = rng.int(12345, 42000)
    const sA = rng.int(54000, 96500), sB = rng.int(14500, 42500)
    if (goal === 'kp') {
      const exp = exploreBlk(
        isSub ? 'Khám phá phép trừ các số trong phạm vi 100 000:' : 'Khám phá phép cộng các số trong phạm vi 100 000:',
        {
          badge: 'Quan sát mẫu · Cộng trừ đến 100 000',
          example: isSub ? `${fmtSp(sA)} − ${fmtSp(sB)} = ${fmtSp(sA - sB)}` : `${fmtSp(a1)} + ${fmtSp(b1)} = ${fmtSp(a1 + b1)}`,
          steps: [
            'Đặt tính sao cho các chữ số cùng hàng (đơn vị, chục, trăm, nghìn, chục nghìn) thẳng cột.',
            `Thực hiện ${isSub ? 'trừ' : 'cộng'} lần lượt từ phải sang trái.`,
            `Chú ý nhớ (hoặc trả) sang hàng liền trước khi có nhớ.`,
          ],
          rule: 'Quy tắc cộng, trừ số có 5 chữ số giống như số có 4 chữ số: thẳng cột và tính từ phải sang trái.',
          tryItems: [
            { q: '30 000 + 50 000 =', a: '80 000' },
            { q: '90 000 − 40 000 =', a: '50 000' },
          ],
        },
      )
      const seq = cellsBlk('Điền số tròn chục nghìn còn thiếu trên tia số:', [
        { vals: ['20 000', '30 000', '40 000', '50 000', '60 000', '70 000'], blanks: [1, 3, 4], line: true },
      ])
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        ['40 000 + 50 000 = 90 000', true],
        ['80 000 − 30 000 = 40 000', false],
        ['Khi trừ hai số có 5 chữ số, ta đặt các chữ số cùng hàng thẳng cột với nhau.', true],
      ])
      return [exp, seq, tf]
    }
    if (goal === 'hd') {
      const mental = fillEqs('Tính nhẩm (số tròn chục nghìn, tròn nghìn):', [
        ['30000 + 40000', 70000], ['80000 − 30000', 50000], ['45000 + 5000', 50000], ['70000 − 20000', 50000],
      ])
      const pairs = Array.from({ length: 4 }, (_, i) => {
        const useSub = isSub || (kind === 'g3v2_ch12_rev' && i % 2 === 1)
        if (useSub) {
          const a = rng.int(48000, 96500), b = rng.int(12345, a - 6000)
          return [a, '−', b]
        }
        return [rng.int(14500, 52000), '+', rng.int(12345, 44000)]
      })
      const vert = vertBlock('Đặt tính rồi tính:', pairs)
      const w = isSub
        ? word1(
            `Một sân vận động có ${fmtSp(sA)} chỗ ngồi, đã bán ra ${fmtSp(sB)} vé xem bóng đá. Hỏi còn lại bao nhiêu chỗ ngồi chưa bán vé?`,
            [`Tổng chỗ ngồi: ${fmtSp(sA)}`, `Đã bán: ${fmtSp(sB)} vé`, `Còn lại: ? chỗ`],
            'Số chỗ ngồi chưa bán vé là:', `${sA} − ${sB} = ${sA - sB} (chỗ)`, `Đáp số: ${fmtSp(sA - sB)} chỗ ngồi.`,
          )
        : word1(
            `Quý I công ty xuất khẩu ${fmtSp(a1)} kg gạo, Quý II xuất khẩu ${fmtSp(b1)} kg gạo. Hỏi cả hai quý công ty xuất khẩu bao nhiêu ki-lô-gam gạo?`,
            [`Quý I: ${fmtSp(a1)} kg`, `Quý II: ${fmtSp(b1)} kg`, `Cả hai quý: ? kg`],
            'Số ki-lô-gam gạo cả hai quý xuất khẩu là:', `${a1} + ${b1} = ${a1 + b1} (kg)`, `Đáp số: ${fmtSp(a1 + b1)} kg gạo.`,
          )
      return [mental, vert, w]
    }
    // lt
    const expr = exprBlk('Tính giá trị của biểu thức:', [
      `${a1} + ${b1} − 10000`,
      `${sA} − (${sB} + 5000)`,
      `100000 − 35000 − 25000`,
    ])
    const spot = spotFixBlk('Giúp Rô-bốt kiểm tra và sửa phép đặt tính cộng/trừ:', [
      { a: String(a1), b: String(b1), op: '+', shown: String(a1 + b1 - 100), misaligned: false },
      { a: String(sA), b: String(sB), op: '−', shown: String(sA - sB), misaligned: false },
      { a: '42500', b: '18700', op: '+', shown: '51200', misaligned: false },
    ])
    const q1 = rng.int(22000, 36000), diff = rng.int(4500, 9500)
    const w2 = word2(
      `Tháng Một nhà máy sản xuất được ${fmtSp(q1)} đôi giày. Tháng Hai sản xuất được nhiều hơn tháng Một ${fmtSp(diff)} đôi giày. Hỏi cả hai tháng nhà máy sản xuất được bao nhiêu đôi giày?`,
      [`Tháng 1: ${fmtSp(q1)} đôi`, `Tháng 2: nhiều hơn ${fmtSp(diff)} đôi`, `Cả hai tháng: ? đôi`],
      'Số đôi giày tháng Hai sản xuất được là:', `${q1} + ${diff} = ${q1 + diff} (đôi)`,
      'Số đôi giày cả hai tháng sản xuất được là:', `${q1} + ${q1 + diff} = ${q1 * 2 + diff} (đôi)`,
      `Đáp số: ${fmtSp(q1 * 2 + diff)} đôi giày.`,
      { mode: 'more', label1: 'Tháng 1', label2: 'Tháng 2', val1: fmtSp(q1), val2: fmtSp(diff), unit: 'đôi', showTotal: true },
    )
    const pyr = pyramidBlk('Thử thách Tháp cộng 4 tầng (đơn vị nghìn):', {
      mode: 'pyramid',
      base: [1000, 2000, 3000, 1500],
    })
    return [expr, spot, w2, pyr]
  }

  // ===== CHỦ ĐỀ 13: ĐỒNG HỒ, THÁNG – NĂM, TIỀN VIỆT NAM (Bài 66 – 69) =====
  if (['g3v2_clock_month', 'g3v2_calendar_time', 'g3v2_money', 'g3v2_ch13_rev'].includes(kind)) {
    const h1 = rng.int(1, 10), m1 = rng.pick([7, 13, 18, 24, 37, 43, 52])
    const h2 = rng.int(1, 10), m2 = rng.pick([47, 50, 53, 55])
    const month = rng.pick([3, 5, 6, 9, 10, 11]), hi = rng.int(10, 22)
    const setA = [rng.pick([20000, 50000, 100000]), rng.pick([10000, 20000]), rng.pick([2000, 5000])]
    const setB = [rng.pick([50000, 100000, 200000]), rng.pick([20000, 50000]), rng.pick([1000, 2000, 5000])]
    const isMoney = kind === 'g3v2_money' || kind === 'g3v2_ch13_rev'

    if (goal === 'kp') {
      const exp = exploreBlk(
        isMoney ? 'Khám phá các mệnh giá Tiền Việt Nam (1 000 đ – 500 000 đ):' : 'Khám phá cách xem đồng hồ chính xác đến từng phút và Tháng – Năm:',
        isMoney
          ? {
              badge: 'Quan sát mẫu · Tiền Việt Nam',
              example: '10 000 đ · 20 000 đ · 50 000 đ · 100 000 đ',
              steps: [
                'Nhận biết các tờ tiền Việt Nam qua màu sắc, kích thước và con số mệnh giá in trên tờ tiền.',
                'Muốn tính tổng số tiền trong ví, ta cộng mệnh giá các tờ tiền lại với nhau.',
                'Khi mua hàng, tiền thừa nhận lại = Tiền đưa cho cô bán hàng − Tổng tiền hàng.',
              ],
              rule: 'Kiểm tra kĩ số chữ số 0 khi tính toán tiền Việt Nam (10 000 đ khác 100 000 đ).',
              tryItems: [
                { q: '2 tờ 20 000 đ + 1 tờ 10 000 đ =', a: '50 000 đ' },
                { q: 'Đưa 50 000 đ, mua hết 35 000 đ → Trả lại:', a: '15 000 đ' },
              ],
            }
          : {
              badge: 'Quan sát mẫu · Giờ phút & Tháng năm',
              example: `${h2} giờ ${m2} phút = ${h2 + 1} giờ kém ${60 - m2} phút`,
              steps: [
                'Mặt đồng hồ chia 60 vạch phút: mỗi vạch nhỏ ứng với 1 phút, từ số này đến số liền sau là 5 phút.',
                'Khi kim phút vượt quá số 6 (từ phút 31 đến 59), ta có 2 cách đọc: đọc "giờ hơn" hoặc "giờ kém".',
                'Các tháng có 31 ngày: 1, 3, 5, 7, 8, 10, 12. Các tháng có 30 ngày: 4, 6, 9, 11. Tháng 2 có 28 hoặc 29 ngày.',
              ],
              rule: '1 giờ = 60 phút · 1 năm = 12 tháng · Giờ kém = (giờ + 1) giờ kém (60 − phút) phút.',
              tryItems: [
                { q: `${h2} giờ ${m2} phút còn gọi là:`, a: `${h2 + 1} giờ kém ${60 - m2} phút` },
                { q: 'Tháng 4 và tháng 6 có bao nhiêu ngày?', a: '30 ngày' },
              ],
            },
      )
      const viz = isMoney
        ? vizRow('Quan sát các tờ tiền Việt Nam trong mỗi ví rồi tính tổng:', [
            { vizType: 'vnMoney', h: 125, params: { bills: setA }, caption: 'Ví tiền A' },
            { vizType: 'vnMoney', h: 125, params: { bills: setB }, caption: 'Ví tiền B' },
          ])
        : vizRow('Quan sát đồng hồ (60 vạch phút) và tờ lịch tháng:', [
            { vizType: 'clock', h: 155, params: { hour: h1, minute: m1, roman: false, showNumbers: true, showAnswerBox: true }, caption: 'Đồng hồ A (phút lẻ)' },
            { vizType: 'calendar', h: 165, params: { month, year: 2026, highlightDay: hi }, caption: `Lịch tháng ${month}/2026` },
          ])
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', isMoney
        ? [
            ['Một tờ 50 000 đồng đổi được 5 tờ 10 000 đồng.', true],
            ['Hai tờ 20 000 đồng có giá trị bằng một tờ 50 000 đồng.', false],
            ['Tờ tiền 100 000 đồng có giá trị lớn hơn tờ 50 000 đồng.', true],
          ]
        : [
            [`${h2} giờ ${m2} phút còn gọi là ${h2 + 1} giờ kém ${60 - m2} phút.`, true],
            ['Tháng 7 và tháng 8 đều có 31 ngày.', true],
            ['Tháng 6 có 31 ngày.', false],
          ])
      return [exp, viz, tf]
    }
    if (goal === 'hd') {
      const mo1 = rng.pick([1, 3, 5, 7, 8, 10, 12]), mo2 = rng.pick([4, 6, 9, 11])
      const b1 = isMoney
        ? fillEqs('Đổi tiền và tính tổng số tiền (Số ?):', [
            ['20000 đ + 50000 đ', 70000, 'đ'],
            ['100000 đ − 35000 đ', 65000, 'đ'],
            ['15000 đ × 2', 30000, 'đ'],
            ['50000 đ − 18000 đ', 32000, 'đ'],
          ])
        : fillEqs('Điền số ngày của các tháng và đổi giờ – phút:', [
            [`Tháng ${mo1} có`, DAYS_IN_MONTH[mo1], 'ngày'],
            [`Tháng ${mo2} có`, DAYS_IN_MONTH[mo2], 'ngày'],
            ['1 giờ có', 60, 'phút'],
            ['Tháng 2 (năm không nhuận) có', 28, 'ngày'],
          ])
      const b2 = fillBlanks('Viết tiếp cho đúng:', [
        [`${h2} giờ ${m2} phút còn gọi là ${h2 + 1} giờ kém`, 60 - m2, 'phút.'],
        ['Một năm có tất cả', 12, 'tháng.'],
        ['2 tờ 50 000 đồng bằng', 100000, 'đồng.'],
        ['1 tuần lễ có', 7, 'ngày.'],
      ])
      const startH = rng.int(7, 9), startM = rng.pick([15, 20, 25]), dur = rng.pick([25, 30, 35])
      const endT = startH * 60 + startM + dur
      const w = word1(
        `Tiết học Toán bắt đầu lúc ${startH} giờ ${startM} phút và kéo dài ${dur} phút. Hỏi tiết học Toán kết thúc lúc mấy giờ mấy phút?`,
        [`Bắt đầu: ${startH} giờ ${startM} phút`, `Kéo dài: ${dur} phút`, `Kết thúc: ? giờ ? phút`],
        'Tiết học Toán kết thúc lúc:',
        `${startH} giờ ${startM} phút + ${dur} phút = ${Math.floor(endT / 60)} giờ ${endT % 60} phút`,
        `Đáp số: ${Math.floor(endT / 60)} giờ ${endT % 60} phút.`,
      )
      return [b1, b2, w]
    }
    // lt
    const market = miniMarketBlk('Quầy hàng Siêu thị mini: Tính tổng tiền mua và tiền thừa:', [
      { name: 'Quyển truyện tranh', price: rng.pick([16000, 18000, 22000]) },
      { name: 'Hộp bút màu 12 cây', price: rng.pick([24000, 26000, 28000]) },
      { name: 'Bộ thước ê ke', price: rng.pick([8000, 10000, 12000]) },
    ], 100000)
    const mBlk = matchBlk('Nối hai cách đọc giờ giống nhau:', [
      ['7 giờ 50 phút', '8 giờ kém 10 phút'],
      ['9 giờ 45 phút', '10 giờ kém 15 phút'],
      ['4 giờ 55 phút', '5 giờ kém 5 phút'],
      ['11 giờ 40 phút', '12 giờ kém 20 phút'],
    ], rng)
    const price1 = rng.pick([12000, 15000, 18000]), price2 = rng.pick([8000, 10000, 14000]), paid = 50000
    const w2 = word2(
      `An đi nhà sách mua 1 quyển truyện giá ${fmtSp(price1)} đồng và 1 hộp bút màu giá ${fmtSp(price2)} đồng. An đưa cô bán hàng tờ ${fmtSp(paid)} đồng. Hỏi cô bán hàng phải trả lại An bao nhiêu tiền?`,
      [`Truyện: ${fmtSp(price1)} đ`, `Bút màu: ${fmtSp(price2)} đ`, `Đưa ${fmtSp(paid)} đ · Trả lại: ? đ`],
      'Tổng số tiền An mua truyện và bút màu là:', `${price1} + ${price2} = ${price1 + price2} (đồng)`,
      'Số tiền cô bán hàng phải trả lại An là:', `${paid} − ${price1 + price2} = ${paid - price1 - price2} (đồng)`,
      `Đáp số: ${fmtSp(paid - price1 - price2)} đồng.`,
    )
    const quiz = robotQuizBlk(
      'Góc Rô-bốt đố em:',
      'Nếu ngày 28 tháng 4 là thứ Ba thì ngày Quốc tế Lao động 1 tháng 5 cùng năm đó là thứ mấy?',
      'Tháng 4 có 30 ngày: 29/4 (Thứ Tư), 30/4 (Thứ Năm) → Ngày 1/5 là Thứ Sáu.',
    )
    return [market, mBlk, w2, quiz]
  }

  // ===== CHỦ ĐỀ 14: NHÂN, CHIA TRONG PHẠM VI 100 000 (Bài 70 – 72) =====
  if (['g3v2_mul5x1', 'g3v2_div5x1', 'g3v2_ch14_rev'].includes(kind)) {
    const isDiv = kind === 'g3v2_div5x1' || kind === 'g3v2_ch14_rev'
    const mA = rng.int(11234, 24500), mK = rng.int(2, 4)
    const dK = rng.int(3, 5), dQ = rng.int(11200, 18500), dR = rng.int(1, dK - 1)
    if (goal === 'kp') {
      const exp = exploreBlk(
        isDiv ? 'Khám phá phép chia số có năm chữ số cho số có một chữ số:' : 'Khám phá phép nhân số có năm chữ số với số có một chữ số:',
        {
          badge: 'Quan sát mẫu · Nhân chia đến 100 000',
          example: isDiv ? `${dK * dQ + dR} : ${dK} = ${dQ} (dư ${dR})` : `${mA} × ${mK} = ${mA * mK}`,
          steps: isDiv
            ? ['Thực hiện chia lần lượt từ trái sang phải (chục nghìn → nghìn → trăm → chục → đơn vị).', 'Nếu lượt chia đầu tiên chữ số hàng chục nghìn < số chia thì lấy 2 chữ số đầu để chia.', `Số dư cuối cùng luôn bé hơn số chia (${dR} < ${dK}).`]
            : ['Đặt tính thẳng cột hàng đơn vị.', 'Nhân lần lượt từ phải sang trái qua 5 hàng: đơn vị → chục → trăm → nghìn → chục nghìn.', 'Cộng phần nhớ vào kết quả nhân ở hàng liền trước.'],
          rule: isDiv ? 'Chia từ trái sang phải; hạ từng chữ số một và kiểm tra số dư < số chia.' : 'Nhân từ phải sang trái; viết thẳng cột các hàng.',
          tryItems: isDiv
            ? [{ q: '60 000 : 3 =', a: '20 000' }, { q: '84 000 : 4 =', a: '21 000' }]
            : [{ q: '20 000 × 4 =', a: '80 000' }, { q: '12 000 × 3 =', a: '36 000' }],
        },
      )
      const seq = cellsBlk('Hoàn thành dãy số tròn chục nghìn:', [
        { vals: ['10 000', '20 000', '30 000', '40 000', '50 000'], blanks: [1, 3], line: true },
      ])
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        ['20 000 × 4 = 80 000', true],
        ['90 000 : 3 = 3 000', false],
        ['Trong phép chia cho 5, số dư lớn nhất có thể là 4.', true],
      ])
      return [exp, seq, tf]
    }
    if (goal === 'hd') {
      const mental = fillEqs('Tính nhẩm (số tròn chục nghìn, tròn nghìn):', [
        ['20000 × 3', 60000], ['15000 × 2', 30000], ['80000 : 4', 20000], ['60000 : 3', 20000],
      ])
      const mainOp = isDiv
        ? longDiv('Đặt tính rồi tính (chia số có 5 chữ số cho 1 chữ số):', [
            [dQ * dK, dK], [dQ * dK + dR, dK], [48624, 4], [75318, 6],
          ])
        : vertBlock('Đặt tính rồi tính (nhân số có 5 chữ số với 1 chữ số):', [
            [mA, '×', mK], [rng.int(12045, 31214), '×', 3], [rng.int(10524, 23145), '×', 4], [rng.int(10234, 18456), '×', 5],
          ])
      const w = isDiv
        ? word1(
            `Một nhà máy sản xuất được ${fmtSp(dK * dQ)} lít nước khoáng, đóng đều vào ${dK} bồn chứa lớn. Hỏi mỗi bồn chứa bao nhiêu lít nước khoáng?`,
            [`Tổng: ${fmtSp(dK * dQ)} l`, `Đóng đều: ${dK} bồn`, `Mỗi bồn: ? l`],
            'Số lít nước khoáng trong mỗi bồn là:', `${dK * dQ} : ${dK} = ${dQ} (l)`, `Đáp số: ${fmtSp(dQ)} lít nước khoáng.`,
          )
        : word1(
            `Mỗi thùng hàng chứa ${fmtSp(mA)} chiếc khẩu trang y tế. Hỏi ${mK} thùng hàng như thế chứa tất cả bao nhiêu chiếc khẩu trang?`,
            [`1 thùng: ${fmtSp(mA)} chiếc`, `${mK} thùng: ? chiếc`, ''],
            `Số chiếc khẩu trang trong ${mK} thùng là:`, `${mA} × ${mK} = ${mA * mK} (chiếc)`, `Đáp số: ${fmtSp(mA * mK)} chiếc.`,
          )
      return [mental, mainOp, w]
    }
    // lt
    const expr = exprBlk('Tính giá trị của biểu thức:', [
      `${rng.int(12000, 24000)} + ${rng.int(10200, 15400)} × 3`,
      `(${rng.int(12000, 16000) * 4} − 12000) : 4`,
      `96000 : 3 − 14500`,
    ])
    const cmp = cmpBlk('So sánh giá trị hai biểu thức (>, <, =):', [
      [`20000 × 3`, `15000 × 4`],
      [`84000 : 4`, `20000`],
      [`${mA} × 2`, `${mA * 2 + 100}`],
      [`90000 : 3`, `60000 : 2`],
    ])
    const per = rng.int(12000, 18000), cnt = 4, sold = 15000
    const w2 = word2(
      `Một kho lương thực nhập về ${cnt} chuyến xe, mỗi chuyến chở ${fmtSp(per)} kg gạo. Sau đó kho xuất đi ${fmtSp(sold)} kg gạo để cứu trợ. Hỏi trong kho còn lại bao nhiêu ki-lô-gam gạo?`,
      [`Nhập: ${cnt} chuyến × ${fmtSp(per)} kg`, `Xuất: ${fmtSp(sold)} kg`, `Còn lại: ? kg`],
      'Số ki-lô-gam gạo kho nhập về là:', `${per} × ${cnt} = ${per * cnt} (kg)`,
      'Số ki-lô-gam gạo còn lại trong kho là:', `${per * cnt} − ${sold} = ${per * cnt - sold} (kg)`,
      `Đáp số: ${fmtSp(per * cnt - sold)} kg gạo.`,
    )
    const ciph = cipherBlk(rng, ['12000 × 2', '60000 : 3', '15000 × 4', '84000 : 4', '25000 × 3', '90000 : 5'])
    return [expr, cmp, w2, ciph]
  }

  // ===== CHỦ ĐỀ 15: THỐNG KÊ & XÁC SUẤT (Bài 73 – 75) =====
  if (['g3v2_stats_table', 'g3v2_probability', 'g3v2_stats_exp'].includes(kind)) {
    const vals = [rng.int(18, 35), rng.int(22, 42), rng.int(16, 38), rng.int(25, 48)]
    const sum = vals.reduce((a, b) => a + b, 0)
    const maxV = Math.max(...vals), maxIdx = vals.indexOf(maxV)
    const minV = Math.min(...vals), minIdx = vals.indexOf(minV)
    const isProb = kind === 'g3v2_probability'
    const cols = ['Lớp 3A', 'Lớp 3B', 'Lớp 3C', 'Lớp 3D']

    if (goal === 'kp') {
      const exp = exploreBlk(
        isProb ? 'Khám phá Khả năng xảy ra của một sự kiện (Chắc chắn / Có thể / Không thể):' : 'Khám phá cách đọc và lập Bảng số liệu thống kê:',
        isProb
          ? {
              badge: 'Quan sát mẫu · Xác suất cơ bản',
              example: 'Chắc chắn · Có thể · Không thể',
              steps: [
                'CHẮC CHẮN: Sự kiện luôn luôn xảy ra (ví dụ: lấy bi từ hộp toàn bi đỏ thì chắc chắn được bi đỏ).',
                'CÓ THỂ: Sự kiện có khả năng xảy ra hoặc không (ví dụ: tung đồng xu có thể ra mặt sấp hoặc mặt ngửa).',
                'KHÔNG THỂ: Sự kiện tuyệt đối không bao giờ xảy ra (ví dụ: gieo xúc xắc 6 mặt không thể ra mặt 8 chấm).',
              ],
              rule: 'Dựa vào các phần tử thực tế có trong hộp/túi để phán đoán Chắc chắn, Có thể hay Không thể.',
              tryItems: [
                { q: 'Gieo xúc xắc 6 mặt, ra mặt < 7 chấm là:', a: 'Chắc chắn' },
                { q: 'Hộp chỉ có bi xanh, lấy được bi đỏ là:', a: 'Không thể' },
              ],
            }
          : {
              badge: 'Quan sát mẫu · Bảng số liệu',
              example: 'Hàng 1: Tên đơn vị · Hàng 2: Số liệu tương ứng',
              steps: [
                'Thu thập và phân loại đối tượng theo nhóm, dùng gạch kiểm đếm rồi ghi thành số.',
                'Đọc bảng theo cột dọc để biết số lượng của từng nhóm.',
                'So sánh các số liệu trong hàng để tìm nhóm nhiều nhất, ít nhất và tính tổng.',
              ],
              rule: 'Bảng số liệu giúp trình bày thông tin rõ ràng, dễ so sánh và tính tổng nhanh.',
              tryItems: [
                { q: `Trong dãy số ${vals.join(', ')}, số lớn nhất là:`, a: String(maxV) },
                { q: `Hiệu giữa số lớn nhất và bé nhất là:`, a: String(maxV - minV) },
              ],
            },
      )
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        ['Khi tung một đồng xu, chắc chắn mặt ngửa sẽ xuất hiện.', false],
        ['Trong hộp chỉ có bút chì, không thể lấy ra được chiếc thước kẻ.', true],
        ['Quan sát bảng số liệu ta có thể biết ngay nhóm nào có số lượng nhiều nhất và ít nhất.', true],
      ])
      const mcq = mcqBlk(
        'Khoanh vào chữ đặt trước đáp án đúng:',
        'Trong hộp có 4 quả bóng đỏ và 2 quả bóng vàng. Lấy ngẫu nhiên 1 quả bóng, khả năng lấy được bóng xanh là:',
        ['Chắc chắn', 'Có thể', 'Không thể', 'Chưa xác định'],
        2,
      )
      return [exp, tf, mcq]
    }
    if (goal === 'hd') {
      const st = statsTableBlk('Quan sát bảng số liệu thống kê rồi trả lời các câu hỏi:', {
        headers: ['Đơn vị', ...cols],
        rows: [['Số cây xanh trồng được', ...vals.map(String)]],
        questions: [
          { q: 'Lớp nào trồng được nhiều cây nhất?', ans: `${cols[maxIdx]} (${maxV} cây)` },
          { q: 'Lớp nhiều nhất hơn lớp ít nhất bao nhiêu cây?', ans: `${maxV - minV} cây` },
          { q: 'Cả 4 lớp trồng được tất cả bao nhiêu cây xanh?', ans: `${sum} cây` },
        ],
      })
      const f = fillEqs('Tính nhanh từ bảng số liệu trên (Số ?):', [
        [`Tổng cây của ${cols[0]} và ${cols[1]}`, vals[0] + vals[1], 'cây'],
        [`Tổng cây của ${cols[2]} và ${cols[3]}`, vals[2] + vals[3], 'cây'],
        [`Tổng cây của cả 4 lớp`, sum, 'cây'],
        [`Hiệu số cây nhiều nhất và ít nhất`, maxV - minV, 'cây'],
      ])
      const w = word1(
        `Tổ Một quyên góp được ${vals[0]} quyển truyện, Tổ Hai quyên góp được ${vals[1]} quyển truyện. Hỏi cả hai tổ quyên góp được bao nhiêu quyển truyện?`,
        [`Tổ 1: ${vals[0]} quyển`, `Tổ 2: ${vals[1]} quyển`, `Cả hai tổ: ? quyển`],
        'Số quyển truyện cả hai tổ quyên góp được là:', `${vals[0]} + ${vals[1]} = ${vals[0] + vals[1]} (quyển)`,
        `Đáp số: ${vals[0] + vals[1]} quyển truyện.`,
      )
      return [st, f, w]
    }
    // lt
    const pb = probBoxBlk('Đánh dấu ✓ vào khả năng xảy ra của mỗi sự kiện sau:', [
      { text: 'Gieo xúc xắc 6 mặt, xuất hiện mặt có số chấm nhỏ hơn 7.', ans: 'Chắc chắn' },
      { text: 'Gieo xúc xắc 6 mặt, xuất hiện mặt có 5 chấm.', ans: 'Có thể' },
      { text: 'Gieo xúc xắc 6 mặt, xuất hiện mặt có 8 chấm.', ans: 'Không thể' },
    ])
    const cmp = cmpBlk('So sánh tổng số liệu giữa các nhóm (điền >, <, =):', [
      [`${vals[0]} + ${vals[1]}`, `${vals[2]} + ${vals[3]}`],
      [`${vals[0]} + ${vals[2]}`, `${vals[1]} + ${vals[3]}`],
      [`${maxV} − ${minV}`, `15`],
      [`${sum}`, `100`],
    ])
    const quiz = robotQuizBlk(
      'Góc Rô-bốt đố em:',
      'Trong túi có 3 viên bi đỏ và 2 viên bi xanh. Không nhìn vào túi, cần lấy ra ÍT NHẤT bao nhiêu viên bi để CHẮC CHẮN có 1 viên bi màu đỏ?',
      'Trường hợp xấu nhất lấy hết 2 viên bi xanh trước, viên thứ 3 chắc chắn là bi đỏ. Vậy cần lấy ít nhất 3 viên bi.',
    )
    return [pb, cmp, quiz]
  }

  // ===== CHỦ ĐỀ 16: ÔN TẬP CUỐI NĂM (Bài 76 – 81) =====
  const n1 = rng.int(14250, 89650), n2 = rng.int(12345, 95432)
  const d = rng.int(3, 6), q = rng.int(11200, 15400), r = rng.int(1, d - 1)
  const price = rng.pick([14000, 16000, 18000]), qty = rng.int(2, 4), paid = 100000

  if (goal === 'kp') {
    const exp = exploreBlk('Hệ thống kiến thức trọng tâm Toán 3 – Chuẩn bị Kiểm tra Cuối năm:', {
      badge: 'Quan sát mẫu · Tổng hợp Toán 3',
      example: `100 000 · Chu vi, Diện tích · Đồng hồ, Tiền VN`,
      steps: [
        'Số học: Đọc, viết, so sánh, làm tròn và cộng, trừ, nhân, chia trong phạm vi 100 000.',
        'Hình học & Đo lường: Chu vi & diện tích hình chữ nhật, hình vuông; đồng hồ 60 vạch, lịch tháng, tiền Việt Nam.',
        'Thống kê & Xác suất: Đọc bảng số liệu, nhận biết Chắc chắn / Có thể / Không thể.',
      ],
      rule: 'Đọc kĩ đề, tính cẩn thận từng bước và soát lại đơn vị ở Đáp số.',
      tryItems: [
        { q: `Làm tròn ${fmtSp(n1)} đến hàng nghìn:`, a: fmtSp(roundSgk(n1, 1000)) },
        { q: 'Hình vuông cạnh 7 cm có diện tích:', a: '49 cm²' },
      ],
    })
    const pv = placeValueBlk('Ôn tập bảng cấu tạo số đến 100 000:', [
      { num: n1, hide: 'read' },
      { num: n2, hide: 'num' },
    ])
    const viz = vizRow('Quan sát hình học, đồng hồ La Mã và tiền Việt Nam:', [
      { vizType: 'areaGrid', h: 130, params: { shape: 'rect', w: rng.int(4, 6), h: rng.int(3, 4) }, caption: 'Diện tích (1 ô = 1 cm²)' },
      { vizType: 'clock', h: 130, params: { hour: rng.int(1, 11), minute: rng.pick([18, 27, 43, 52]), roman: true, showNumbers: true, showAnswerBox: true }, caption: 'Đồng hồ La Mã' },
      { vizType: 'vnMoney', h: 130, params: { bills: [50000, 20000, 10000] }, caption: 'Tính tổng số tiền' },
    ])
    const tf = tfBlk('Kiểm tra nhanh kiến thức Cuối năm — Đúng ghi Đ, sai ghi S:', [
      ['Chu vi hình vuông bằng độ dài một cạnh nhân với 4.', true],
      ['Diện tích hình chữ nhật bằng chiều dài cộng chiều rộng nhân 2.', false],
      ['Số La Mã XIX biểu thị số 19.', true],
    ])
    return [exp, pv, viz, tf]
  }

  if (goal === 'hd') {
    const vert = vertBlock('Đặt tính rồi tính (cộng, trừ, nhân trong phạm vi 100 000):', [
      [rng.int(24500, 52000), '+', rng.int(12345, 38000)],
      [rng.int(58000, 96000), '−', rng.int(14500, 42000)],
      [rng.int(12045, 24500), '×', 3],
      [rng.int(11200, 21500), '×', 4],
    ])
    const ldiv = longDiv('Đặt tính rồi tính (phép chia trong phạm vi 100 000):', [
      [d * q, d], [d * q + r, d], [48624, 4], [75318, 6],
    ])
    const w = word1(
      `Một sân chơi hình chữ nhật có chiều dài 24 m, chiều rộng 15 m. Tính chu vi của sân chơi đó.`,
      ['Chiều dài: 24 m', 'Chiều rộng: 15 m', 'Chu vi: ? m'],
      'Chu vi của sân chơi hình chữ nhật là:',
      '(24 + 15) × 2 = 78 (m)',
      'Đáp số: 78 m.',
    )
    return [vert, ldiv, w]
  }

  // lt (Luyện tập tổng hợp cuối năm)
  const expr = exprBlk('Tính giá trị của biểu thức:', [
    `${rng.int(12500, 24500)} + ${rng.int(1050, 2450)} × 4`,
    `(${rng.int(10000, 13000) * 5} − 15000) : 5`,
    `84000 : 4 + 16500`,
  ])
  const cmp = cmpBlk('So sánh giá trị biểu thức (điền >, <, =):', [
    [n1, n2],
    [roundSgk(n1, 1000), n1],
    ['25000 × 4', '100000'],
    ['60000 : 3', '10000 × 2'],
  ])
  const w2 = word2(
    `Mẹ mua ${qty} hộp sữa, mỗi hộp giá ${fmtSp(price)} đồng. Mẹ đưa cho cô thu ngân tờ ${fmtSp(paid)} đồng. Hỏi cô thu ngân phải trả lại mẹ bao nhiêu tiền?`,
    [`Mua: ${qty} hộp × ${fmtSp(price)} đ`, `Đưa: ${fmtSp(paid)} đ`, `Trả lại: ? đ`],
    `Số tiền mẹ mua ${qty} hộp sữa là:`, `${price} × ${qty} = ${price * qty} (đồng)`,
    'Số tiền cô thu ngân phải trả lại mẹ là:', `${paid} − ${price * qty} = ${paid - price * qty} (đồng)`,
    `Đáp số: ${fmtSp(paid - price * qty)} đồng.`,
  )
  const ciph = cipherBlk(rng, ['15000 × 2', '80000 : 4', '45000 + 25000', '90000 − 35000', '12000 × 5', '72000 : 6'])
  return [expr, cmp, w2, ciph]
}
