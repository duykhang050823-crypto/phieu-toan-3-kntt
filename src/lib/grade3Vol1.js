// Kho sinh bài tập động chuẩn SGK Toán 3 – Kết nối tri thức với cuộc sống (Tập 1: Chủ đề 1–7, Bài 1–44)
// Phân hóa rạch ròi 3 mục tiêu tiết học:
//   - kp (Khám phá): Khung quan sát mẫu (explore) + Trực quan / Bảng quy luật (placevalue, vizrow, cells) + Nhận diện nhanh (truefalse / mcq)
//   - hd (Hoạt động): Tính nhẩm / Đổi đơn vị (fill eq) + Thực hành chuẩn (vertical, longdiv, mulwheel, fill eq2) + Bài toán lời văn 1 bước (word)
//   - lt (Luyện tập): Biểu thức / So sánh (expr, compare) + Tương tác ngược (match, racechain, pyramid, spotfix) + Vận dụng 2 bước / chia có dư (word2) + Thử thách (cipher, maze, robotquiz)
import { makeRng } from './rng'
import {
  NAMES, UNITS_OBJ, buildMaze, cellsBlk, cipherBlk, cmpBlk, exploreBlk, exprBlk,
  fillBlanks, fillEqs, fmtSp, longDiv, matchBlk, mcqBlk, mulWheelBlk, placeValueBlk,
  pyramidBlk, raceChainBlk, readVnNumber, robotQuizBlk, spotFixBlk, tfBlk,
  uniqueMatchPairs, vertBlock, vizRow, word1, word2,
} from './grade3Helpers'

/* ============================================================================
 * BỘ SINH PHÂN HÓA CHO CÁC BÀI BẢNG NHÂN – BẢNG CHIA (Bài 4, 5, 6, 9, 10, 11, 12)
 * ============================================================================ */
function genMulDivTable(rng, tables, goal) {
  const t = () => rng.pick(tables)
  const mainT = tables[0]
  const altT = tables[tables.length - 1]
  const nm = rng.pick(NAMES)
  const [obj, unit] = rng.pick(UNITS_OBJ)

  if (goal === 'kp') {
    const k = rng.int(3, 5)
    const sumStr = Array.from({ length: k }, () => String(mainT)).join(' + ')
    const f1 = rng.int(4, 8)
    const exp = exploreBlk(`Khám phá cách lập bảng nhân ${mainT} và bảng chia ${mainT}:`, {
      badge: 'Quan sát mẫu · Lập bảng',
      example: `${mainT} × ${k} = ${mainT * k}  →  ${mainT * k} : ${mainT} = ${k}`,
      steps: [
        `Mỗi tấm thẻ có ${mainT} chấm tròn. Lấy ${k} tấm thẻ: ${sumStr} = ${mainT * k}.`,
        `Ta viết thành phép nhân: ${mainT} × ${k} = ${mainT * k}. Thêm ${mainT} đơn vị sẽ được tích liền sau (${mainT} × ${k + 1} = ${mainT * (k + 1)}).`,
        `Từ phép nhân ${mainT} × ${k} = ${mainT * k}, ta lập được phép chia tương ứng: ${mainT * k} : ${mainT} = ${k}.`,
      ],
      rule: `Trong bảng nhân ${mainT}, hai tích liên tiếp hơn kém nhau đúng ${mainT} đơn vị. Phép chia là phép tính ngược của phép nhân.`,
      tryItems: [
        { q: `${mainT} × ${f1} =`, a: `${mainT * f1}` },
        { q: `${mainT * (f1 + 1)} : ${mainT} =`, a: `${f1 + 1}` },
      ],
    })

    const seqStart = mainT * rng.int(1, 3)
    const tableRule = cellsBlk(`Hoàn thành dãy số đếm thêm ${mainT} (bảng nhân ${mainT}):`, [
      {
        vals: Array.from({ length: 6 }, (_, i) => seqStart + i * mainT),
        blanks: [2, 4, 5],
        line: true,
      },
    ])

    const a1 = t(), b1 = rng.int(3, 9)
    const viz = vizRow('Quan sát tam giác tích số rồi điền số còn thiếu:', [
      { vizType: 'flowCalc', h: 112, params: { mode: 'triangle', top: a1 * b1, left: a1, right: b1, hide: 'top' }, caption: `Tìm tích (${a1} × ${b1})` },
      { vizType: 'flowCalc', h: 112, params: { mode: 'triangle', top: altT * (b1 > 2 ? b1 - 1 : 4), left: altT, right: b1 > 2 ? b1 - 1 : 4, hide: 'right' }, caption: `Tìm thương` },
    ])

    const c1 = rng.int(3, 8), c2 = rng.int(4, 9)
    const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
      [`${mainT} × ${c1} = ${mainT * c1}`, true],
      [`${altT * c2} : ${altT} = ${c2 + 1}`, false],
      [`Nếu ${mainT} × ${c2} = ${mainT * c2} thì ${mainT * c2} : ${mainT} = ${c2}.`, true],
    ])
    return [exp, tableRule, viz, tf]
  }

  if (goal === 'hd') {
    const used = new Set()
    const eqs = []
    let guard = 0
    while (eqs.length < 6 && guard++ < 60) {
      const a = t(), b = rng.int(2, 9)
      const isDiv = eqs.length >= 3
      const key = isDiv ? `d_${a * b}_${a}` : `m_${a}_${b}`
      if (used.has(key)) continue
      used.add(key)
      eqs.push(isDiv ? [`${a * b} : ${a}`, b] : [`${a} × ${b}`, a * b])
    }
    const mental = fillEqs(`Tính nhẩm theo bảng nhân, bảng chia ${tables.join('; ')}:`, eqs)

    const wheel = mulWheelBlk(`Hoàn thành vòng quay nhân – chia với ${mainT}:`, [
      { op: '×', factor: mainT, nums: rng.shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 6) },
      { op: ':', factor: altT, nums: rng.shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 6).map((x) => x * altT) },
    ])

    const u1 = rng.int(3, 9), u2 = rng.int(2, 8), u3 = rng.int(3, 9), u4 = rng.int(2, 9)
    const findUnk = fillBlanks('Tìm số thích hợp điền vào ô trống:', [
      [`${mainT} ×`, u1, `= ${mainT * u1}`],
      ['', altT * u2, `: ${altT} = ${u2}`],
      ['', u3, `× ${mainT} = ${mainT * u3}`],
      [`${altT * u4} :`, altT, `= ${u4}`],
    ])

    const per = t(), boxes = rng.int(4, 9)
    const isDivWord = rng.int(0, 1) === 1
    const w = isDivWord
      ? word1(
          `${nm} có ${per * boxes} ${obj}, chia đều vào ${per} hộp. Hỏi mỗi hộp có bao nhiêu ${obj}?`,
          [`Có tất cả: ${per * boxes} ${obj}`, `Chia đều: ${per} hộp`, `Mỗi hộp: ? ${obj}`],
          `Số ${obj} trong mỗi hộp là:`,
          `${per * boxes} : ${per} = ${boxes} (${unit})`,
          `Đáp số: ${boxes} ${obj}.`,
        )
      : word1(
          `Mỗi hộp có ${per} ${obj}. Hỏi ${boxes} hộp như thế có tất cả bao nhiêu ${obj}?`,
          [`1 hộp: ${per} ${obj}`, `${boxes} hộp: ? ${obj}`, ''],
          `Số ${obj} trong ${boxes} hộp là:`,
          `${per} × ${boxes} = ${per * boxes} (${unit})`,
          `Đáp số: ${per * boxes} ${obj}.`,
        )
    return [mental, wheel, findUnk, w]
  }

  // goal === 'lt' (Luyện tập)
  const f1 = rng.int(3, 8), f2 = rng.int(4, 9), addV = rng.int(12, 45)
  const cmp = cmpBlk('So sánh giá trị hai biểu thức (điền >, <, =):', [
    [`${mainT} × ${f1} + ${addV}`, `${mainT * f1 + addV + rng.pick([-5, 0, 5])}`],
    [`${altT * f2} : ${altT}`, `${mainT} × 2`],
    [`${mainT} × ${f2}`, `${mainT} × ${f2 - 1} + ${mainT}`],
    [`${altT} × ${f1} − ${altT}`, `${altT * (f1 - 1) + 2}`],
  ])

  const pairs = uniqueMatchPairs(rng, 4, () => {
    const a = t(), b = rng.int(2, 9)
    const val = a * b
    const alt = val + rng.int(5, 25)
    return { val, left: `${a} × ${b}`, right: `${alt} − ${alt - val}` }
  })
  const mBlk = matchBlk('Nối hai phép tính có cùng kết quả:', pairs, rng)

  const per = mainT, boxes = rng.int(4, 8), extra = rng.int(6, 18)
  const w2 = word2(
    `Cô giáo chuẩn bị ${boxes} túi quà, mỗi túi có ${per} ${obj} và còn thừa ${extra} ${obj} ở ngoài. Hỏi cô giáo có tất cả bao nhiêu ${obj}?`,
    [`${boxes} túi, mỗi túi: ${per} ${obj}`, `Còn thừa: ${extra} ${obj}`, `Có tất cả: ? ${obj}`],
    `Số ${obj} trong ${boxes} túi quà là:`, `${per} × ${boxes} = ${per * boxes} (${unit})`,
    `Số ${obj} cô giáo có tất cả là:`, `${per * boxes} + ${extra} = ${per * boxes + extra} (${unit})`,
    `Đáp số: ${per * boxes + extra} ${obj}.`,
  )

  const cStart = rng.int(3, 7)
  const mid1 = cStart * mainT
  const chain = raceChainBlk('Đường đua tính nhanh — Hoàn thành chuỗi 4 chặng:', cStart, [
    { label: `× ${mainT}`, op: 'mul', val: mainT },
    { label: `+ ${mainT * 2}`, op: 'add', val: mainT * 2 },
    { label: `: ${mainT}`, op: 'div', val: mainT },
    { label: `× ${altT}`, op: 'mul', val: altT },
  ])
  void mid1
  return [cmp, mBlk, w2, chain]
}

/* ============================================================================
 * BỘ SINH PHÂN HÓA CHO TẬP 1 (Bài 1 → Bài 44)
 * ============================================================================ */
export function generateGrade3Vol1(kind, goal, seed) {
  const rng = makeRng(seed)

  // ===== CHỦ ĐỀ 1: ÔN TẬP VÀ BỔ SUNG (Bài 1 – 8) =====
  if (kind === 'g3_num1000') {
    const nums = Array.from({ length: 4 }, () => rng.int(123, 987))
    if (goal === 'kp') {
      const n0 = nums[0]
      const h = Math.floor(n0 / 100), t = Math.floor((n0 % 100) / 10), u = n0 % 10
      const exp = exploreBlk('Khám phá cấu tạo số có ba chữ số:', {
        badge: 'Quan sát mẫu · Hàng trăm – chục – đơn vị',
        example: `${n0} = ${h * 100} + ${t * 10} + ${u}`,
        steps: [
          `Số ${n0} gồm ${h} trăm, ${t} chục và ${u} đơn vị.`,
          `Đọc số từ hàng cao đến hàng thấp: "${readVnNumber(n0)}".`,
          `Viết thành tổng các trăm, chục, đơn vị: ${n0} = ${h * 100} + ${t * 10} + ${u}.`,
        ],
        rule: 'Mỗi số có ba chữ số đều được tạo bởi ba hàng: Trăm, Chục và Đơn vị.',
        tryItems: [
          { q: `Số ${nums[1]} có chữ số hàng trăm là:`, a: String(Math.floor(nums[1] / 100)) },
          { q: `Số liền sau của ${nums[2]} là:`, a: String(nums[2] + 1) },
        ],
      })
      const pv = placeValueBlk('Hoàn thành bảng cấu tạo, viết và đọc số sau:', [
        { num: nums[0], hide: 'read' },
        { num: nums[1], hide: 'num' },
        { num: nums[2], hide: 'digits' },
      ])
      const start = rng.int(2, 6) * 100 + rng.int(1, 5) * 10
      const step = rng.pick([1, 5, 10])
      const seq = cellsBlk('Điền số còn thiếu trên tia số (theo quy luật tăng đều):', [
        { vals: Array.from({ length: 6 }, (_, i) => start + i * step), blanks: [1, 3, 5], line: true },
      ])
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        [`Số ${nums[3]} gồm ${Math.floor(nums[3] / 100)} trăm, ${Math.floor((nums[3] % 100) / 10)} chục và ${nums[3] % 10} đơn vị.`, true],
        ['Số lớn nhất có ba chữ số là 990.', false],
        ['Số 1 000 gồm 10 trăm.', true],
      ])
      return [exp, pv, seq, tf]
    }
    if (goal === 'hd') {
      const f1 = fillBlanks('Viết mỗi số sau thành tổng các trăm, chục, đơn vị:', nums.map((n) => {
        const h = Math.floor(n / 100) * 100, t = Math.floor((n % 100) / 10) * 10, u = n % 10
        return [`${n} = ${h} +`, t, `+ ${u}`]
      }))
      const f2 = fillEqs('Tìm số liền trước, số liền sau và tính nhanh:', [
        [`Số liền trước của ${nums[0]}`, nums[0] - 1],
        [`Số liền sau của ${nums[1]}`, nums[1] + 1],
        [`${Math.floor(nums[2] / 100) * 100} + ${nums[2] % 100}`, nums[2]],
        [`${Math.floor(nums[3] / 100) * 100} + ${Math.floor((nums[3] % 100) / 10) * 10}`, Math.floor(nums[3] / 10) * 10],
      ])
      const a = rng.int(210, 420), b = rng.int(120, 280)
      const w = word1(
        `Khối lớp 3 có ${a} học sinh nam và ${b} học sinh nữ. Hỏi khối lớp 3 có tất cả bao nhiêu học sinh?`,
        [`HS nam: ${a} bạn`, `HS nữ: ${b} bạn`, `Tất cả: ? bạn`],
        'Số học sinh khối lớp 3 có tất cả là:',
        `${a} + ${b} = ${a + b} (học sinh)`,
        `Đáp số: ${a + b} học sinh.`,
      )
      return [f1, f2, w]
    }
    // lt
    const cmp = cmpBlk('So sánh các số và biểu thức (điền >, <, =):', [
      [nums[0], nums[1]],
      [`${Math.floor(nums[2] / 100) * 100} + ${nums[2] % 100}`, nums[2]],
      [`${nums[3]} − 10`, nums[3] - 20],
      [`500 + 300`, 800],
    ])
    const pairs = uniqueMatchPairs(rng, 4, (i) => {
      const n = nums[i] || rng.int(150, 950)
      const h = Math.floor(n / 100) * 100, rest = n % 100
      return { val: n, left: `${h} + ${rest}`, right: String(n) }
    })
    const mBlk = matchBlk('Nối tổng các hàng với số có ba chữ số tương ứng:', pairs, rng)
    const maze = buildMaze(
      rng,
      'Mê cung số học: Giúp chú ong tìm đường về tổ qua các ô có số LỚN HƠN 500:',
      () => rng.int(510, 980),
      () => rng.int(120, 490),
      'bee',
    )
    const d = rng.shuffle([2, 4, 7, 9]).slice(0, 3).sort((a, b) => b - a)
    const quiz = robotQuizBlk(
      'Góc thử thách tư duy:',
      `Từ ba thẻ chữ số ${d[2]}, ${d[0]}, ${d[1]}, hãy lập số lớn nhất và số bé nhất có 3 chữ số khác nhau rồi tính hiệu của hai số đó.`,
      `Số lớn nhất: ${d[0]}${d[1]}${d[2]} · Số bé nhất: ${d[2]}${d[1]}${d[0]} · Hiệu: ${Number(`${d[0]}${d[1]}${d[2]}`) - Number(`${d[2]}${d[1]}${d[0]}`)}.`,
    )
    return [cmp, mBlk, maze, quiz]
  }

  if (kind === 'g3_addsub1000') {
    const a1 = rng.int(235, 568), b1 = rng.int(128, 385)
    const a2 = rng.int(540, 945), b2 = rng.int(156, 428)
    const a3 = rng.int(312, 624), b3 = rng.int(145, 340)
    const a4 = rng.int(620, 980), b4 = rng.int(235, 489)
    if (goal === 'kp') {
      const exp = exploreBlk('Khám phá quy tắc đặt tính cộng, trừ có nhớ trong phạm vi 1 000:', {
        badge: 'Quan sát mẫu · Cộng trừ có nhớ',
        example: `${a1} + ${b1} = ${a1 + b1}`,
        steps: [
          `Đặt tính sao cho các chữ số cùng hàng thẳng cột với nhau (hàng đơn vị, hàng chục, hàng trăm).`,
          `Cộng (hoặc trừ) lần lượt từ phải sang trái: bắt đầu từ hàng đơn vị, nhớ 1 sang hàng liền trước nếu tổng ≥ 10.`,
          `Kiểm tra lại kết quả: ${a1} + ${b1} = ${a1 + b1}; phép trừ ngược: ${a1 + b1} − ${b1} = ${a1}.`,
        ],
        rule: 'Khi cộng có nhớ phải thêm 1 vào hàng tiếp theo; khi trừ có nhớ phải trả 1 vào hàng tiếp theo.',
        tryItems: [
          { q: `${a1} + 100 =`, a: String(a1 + 100) },
          { q: `${a2} − 100 =`, a: String(a2 - 100) },
        ],
      })
      const s0 = rng.int(2, 5) * 100
      const seq = cellsBlk('Điền số còn thiếu theo quy luật cộng thêm 50:', [
        { vals: [s0, s0 + 50, s0 + 100, s0 + 150, s0 + 200, s0 + 250], blanks: [1, 3, 4], line: true },
      ])
      const tf = tfBlk('Kiểm tra nhanh quy tắc — Đúng ghi Đ, sai ghi S:', [
        [`${a1} + ${b1} = ${a1 + b1}`, true],
        [`${a2} − ${b2} = ${a2 - b2 + 10}`, false],
        ['Khi đặt tính cộng hai số có ba chữ số, ta tính từ trái sang phải.', false],
      ])
      const mcq = mcqBlk(
        'Khoanh vào chữ đặt trước đáp án đúng:',
        `Tổng của ${a3} và ${b3} là:`,
        [String(a3 + b3 - 10), String(a3 + b3), String(a3 + b3 + 10), String(a3 + b3 + 100)],
        1,
      )
      return [exp, seq, tf, mcq]
    }
    if (goal === 'hd') {
      const m1 = rng.int(2, 5) * 100, m2 = rng.int(1, 4) * 100
      const m3 = rng.int(6, 9) * 100, m4 = rng.int(2, 5) * 100
      const mental = fillEqs('Tính nhẩm (tròn trăm, tròn chục):', [
        [`${m1} + ${m2}`, m1 + m2],
        [`${m3} − ${m4}`, m3 - m4],
        [`${m1} + 50`, m1 + 50],
        [`${m3} − 200`, m3 - 200],
      ])
      const vert = vertBlock('Đặt tính rồi tính:', [[a1, '+', b1], [a2, '−', b2], [a3, '+', b3], [a4, '−', b4]])
      const x = rng.int(245, 480), y = rng.int(135, 320)
      const w = word1(
        `Thư viện trường có ${x} quyển truyện tranh và ${y} quyển sách khoa học. Hỏi thư viện có tất cả bao nhiêu quyển sách và truyện?`,
        [`Truyện tranh: ${x} quyển`, `Sách khoa học: ${y} quyển`, `Tất cả: ? quyển`],
        'Số quyển sách và truyện thư viện có tất cả là:',
        `${x} + ${y} = ${x + y} (quyển)`,
        `Đáp số: ${x + y} quyển.`,
      )
      return [mental, vert, w]
    }
    // lt
    const cmp = cmpBlk('So sánh giá trị hai vế (điền >, <, =):', [
      [`${a1} + ${b1}`, `${a1 + b1 + 10}`],
      [`${a2} − ${b2}`, `${a2 - b2}`],
      [`${a3} + 150`, `${a3 + 200} − 50`],
      [`${a4} − 120`, `${a4} − 210`],
    ])
    const spot = spotFixBlk('Giúp Rô-bốt kiểm tra phép đặt tính: Khoanh Đ/S rồi đặt tính lại cho đúng:', [
      { a: String(a1), b: String(b1), op: '+', shown: String(a1 + b1 - 10), misaligned: false },
      { a: String(a2), b: String(b2), op: '−', shown: String(a2 - b2), misaligned: false },
      { a: String(a3), b: String(b3), op: '+', shown: String(a3 + b3 + 100), misaligned: false },
    ])
    const v1 = rng.int(240, 380), d = rng.int(45, 115)
    const w2 = word2(
      `Buổi sáng siêu thị bán được ${v1} kg gạo. Buổi chiều bán được nhiều hơn buổi sáng ${d} kg gạo. Hỏi cả hai buổi siêu thị bán được bao nhiêu ki-lô-gam gạo?`,
      [`Buổi sáng: ${v1} kg`, `Buổi chiều: nhiều hơn ${d} kg`, `Cả hai buổi: ? kg`],
      'Số ki-lô-gam gạo buổi chiều bán được là:', `${v1} + ${d} = ${v1 + d} (kg)`,
      'Số ki-lô-gam gạo cả hai buổi bán được là:', `${v1} + ${v1 + d} = ${v1 * 2 + d} (kg)`,
      `Đáp số: ${v1 * 2 + d} kg gạo.`,
      { mode: 'more', label1: 'Sáng', label2: 'Chiều', val1: String(v1), val2: String(d), unit: 'kg', showTotal: true },
    )
    const pyr = pyramidBlk('Thử thách Tháp cộng 4 tầng (ô trên bằng tổng hai ô dưới kề nó):', {
      mode: 'pyramid',
      base: [rng.int(40, 90), rng.int(50, 95), rng.int(45, 85), rng.int(35, 80)],
    })
    return [cmp, spot, w2, pyr]
  }

  if (kind === 'g3_find_addsub') {
    const x1 = rng.int(24, 65), y1 = rng.int(28, 85)
    const x2 = rng.int(35, 95), y2 = rng.int(15, 45)
    const x3 = rng.int(120, 340), y3 = rng.int(45, 180)
    const x4 = rng.int(240, 520), y4 = rng.int(65, 210)
    if (goal === 'kp') {
      const exp = exploreBlk('Khám phá quy tắc tìm thành phần chưa biết trong phép cộng, trừ:', {
        badge: 'Quan sát mẫu · Thành phần chưa biết',
        example: `? + ${y1} = ${x1 + y1}  →  ? = ${x1 + y1} − ${y1} = ${x1}`,
        steps: [
          `Muốn tìm một số hạng, ta lấy tổng trừ đi số hạng kia: ? = ${x1 + y1} − ${y1} = ${x1}.`,
          `Muốn tìm số bị trừ, ta lấy hiệu cộng với số trừ: ? − ${y2} = ${x2} → ? = ${x2} + ${y2} = ${x2 + y2}.`,
          `Muốn tìm số trừ, ta lấy số bị trừ trừ đi hiệu: ${x2 + y2} − ? = ${x2} → ? = ${x2 + y2} − ${x2} = ${y2}.`,
        ],
        rule: 'Tìm số hạng: Tổng − Số hạng kia · Tìm số bị trừ: Hiệu + Số trừ · Tìm số trừ: Số bị trừ − Hiệu.',
        tryItems: [
          { q: `? + ${y2} = ${x2 + y2}  ⇒  ? =`, a: String(x2) },
          { q: `? − ${y1} = ${x1}  ⇒  ? =`, a: String(x1 + y1) },
        ],
      })
      const viz = vizRow('Quan sát sơ đồ tách – gộp rồi điền số còn thiếu:', [
        { vizType: 'flowCalc', h: 100, params: { mode: 'chain', start: x1, op1: `+ ${y1}`, op2: `− ${y1}` }, caption: 'Cộng rồi trừ ngược lại' },
      ])
      const tf = tfBlk('Nhận diện nhanh quy tắc — Đúng ghi Đ, sai ghi S:', [
        ['Muốn tìm một số hạng, ta lấy tổng trừ đi số hạng kia.', true],
        ['Muốn tìm số bị trừ, ta lấy hiệu trừ đi số trừ.', false],
        ['Muốn tìm số trừ, ta lấy số bị trừ trừ đi hiệu.', true],
      ])
      return [exp, viz, tf]
    }
    if (goal === 'hd') {
      const b1 = fillBlanks('Tìm số hạng chưa biết (Số ?):', [
        ['', x1, `+ ${y1} = ${x1 + y1}`],
        [`${y3} +`, x3, `= ${x3 + y3}`],
        ['', x2, `+ ${y2} = ${x2 + y2}`],
        [`${y4} +`, x4, `= ${x4 + y4}`],
      ])
      const b2 = fillBlanks('Tìm số bị trừ hoặc số trừ chưa biết (Số ?):', [
        ['', x1 + y1, `− ${y1} = ${x1}`],
        [`${x2 + y2} −`, y2, `= ${x2}`],
        ['', x3 + y3, `− ${y3} = ${x3}`],
        [`${x4 + y4} −`, y4, `= ${x4}`],
      ])
      const w = word1(
        `Một cửa hàng buổi sáng bán được ${x1} kg gạo, cả hai buổi bán được ${x1 + y1} kg gạo. Hỏi buổi chiều cửa hàng bán được bao nhiêu ki-lô-gam gạo?`,
        [`Buổi sáng: ${x1} kg`, `Cả hai buổi: ${x1 + y1} kg`, `Buổi chiều: ? kg`],
        'Số ki-lô-gam gạo buổi chiều cửa hàng bán được là:',
        `${x1 + y1} − ${x1} = ${y1} (kg)`,
        `Đáp số: ${y1} kg gạo.`,
      )
      return [b1, b2, w]
    }
    // lt
    const pairs = uniqueMatchPairs(rng, 4, () => {
      const a = rng.int(25, 95), b = rng.int(15, 75)
      return { val: a, left: `${a + b} − ${b}`, right: String(a) }
    })
    const mBlk = matchBlk('Nối phép tính tìm thành phần chưa biết với kết quả đúng:', pairs, rng)
    const cmp = cmpBlk('So sánh hai biểu thức (điền >, <, =):', [
      [`${x3 + y3} − ${y3}`, `${x3}`],
      [`${x1} + ${y1}`, `${x1 + y1 + 10}`],
      [`${x4 + y4} − ${x4}`, `${y4 - 5}`],
      [`${x2 + y2} − ${y2}`, `${x2}`],
    ])
    const chain = raceChainBlk('Hoàn thành đường đua cộng – trừ 4 chặng:', x3, [
      { label: `+ ${y3}`, op: 'add', val: y3 },
      { label: `− ${x1}`, op: 'sub', val: x1 },
      { label: `+ ${y2}`, op: 'add', val: y2 },
      { label: `− ${y1}`, op: 'sub', val: y1 },
    ])
    const quiz = robotQuizBlk(
      'Góc Rô-bốt đố em:',
      `Tìm một số biết rằng nếu lấy số đó cộng thêm ${y1} rồi bớt đi ${y2} thì được kết quả là ${x1 + y1 - y2}.`,
      `Ta tính ngược: ${x1 + y1 - y2} + ${y2} = ${x1 + y1}, rồi ${x1 + y1} − ${y1} = ${x1}. Vậy số cần tìm là ${x1}.`,
    )
    return [mBlk, cmp, chain, quiz]
  }

  if (kind === 'g3_muldiv_2_5') return genMulDivTable(rng, [2, 5], goal)
  if (kind === 'g3_muldiv_3') return genMulDivTable(rng, [3], goal)
  if (kind === 'g3_muldiv_4') return genMulDivTable(rng, [4], goal)

  if (kind === 'g3_geo_meas_rev') {
    const ab = rng.int(4, 9), bc = rng.int(5, 11), cd = rng.int(3, 8)
    if (goal === 'kp') {
      const exp = exploreBlk('Khám phá mối liên hệ đơn vị đo và đặc điểm hình khối:', {
        badge: 'Quan sát mẫu · Hình học & Đo lường',
        example: '1 m = 10 dm = 100 cm · 1 dm = 10 cm',
        steps: [
          `Độ dài đường gấp khúc bằng tổng độ dài các đoạn thẳng tạo nên nó (cùng đơn vị đo).`,
          `Ví dụ: đường gấp khúc ABCD có AB = ${ab} cm, BC = ${bc} cm, CD = ${cd} cm → Độ dài là ${ab} + ${bc} + ${cd} = ${ab + bc + cd} cm.`,
          `Khối lập phương và khối hộp chữ nhật đều có 6 mặt, 8 đỉnh và 12 cạnh.`,
        ],
        rule: 'Khi cộng hoặc trừ các số đo, các đại lượng phải đổi về cùng một đơn vị đo.',
        tryItems: [
          { q: `${ab} dm =`, a: `${ab * 10} cm` },
          { q: `${cd} m =`, a: `${cd * 10} dm` },
        ],
      })
      const viz = vizRow('Quan sát các hình khối và gọi tên đúng:', [
        { vizType: 'geo3dMid', h: 120, params: { mode: 'cube', len: `${ab} cm` }, caption: 'Khối lập phương' },
        { vizType: 'geo3dMid', h: 120, params: { mode: 'box', len: `${bc} cm`, w: `${cd} cm`, h: '3 cm' }, caption: 'Khối hộp chữ nhật' },
      ])
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        ['1 m bằng 100 cm.', true],
        ['Khối trụ có 6 mặt đều là hình vuông.', false],
        ['Độ dài đường gấp khúc gồm 3 đoạn 4 cm, 5 cm, 6 cm là 15 cm.', true],
      ])
      return [exp, viz, tf]
    }
    if (goal === 'hd') {
      const d1 = rng.int(2, 8), m1 = rng.int(2, 6), k1 = rng.int(3, 9), k2 = rng.int(4, 8), l1 = rng.int(14, 26), l2 = rng.int(5, 9)
      const b1 = fillEqs('Đổi đơn vị và tính theo mẫu:', [
        [`${d1} dm`, d1 * 10, 'cm'],
        [`${m1} m`, m1 * 10, 'dm'],
        [`${k1} kg + ${k2} kg`, k1 + k2, 'kg'],
        [`${l1} l − ${l2} l`, l1 - l2, 'l'],
      ])
      const b2 = fillBlanks('Điền số thích hợp vào chỗ chấm:', [
        ['Đường gấp khúc dài', ab + bc + cd, `cm gồm 3 đoạn ${ab} cm, ${bc} cm, ${cd} cm.`],
        ['1 m =', 100, 'cm'],
        ['Khối lập phương có', 6, 'mặt hình vuông bằng nhau.'],
        ['Khối hộp chữ nhật có', 12, 'cạnh và 8 đỉnh.'],
      ])
      const w = word1(
        `Đường gấp khúc ABCD gồm ba đoạn thẳng có độ dài AB = ${ab} cm, BC = ${bc} cm, CD = ${cd} cm. Tính độ dài đường gấp khúc ABCD.`,
        [`AB = ${ab} cm`, `BC = ${bc} cm`, `CD = ${cd} cm · ABCD = ? cm`],
        'Độ dài đường gấp khúc ABCD là:',
        `${ab} + ${bc} + ${cd} = ${ab + bc + cd} (cm)`,
        `Đáp số: ${ab + bc + cd} cm.`,
      )
      return [b1, b2, w]
    }
    // lt
    const cmp = cmpBlk('So sánh các số đo (điền >, <, =):', [
      [`${ab * 10} cm`, `${ab * 10 + 5} cm`],
      [`${bc + cd} kg`, `${bc + cd} kg`],
      [`${ab + bc} l + ${cd} l`, `${ab + bc + cd + 2} l`],
      [`100 cm`, `95 cm`],
    ])
    const mBlk = matchBlk('Nối hai số đo bằng nhau:', [
      ['3 dm', '30 cm'], ['5 m', '50 dm'], ['2 m', '200 cm'], ['70 cm', '7 dm'],
    ], rng)
    const d1 = rng.int(12, 24), d2 = rng.int(8, 16)
    const w2 = word2(
      `Bao gạo thứ nhất cân nặng ${d1} kg. Bao gạo thứ hai nặng hơn bao thứ nhất ${d2} kg. Hỏi cả hai bao gạo cân nặng bao nhiêu ki-lô-gam?`,
      [`Bao 1: ${d1} kg`, `Bao 2: nặng hơn ${d2} kg`, `Cả hai bao: ? kg`],
      'Số ki-lô-gam bao gạo thứ hai cân nặng là:', `${d1} + ${d2} = ${d1 + d2} (kg)`,
      'Số ki-lô-gam cả hai bao gạo cân nặng là:', `${d1} + ${d1 + d2} = ${d1 * 2 + d2} (kg)`,
      `Đáp số: ${d1 * 2 + d2} kg gạo.`,
      { mode: 'more', label1: 'Bao 1', label2: 'Bao 2', val1: String(d1), val2: String(d2), unit: 'kg', showTotal: true },
    )
    const quiz = robotQuizBlk(
      'Góc Rô-bốt đố em:',
      `Một chú kiến bò dọc theo đường gấp khúc gồm 4 đoạn thẳng đều dài ${ab} cm. Hỏi chú kiến đã bò được quãng đường dài bao nhiêu xăng-ti-mét?`,
      `${ab} × 4 = ${ab * 4} cm.`,
    )
    return [cmp, mBlk, w2, quiz]
  }

  if (kind === 'g3_muldiv_0_1') {
    const n1 = rng.int(2, 9), n2 = rng.int(3, 9), n3 = rng.int(2, 8), n4 = rng.int(3, 9)
    if (goal === 'kp') {
      const exp = exploreBlk('Khám phá quy tắc nhân, chia với số 1 và số 0:', {
        badge: 'Quan sát mẫu · Số 1 và số 0',
        example: `${n1} × 1 = ${n1} · ${n1} × 0 = 0 · 0 : ${n2} = 0`,
        steps: [
          `Số nào nhân với 1 cũng bằng chính số đó: ${n1} × 1 = ${n1}; 1 × ${n2} = ${n2}.`,
          `Số nào chia cho 1 cũng bằng chính số đó: ${n3} : 1 = ${n3}.`,
          `Số nào nhân với 0 cũng bằng 0; số 0 chia cho số nào khác 0 cũng bằng 0 (không có phép chia cho 0).`,
        ],
        rule: 'a × 1 = a · a : 1 = a · a × 0 = 0 · 0 : a = 0 (với a khác 0).',
        tryItems: [
          { q: `${n4} × 0 =`, a: '0' },
          { q: `0 : ${n3} =`, a: '0' },
        ],
      })
      const viz = vizRow('Hoàn thành sơ đồ phép tính liên hoàn với 1 và 0:', [
        { vizType: 'flowCalc', h: 98, params: { mode: 'chain', start: n1, op1: '× 1', op2: '× 0' }, caption: 'Nhân với 1 rồi nhân với 0' },
        { vizType: 'flowCalc', h: 98, params: { mode: 'chain', start: n2, op1: ': 1', op2: `+ ${n3}` }, caption: 'Chia cho 1 rồi cộng thêm' },
      ])
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        ['Số nào nhân với 1 cũng bằng chính số đó.', true],
        ['Số nào nhân với 0 cũng bằng 1.', false],
        ['Số 0 chia cho bất kì số nào khác 0 cũng bằng 0.', true],
      ])
      return [exp, viz, tf]
    }
    if (goal === 'hd') {
      const b1 = fillEqs('Tính nhẩm (nhân, chia với 1 và 0):', [
        [`${n1} × 1`, n1], [`1 × ${n2}`, n2], [`${n3} : 1`, n3],
        [`${n4} × 0`, 0], [`0 × ${n1}`, 0], [`0 : ${n2}`, 0],
      ])
      const b2 = fillBlanks('Tìm số thích hợp điền vào ô trống:', [
        [`${n1} ×`, 1, `= ${n1}`],
        [`${n2} ×`, 0, `= 0`],
        ['', 0, `: ${n3} = 0`],
        [`${n4} :`, 1, `= ${n4}`],
      ])
      const w = word1(
        `Có ${n2} chiếc đĩa, mỗi đĩa đựng ${n1} quả cam. Hỏi có tất cả bao nhiêu quả cam?`,
        [`1 đĩa: ${n1} quả cam`, `${n2} đĩa: ? quả cam`, ''],
        'Số quả cam có tất cả là:',
        `${n1} × ${n2} = ${n1 * n2} (quả)`,
        `Đáp số: ${n1 * n2} quả cam.`,
      )
      return [b1, b2, w]
    }
    // lt
    const cmp = cmpBlk('So sánh giá trị hai biểu thức (điền >, <, =):', [
      [`${n1} × 1`, `${n1} + 0`], [`${n2} × 0`, `${n2} − ${n2}`],
      [`0 : ${n3}`, `1 × ${n3}`], [`${n4} : 1`, `${n4} × 1`],
    ])
    const expr = exprBlk('Tính giá trị của biểu thức:', [
      `${n1} × ${n2} + 0 × ${n4}`,
      `${n3} × 5 − ${n3} × 1`,
      `0 : ${n2} + ${n4} : 1`,
    ])
    const ciph = cipherBlk(rng, [
      `${n1} × 1`, `${n2} × 0`, `${n3} : 1`, `${n1} × ${n2}`, `${n4} + 0`, `${n2} × 5`,
    ])
    const quiz = robotQuizBlk(
      'Góc Rô-bốt đố em:',
      `Không cần tính từng phép nhân, hãy tìm nhanh kết quả của biểu thức: 0 × 1 × 2 × 3 × 4 × 5 + ${n4}.`,
      `Tích có thừa số 0 nên bằng 0. Kết quả là 0 + ${n4} = ${n4}.`,
    )
    return [cmp, expr, ciph, quiz]
  }

  // ===== CHỦ ĐỀ 2: BẢNG NHÂN, BẢNG CHIA (Bài 9 – 15) =====
  if (kind === 'g3_muldiv_6') return genMulDivTable(rng, [6], goal)
  if (kind === 'g3_muldiv_7') return genMulDivTable(rng, [7], goal)
  if (kind === 'g3_muldiv_8') return genMulDivTable(rng, [8], goal)
  if (kind === 'g3_muldiv_9') return genMulDivTable(rng, [9], goal)

  if (kind === 'g3_find_muldiv') {
    const a1 = rng.int(3, 9), b1 = rng.int(2, 9)
    const a2 = rng.int(3, 9), b2 = rng.int(2, 9)
    const a3 = rng.int(3, 9), b3 = rng.int(2, 9)
    const a4 = rng.int(3, 9), b4 = rng.int(2, 9)
    if (goal === 'kp') {
      const exp = exploreBlk('Khám phá cách tìm thừa số, số bị chia, số chia chưa biết:', {
        badge: 'Quan sát mẫu · Tìm thành phần × / :',
        example: `? × ${a1} = ${a1 * b1}  →  ? = ${a1 * b1} : ${a1} = ${b1}`,
        steps: [
          `Tìm thừa số chưa biết: lấy tích chia cho thừa số kia (${a1 * b1} : ${a1} = ${b1}).`,
          `Tìm số bị chia chưa biết: lấy thương nhân với số chia (? : ${a2} = ${b2} → ? = ${b2} × ${a2} = ${a2 * b2}).`,
          `Tìm số chia chưa biết: lấy số bị chia chia cho thương (${a3 * b3} : ? = ${b3} → ? = ${a3 * b3} : ${b3} = ${a3}).`,
        ],
        rule: 'Thừa số = Tích : Thừa số kia · Số bị chia = Thương × Số chia · Số chia = Số bị chia : Thương.',
        tryItems: [
          { q: `${a2} × ? = ${a2 * b2}  ⇒  ? =`, a: String(b2) },
          { q: `? : ${a3} = ${b3}  ⇒  ? =`, a: String(a3 * b3) },
        ],
      })
      const viz = vizRow('Quan sát tam giác tích số để tìm thành phần chưa biết:', [
        { vizType: 'flowCalc', h: 112, params: { mode: 'triangle', top: a1 * b1, left: a1, right: b1, hide: 'left' }, caption: 'Tìm thừa số' },
        { vizType: 'flowCalc', h: 112, params: { mode: 'triangle', top: a2 * b2, left: a2, right: b2, hide: 'top' }, caption: 'Tìm số bị chia' },
      ])
      const tf = tfBlk('Nhận diện nhanh quy tắc — Đúng ghi Đ, sai ghi S:', [
        ['Muốn tìm một thừa số, ta lấy tích chia cho thừa số kia.', true],
        ['Muốn tìm số bị chia, ta lấy thương nhân với số chia.', true],
        ['Muốn tìm số chia, ta lấy thương nhân với số bị chia.', false],
      ])
      return [exp, viz, tf]
    }
    if (goal === 'hd') {
      const f1 = fillBlanks('Tìm thừa số chưa biết (Số ?):', [
        ['', b1, `× ${a1} = ${a1 * b1}`], [`${a2} ×`, b2, `= ${a2 * b2}`],
        ['', b3, `× ${a3} = ${a3 * b3}`], [`${a4} ×`, b4, `= ${a4 * b4}`],
      ])
      const f2 = fillBlanks('Tìm số bị chia hoặc số chia chưa biết (Số ?):', [
        ['', a1 * b1, `: ${a1} = ${b1}`], [`${a2 * b2} :`, a2, `= ${b2}`],
        ['', a3 * b3, `: ${a3} = ${b3}`], [`${a4 * b4} :`, a4, `= ${b4}`],
      ])
      const w = word1(
        `Cô giáo chia đều một số quyển vở cho ${a1} bạn, mỗi bạn được ${b1} quyển vở. Hỏi cô giáo có tất cả bao nhiêu quyển vở?`,
        [`Chia cho: ${a1} bạn`, `Mỗi bạn: ${b1} quyển`, `Tất cả: ? quyển`],
        'Số quyển vở cô giáo có tất cả là:',
        `${b1} × ${a1} = ${a1 * b1} (quyển)`,
        `Đáp số: ${a1 * b1} quyển vở.`,
      )
      return [f1, f2, w]
    }
    // lt
    const pairs = uniqueMatchPairs(rng, 4, () => {
      const a = rng.int(3, 9), b = rng.int(2, 9)
      return { val: b, left: `${a * b} : ${a}`, right: String(b) }
    })
    const mBlk = matchBlk('Nối phép tính tìm thành phần chưa biết với giá trị đúng:', pairs, rng)
    const pyr = pyramidBlk('Thử thách Tam giác tích (ô ở cạnh bằng tích hai đỉnh kề nó):', {
      mode: 'triangle',
      tri: [rng.int(3, 7), rng.int(4, 8), rng.int(5, 9)],
    })
    const per = rng.int(6, 9), grp = rng.int(4, 7), left = rng.int(5, 14)
    const w2 = word2(
      `Cô phụ trách chia bánh cho ${grp} tổ, mỗi tổ được ${per} chiếc bánh thì trong hộp vẫn còn lại ${left} chiếc bánh. Hỏi lúc đầu trong hộp có tất cả bao nhiêu chiếc bánh?`,
      [`Đã chia: ${grp} tổ × ${per} chiếc`, `Còn lại: ${left} chiếc`, `Lúc đầu: ? chiếc`],
      `Số chiếc bánh đã chia cho ${grp} tổ là:`, `${per} × ${grp} = ${per * grp} (chiếc)`,
      'Số chiếc bánh lúc đầu trong hộp có là:', `${per * grp} + ${left} = ${per * grp + left} (chiếc)`,
      `Đáp số: ${per * grp + left} chiếc bánh.`,
    )
    const quiz = robotQuizBlk(
      'Góc Rô-bốt đố em:',
      `Một số chia cho ${a1} rồi nhân với 2 thì được ${b1 * 2}. Tìm số ban đầu đó.`,
      `Trước khi nhân 2, số đó là ${b1 * 2} : 2 = ${b1}. Vậy số ban đầu là ${b1} × ${a1} = ${a1 * b1}.`,
    )
    return [mBlk, pyr, w2, quiz]
  }

  if (kind === 'g3_fraction') {
    const partsPool = rng.shuffle([2, 3, 4, 5, 6, 8, 9]).slice(0, 3)
    const shapes = rng.shuffle(['circle', 'square', 'rect', 'hex'])
    const d1 = rng.pick([2, 3, 4, 5]), q1 = rng.int(4, 9)
    const d2 = rng.pick([6, 7, 8, 9]), q2 = rng.int(3, 8)
    const d3 = rng.pick([3, 4, 5, 6]), q3 = rng.int(4, 9)
    const d4 = rng.pick([2, 5, 7, 8]), q4 = rng.int(3, 9)
    if (goal === 'kp') {
      const exp = exploreBlk('Khám phá khái niệm "Một phần mấy" (1/2, 1/3, …, 1/9):', {
        badge: 'Quan sát mẫu · Chia đều thành phần bằng nhau',
        example: `Chia thành ${d1} phần bằng nhau, tô màu 1 phần → 1/${d1}`,
        steps: [
          `Chia một hình (tròn, vuông, chữ nhật) thành ${d1} phần BẰNG NHAU.`,
          `Tô màu 1 phần. Ta nói đã tô màu "một phần ${d1}" của hình đó, viết là 1/${d1}.`,
          `Muốn tìm 1/${d1} của ${d1 * q1}, ta lấy ${d1 * q1} chia cho ${d1}: ${d1 * q1} : ${d1} = ${q1}.`,
        ],
        rule: 'Các phần chia bắt buộc phải BẰNG NHAU. Tìm 1/n của một số, ta lấy số đó chia cho n.',
        tryItems: [
          { q: `Chia bánh thành ${d2} phần bằng nhau, lấy 1 phần là:`, a: `1/${d2}` },
          { q: `1/${d1} của ${d1 * q1} quả cam là:`, a: `${q1} quả` },
        ],
      })
      const viz = vizRow('Quan sát hình vẽ và viết phân số chỉ phần đã tô màu:', partsPool.map((n, i) => ({
        vizType: 'fraction', h: 118, params: { shape: shapes[i], parts: n, hideAnswer: true }, caption: `Hình ${String.fromCharCode(65 + i)}`,
      })))
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        ['Chia một chiếc bánh thành 4 phần bằng nhau, lấy 1 phần thì được 1/4 chiếc bánh.', true],
        ['Chia hình vuông thành 3 phần KHÔNG bằng nhau, tô 1 phần thì vẫn là 1/3 hình vuông.', false],
        [`1/${d1} của ${d1 * q1} bông hoa là ${q1} bông hoa.`, true],
      ])
      return [exp, viz, tf]
    }
    if (goal === 'hd') {
      const b1 = fillEqs('Tìm một phần mấy của một số (Số ?):', [
        [`1/${d1} của ${d1 * q1}`, q1], [`1/${d2} của ${d2 * q2}`, q2],
        [`1/${d3} của ${d3 * q3}`, q3], [`1/${d4} của ${d4 * q4}`, q4],
      ])
      const b2 = fillBlanks('Điền số thích hợp vào chỗ trống:', [
        [`1/${d1} của ${d1 * q1} kg là`, q1, 'kg.'],
        [`1/${d3} của ${d3 * q3} m là`, q3, 'm.'],
        [`1/2 của 60 phút là`, 30, 'phút.'],
        [`1/4 của 24 giờ là`, 6, 'giờ.'],
      ])
      const nm = rng.pick(NAMES)
      const w = word1(
        `${nm} có ${d1 * q1} chiếc nhãn vở. ${nm} đã tặng bạn 1/${d1} số nhãn vở đó. Hỏi ${nm} đã tặng bạn bao nhiêu chiếc nhãn vở?`,
        [`Có: ${d1 * q1} nhãn vở`, `Đã tặng: 1/${d1} số nhãn vở`, `Đã tặng: ? nhãn vở`],
        `Số nhãn vở ${nm} đã tặng bạn là:`,
        `${d1 * q1} : ${d1} = ${q1} (nhãn vở)`,
        `Đáp số: ${q1} chiếc nhãn vở.`,
      )
      return [b1, b2, w]
    }
    // lt
    const cmp = cmpBlk('So sánh (điền >, <, =):', [
      [`${d1 * q1} : ${d1}`, `${d2 * q2} : ${d2}`],
      [`${d3 * q3} : ${d3}`, `${q3}`],
      [`60 : 2`, `60 : 3`],
      [`${d4 * q4} : ${d4}`, `${q4 + 2}`],
    ])
    const pairs = uniqueMatchPairs(rng, 4, () => {
      const d = rng.pick([2, 3, 4, 5, 6, 7, 8, 9]), q = rng.int(3, 9)
      return { val: q, left: `${d * q} : ${d}`, right: `${q}` }
    })
    const mBlk = matchBlk('Nối phép chia tìm một phần mấy với kết quả đúng:', pairs, rng)
    const tot = d1 * q1
    const w2 = word2(
      `Một rổ cam có ${tot} quả cam. Mẹ đã biếu bà 1/${d1} số cam trong rổ. Hỏi trong rổ còn lại bao nhiêu quả cam?`,
      [`Có tất cả: ${tot} quả cam`, `Biếu bà: 1/${d1} số cam`, `Còn lại: ? quả cam`],
      'Số quả cam mẹ đã biếu bà là:', `${tot} : ${d1} = ${q1} (quả)`,
      'Số quả cam còn lại trong rổ là:', `${tot} − ${q1} = ${tot - q1} (quả)`,
      `Đáp số: ${tot - q1} quả cam.`,
    )
    const quiz = robotQuizBlk(
      'Góc Rô-bốt đố em:',
      `Hộp kẹo của Lan có 1/${d3} số kẹo là ${q3} cái. Hỏi cả hộp kẹo của Lan có tất cả bao nhiêu cái kẹo?`,
      `Cả hộp kẹo có: ${q3} × ${d3} = ${q3 * d3} cái kẹo.`,
    )
    return [cmp, mBlk, w2, quiz]
  }

  if (kind === 'g3_ch2_rev') {
    const p1 = rng.pick([3, 4, 6, 8])
    const q1 = rng.int(4, 9)
    if (goal === 'kp') {
      const exp = exploreBlk('Khám phá tổng hợp bảng nhân, chia 6, 7, 8, 9 và 1/n:', {
        badge: 'Quan sát mẫu · Ôn hệ thống',
        example: `7 × 8 = 56 → 56 : 7 = 8 · 1/7 của 56 là 8`,
        steps: [
          `Ghi nhớ các tích lớn trong bảng 6, 7, 8, 9 (như 6 × 7 = 42; 7 × 8 = 56; 8 × 9 = 72).`,
          `Từ một phép nhân lập được hai phép chia tương ứng để kiểm tra ngược.`,
          `Tìm 1/${p1} của một số bằng cách lấy số đó chia cho ${p1}.`,
        ],
        rule: 'Phép nhân, phép chia và tìm một phần mấy liên kết chặt chẽ với nhau qua bảng chia.',
        tryItems: [
          { q: `1/${p1} của ${p1 * q1} là:`, a: String(q1) },
          { q: `8 × 9 =`, a: '72' },
        ],
      })
      const viz = vizRow('Quan sát hình vẽ và sơ đồ rồi điền số thích hợp:', [
        { vizType: 'fraction', h: 112, params: { shape: rng.pick(['circle', 'square', 'rect']), parts: p1, hideAnswer: true }, caption: 'Đã tô màu mấy phần?' },
        { vizType: 'flowCalc', h: 112, params: { mode: 'triangle', top: 56, left: 7, right: 8, hide: rng.pick(['top', 'left', 'right']) }, caption: 'Tam giác tích số' },
      ])
      const tf = tfBlk('Kiểm tra nhanh kiến thức — Đúng ghi Đ, sai ghi S:', [
        ['8 × 7 = 56', true],
        ['54 : 6 = 8', false],
        [`1/${p1} của ${p1 * q1} kg là ${q1} kg.`, true],
      ])
      return [exp, viz, tf]
    }
    if (goal === 'hd') {
      const b1 = fillEqs('Tính nhẩm bảng nhân, bảng chia 6, 7, 8, 9:', [
        [`6 × ${rng.int(3, 9)}`, 0], [`7 × ${rng.int(3, 9)}`, 0], [`8 × ${rng.int(3, 9)}`, 0],
        [`${7 * rng.int(3, 9)} : 7`, 0], [`${8 * rng.int(3, 9)} : 8`, 0], [`${9 * rng.int(3, 9)} : 9`, 0],
      ].map(([l]) => {
        const m = l.match(/(\d+)\s*([×:])\s*(\d+)/)
        return [l, m[2] === '×' ? Number(m[1]) * Number(m[3]) : Number(m[1]) / Number(m[3])]
      }))
      const wheel = mulWheelBlk('Hoàn thành vòng quay nhân 7 và chia 9:', [
        { op: '×', factor: 7, nums: [3, 5, 6, 8, 9, 4] },
        { op: ':', factor: 9, nums: [18, 27, 45, 54, 72, 81] },
      ])
      const w = word1(
        `Một cửa hàng có ${p1 * q1} kg đường, đã bán 1/${p1} số đường đó. Hỏi cửa hàng đã bán bao nhiêu ki-lô-gam đường?`,
        [`Có: ${p1 * q1} kg`, `Đã bán: 1/${p1} số đường`, `Đã bán: ? kg`],
        'Số ki-lô-gam đường cửa hàng đã bán là:',
        `${p1 * q1} : ${p1} = ${q1} (kg)`,
        `Đáp số: ${q1} kg đường.`,
      )
      return [b1, wheel, w]
    }
    // lt
    const expr = exprBlk('Tính giá trị của biểu thức:', [
      `7 × ${rng.int(4, 9)} + ${rng.int(15, 35)}`,
      `${8 * rng.int(4, 9)} : 8 + 6 × 7`,
      `9 × ${rng.int(5, 9)} − 28`,
    ])
    const ciph = cipherBlk(rng, ['6 × 8', '56 : 7', '9 × 7', '72 : 8', '8 × 6', '63 : 9'])
    const w2 = word2(
      `Vườn nhà bác Tư có ${p1 * q1} cây bưởi. Bác đã thu hoạch 1/${p1} số cây bưởi đó. Hỏi còn lại bao nhiêu cây bưởi chưa thu hoạch?`,
      [`Tổng số cây: ${p1 * q1} cây`, `Đã thu hoạch: 1/${p1} số cây`, `Còn lại: ? cây`],
      'Số cây bưởi đã thu hoạch là:', `${p1 * q1} : ${p1} = ${q1} (cây)`,
      'Số cây bưởi chưa thu hoạch là:', `${p1 * q1} − ${q1} = ${p1 * q1 - q1} (cây)`,
      `Đáp số: ${p1 * q1 - q1} cây bưởi.`,
    )
    return [expr, w2, ciph]
  }

  // ===== CHỦ ĐỀ 3: HÌNH PHẲNG, HÌNH KHỐI (Bài 16 – 22) =====
  if (kind === 'g3_midpoint') {
    const half1 = rng.int(4, 9), half2 = rng.int(5, 12)
    if (goal === 'kp') {
      const exp = exploreBlk('Khám phá "Điểm ở giữa" và "Trung điểm của đoạn thẳng":', {
        badge: 'Quan sát mẫu · Trung điểm đoạn thẳng',
        example: `A — M — B (AM\u00A0=\u00A0MB\u00A0=\u00A0${half1}\u00A0cm)`,
        steps: [
          `Ba điểm A, M, B thẳng hàng và M nằm giữa A, B → M là điểm ở giữa hai điểm A và B.`,
          `Đo thấy AM\u00A0=\u00A0${half1}\u00A0cm và MB\u00A0=\u00A0${half1}\u00A0cm (hai đoạn bằng nhau: AM\u00A0=\u00A0MB).`,
          `Vậy M là TRUNG ĐIỂM của đoạn thẳng AB (AB\u00A0=\u00A0${half1 * 2}\u00A0cm).`,
        ],
        rule: 'Trung điểm của đoạn thẳng phải thỏa mãn 2 điều kiện: ở giữa hai đầu mút và chia đoạn thẳng thành hai phần bằng nhau.',
        tryItems: [
          { q: `AB\u00A0=\u00A0${half2 * 2}\u00A0cm, M là trung điểm → AM\u00A0=`, a: `${half2} cm` },
          { q: `MB\u00A0=\u00A0${half1 + 2}\u00A0cm, M là trung điểm → AB\u00A0=`, a: `${(half1 + 2) * 2} cm` },
        ],
      })
      const viz = vizRow('Quan sát hình vẽ trung điểm M rồi điền số thích hợp:', [
        { vizType: 'geo3dMid', h: 100, params: { mode: 'midpoint', segLen: half1 * 2 }, caption: 'M là trung điểm đoạn thẳng AB' },
        { vizType: 'geo3dMid', h: 100, params: { mode: 'midpoint', segLen: half2 * 2 }, caption: 'Tìm độ dài đoạn AM' },
      ])
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        ['Trung điểm của đoạn thẳng là điểm ở giữa và chia đoạn thẳng thành hai phần bằng nhau.', true],
        ['Mọi điểm ở giữa hai điểm A và B đều là trung điểm của đoạn thẳng AB.', false],
        [`Nếu M là trung điểm của AB dài ${half1 * 2} cm thì mỗi nửa dài ${half1} cm.`, true],
      ])
      return [exp, viz, tf]
    }
    if (goal === 'hd') {
      const b1 = fillEqs('Cho M là trung điểm của đoạn thẳng AB. Tính độ dài (Số ?):', [
        [`AB = ${half1 * 2} cm → AM`, half1, 'cm'],
        [`AM = ${half2} cm → AB`, half2 * 2, 'cm'],
        [`AB = ${(half1 + 2) * 2} dm → MB`, half1 + 2, 'dm'],
        [`MB = ${half2 + 3} cm → AB`, (half2 + 3) * 2, 'cm'],
      ])
      const b2 = fillBlanks('Hoàn thành các câu nhận xét về trung điểm:', [
        ['Điểm M nằm giữa A, B và AM = MB thì M là trung điểm của đoạn thẳng', 'AB', '.'],
        [`Đoạn thẳng CD dài ${half2 * 2} cm có trung điểm I thì CI =`, half2, 'cm.'],
        [`Trung điểm O chia đoạn thẳng PQ thành hai đoạn bằng nhau, mỗi đoạn ${half1} cm → PQ =`, half1 * 2, 'cm.'],
      ])
      const w = word1(
        `Đoạn thẳng AB dài ${half2 * 2} cm. Gọi M là trung điểm của đoạn thẳng AB. Tính độ dài đoạn thẳng AM.`,
        [`AB = ${half2 * 2} cm`, `M là trung điểm của AB`, `AM = ? cm`],
        'Độ dài đoạn thẳng AM là:',
        `${half2 * 2} : 2 = ${half2} (cm)`,
        `Đáp số: ${half2} cm.`,
      )
      return [b1, b2, w]
    }
    // lt
    const len = rng.int(4, 8) * 4
    const cmp = cmpBlk('So sánh độ dài các đoạn thẳng (điền >, <, =):', [
      [`${len} cm : 2`, `${len / 2} cm`],
      [`${half1} dm × 2`, `${half1 * 2 + 2} dm`],
      [`${half2 * 2} mm : 2`, `${half1} mm`],
      [`${len} m : 4`, `${len / 2} m`],
    ])
    const w2 = word2(
      `Đoạn thẳng AB dài ${len} cm. Gọi M là trung điểm của đoạn thẳng AB, và N là trung điểm của đoạn thẳng AM. Tính độ dài đoạn thẳng AN.`,
      [`AB = ${len} cm · M là trung điểm AB`, `N là trung điểm AM`, `AN = ? cm`],
      'Độ dài đoạn thẳng AM là:', `${len} : 2 = ${len / 2} (cm)`,
      'Độ dài đoạn thẳng AN là:', `${len / 2} : 2 = ${len / 4} (cm)`,
      `Đáp số: ${len / 4} cm.`,
    )
    const quiz = robotQuizBlk(
      'Góc Rô-bốt đố em:',
      `Một sợi dây dài ${len} cm được gấp đôi rồi lại gấp đôi một lần nữa. Hỏi mỗi đoạn dây sau khi gấp dài bao nhiêu xăng-ti-mét?`,
      `Gấp đôi 2 lần là chia làm 4 phần bằng nhau: ${len} : 4 = ${len / 4} cm.`,
    )
    return [cmp, w2, quiz]
  }

  if (kind === 'g3_circle') {
    const r1 = rng.int(3, 7), r2 = rng.int(4, 9)
    if (goal === 'kp') {
      const exp = exploreBlk('Khám phá Tâm, Bán kính và Đường kính của hình tròn:', {
        badge: 'Quan sát mẫu · Hình tròn tâm O',
        example: `Bán kính OM = ${r1} cm  →  Đường kính AB = ${r1 * 2} cm`,
        steps: [
          `Tâm O nằm chính giữa hình tròn.`,
          `Bán kính nối tâm O với một điểm trên đường tròn (OA, OB, OM đều bằng nhau).`,
          `Đường kính đi qua tâm O và nối hai điểm trên đường tròn. Đường kính gấp 2 lần bán kính.`,
        ],
        rule: 'Trong một hình tròn: Tâm O là trung điểm của mọi đường kính; Đường kính = Bán kính × 2.',
        tryItems: [
          { q: `Bán kính ${r2} cm → Đường kính =`, a: `${r2 * 2} cm` },
          { q: `Đường kính ${r1 * 2} cm → Bán kính =`, a: `${r1} cm` },
        ],
      })
      const viz = vizRow('Quan sát hình tròn tâm O và điền đường kính tương ứng:', [
        { vizType: 'circleGeo', h: 145, params: { showDiameter: true, showRadius: true, radiusVal: `${r1} cm`, showLabels: true }, caption: `Hình tròn tâm O, r = ${r1} cm`, answerPrefix: 'Đường kính AB =', answerText: `${r1 * 2} cm` },
        { vizType: 'circleGeo', h: 145, params: { showDiameter: true, showRadius: true, radiusVal: `${r2} cm`, showLabels: true }, caption: `Hình tròn tâm O, r = ${r2} cm`, answerPrefix: 'Đường kính AB =', answerText: `${r2 * 2} cm` },
      ])
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        ['Trong một hình tròn, độ dài đường kính gấp 2 lần độ dài bán kính.', true],
        ['Tâm O là trung điểm của mọi đường kính của hình tròn đó.', true],
        ['Trong một hình tròn, các bán kính có độ dài khác nhau.', false],
      ])
      return [exp, viz, tf]
    }
    if (goal === 'hd') {
      const b1 = fillEqs('Tính bán kính hoặc đường kính hình tròn (Số ?):', [
        [`Bán kính ${r1} cm → Đường kính`, r1 * 2, 'cm'],
        [`Đường kính ${r2 * 2} cm → Bán kính`, r2, 'cm'],
        [`Bán kính ${r1 + 4} dm → Đường kính`, (r1 + 4) * 2, 'dm'],
        [`Đường kính ${(r2 + 2) * 2} cm → Bán kính`, r2 + 2, 'cm'],
      ])
      const b2 = fillBlanks('Điền từ hoặc số thích hợp vào chỗ trống:', [
        ['Đoạn thẳng nối tâm O với điểm M trên đường tròn gọi là', 'bán kính', '.'],
        [`Hình tròn có đường kính ${r2 * 2} mm thì bán kính là`, r2, 'mm.'],
        ['Tâm O là', 'trung điểm', 'của đường kính AB.'],
      ])
      const w = word1(
        `Một chiếc bánh sinh nhật hình tròn có bán kính ${r2 + 6} cm. Hỏi đường kính của chiếc bánh sinh nhật đó dài bao nhiêu xăng-ti-mét?`,
        [`Bán kính: ${r2 + 6} cm`, `Đường kính: ? cm`, ''],
        'Độ dài đường kính của chiếc bánh sinh nhật là:',
        `${r2 + 6} × 2 = ${(r2 + 6) * 2} (cm)`,
        `Đáp số: ${(r2 + 6) * 2} cm.`,
      )
      return [b1, b2, w]
    }
    // lt
    const mBlk = matchBlk('Nối độ dài bán kính với độ dài đường kính tương ứng:', [
      [`r = ${r1} cm`, `d = ${r1 * 2} cm`],
      [`r = ${r2} cm`, `d = ${r2 * 2} cm`],
      [`r = ${r1 + 5} cm`, `d = ${(r1 + 5) * 2} cm`],
      [`r = ${r2 + 6} cm`, `d = ${(r2 + 6) * 2} cm`],
    ], rng)
    const cmp = cmpBlk('So sánh đường kính và bán kính (điền >, <, =):', [
      [`${r1} × 2`, `${r2}`],
      [`${r2 * 2} : 2`, `${r2}`],
      [`${r1 + 3} × 2`, `${(r1 + 2) * 2}`],
      [`${(r2 + 1) * 2} : 2`, `${r2 + 2}`],
    ])
    const w2 = word2(
      `Bạn An vẽ hai hình tròn sát cạnh nhau theo hàng ngang: hình tròn lớn có bán kính ${r2} cm và hình tròn nhỏ có bán kính ${r1} cm. Hỏi tổng độ dài hai đường kính của hai hình tròn đó là bao nhiêu xăng-ti-mét?`,
      [`Hình lớn: r = ${r2} cm`, `Hình nhỏ: r = ${r1} cm`, `Tổng 2 đường kính: ? cm`],
      'Đường kính hình tròn lớn và hình tròn nhỏ lần lượt là:', `${r2} × 2 = ${r2 * 2} (cm) và ${r1} × 2 = ${r1 * 2} (cm)`,
      'Tổng độ dài hai đường kính là:', `${r2 * 2} + ${r1 * 2} = ${(r2 + r1) * 2} (cm)`,
      `Đáp số: ${(r2 + r1) * 2} cm.`,
    )
    const quiz = robotQuizBlk(
      'Góc Rô-bốt đố em:',
      `Một khung vuông cạnh ${(r1 + 3) * 2} cm vừa khít một chiếc đồng hồ hình tròn đặt bên trong. Hỏi bán kính của chiếc đồng hồ đó dài bao nhiêu xăng-ti-mét?`,
      `Đường kính đồng hồ bằng cạnh hình vuông là ${(r1 + 3) * 2} cm, nên bán kính là ${(r1 + 3) * 2} : 2 = ${r1 + 3} cm.`,
    )
    return [mBlk, cmp, w2, quiz]
  }

  if (kind === 'g3_angle') {
    const types = rng.shuffle(['right', 'acute', 'obtuse'])
    const labelMap = { right: 'Góc vuông', acute: 'Góc không vuông (nhọn)', obtuse: 'Góc không vuông (tù)' }
    if (goal === 'kp') {
      const exp = exploreBlk('Khám phá Góc vuông và Góc không vuông bằng ê ke:', {
        badge: 'Quan sát mẫu · Dùng ê ke kiểm tra góc',
        example: 'Trùng 2 cạnh góc vuông ê ke → Góc vuông',
        steps: [
          `Đặt đỉnh góc vuông của ê ke trùng với đỉnh của góc cần kiểm tra.`,
          `Đặt một cạnh góc vuông của ê ke trùng với một cạnh của góc.`,
          `Nếu cạnh còn lại của góc trùng với cạnh kia của ê ke → đó là GÓC VUÔNG; nếu không trùng → GÓC KHÔNG VUÔNG.`,
        ],
        rule: 'Mỗi góc gồm 1 đỉnh và 2 cạnh. Ta dùng ê ke để kiểm tra góc vuông một cách chính xác.',
        tryItems: [
          { q: 'Góc ở 4 góc tờ giấy A4 là:', a: 'Góc vuông' },
          { q: 'Lúc 3 giờ đúng, hai kim đồng hồ tạo thành:', a: 'Góc vuông' },
        ],
      })
      const viz = vizRow('Dùng ê ke kiểm tra và gọi tên mỗi góc sau:', types.map((t, i) => ({
        vizType: 'angleGeo', h: 125, params: { angleType: t, showSetSquare: i === 0, vertex: ['O', 'M', 'K'][i] },
        caption: `Góc đỉnh ${['O', 'M', 'K'][i]}`, answerPrefix: 'Loại góc:', answerText: labelMap[t],
      })))
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        ['Ta dùng ê ke để kiểm tra một góc có phải là góc vuông hay không.', true],
        ['Hình chữ nhật có 4 góc vuông.', true],
        ['Mọi góc trong hình tam giác đều là góc vuông.', false],
      ])
      return [exp, viz, tf]
    }
    if (goal === 'hd') {
      const b1 = fillBlanks('Điền từ hoặc số thích hợp về góc:', [
        ['Mỗi góc gồm có 1 đỉnh và', 2, 'cạnh.'],
        ['Hình vuông có tất cả', 4, 'góc vuông.'],
        ['Trên chiếc ê ke có đúng', 1, 'góc vuông và 2 góc không vuông.'],
        ['Lúc 9 giờ đúng, kim giờ và kim phút tạo thành một', 'góc vuông', '.'],
      ])
      const b2 = fillEqs('Đếm nhanh số góc vuông của các hình (Số ?):', [
        ['Số góc vuông của 2 hình chữ nhật', 8, 'góc'],
        ['Số góc vuông của 3 hình vuông', 12, 'góc'],
        ['Số góc vuông của 5 chiếc ê ke', 5, 'góc'],
        ['Số cạnh của 4 góc rời nhau', 8, 'cạnh'],
      ])
      const mcq = mcqBlk(
        'Khoanh vào chữ đặt trước đáp án đúng:',
        'Vào thời điểm nào sau đây, kim giờ và kim phút của đồng hồ tạo thành một góc vuông?',
        ['Lúc 6 giờ đúng', 'Lúc 3 giờ đúng', 'Lúc 12 giờ đúng', 'Lúc 2 giờ đúng'],
        1,
      )
      return [b1, b2, mcq]
    }
    // lt
    const mBlk = matchBlk('Nối thời điểm trên đồng hồ với loại góc tạo bởi hai kim:', [
      ['Lúc 3 giờ đúng', 'Góc vuông'],
      ['Lúc 1 giờ đúng', 'Góc không vuông (bé hơn góc vuông)'],
      ['Lúc 5 giờ đúng', 'Góc không vuông (lớn hơn góc vuông)'],
    ], rng)
    const viz = vizRow('Quan sát hình vẽ lưới ô vuông rồi xác định số góc vuông:', [
      { vizType: 'areaGrid', h: 135, params: { shape: 'L', w: 5, h: 4, cutW: 2, cutH: 2 }, caption: 'Hình chữ L có mấy góc vuông bên trong?' },
      { vizType: 'angleGeo', h: 135, params: { angleType: 'obtuse', showSetSquare: true, vertex: 'P' }, caption: 'So sánh góc đỉnh P với góc vuông ê ke' },
    ])
    const quiz = robotQuizBlk(
      'Góc Rô-bốt đố em:',
      'Một chiếc bảng hình chữ nhật có 4 góc vuông. Nếu cắt vát đi 1 góc bằng một nhát kéo thẳng thì hình mới còn lại mấy góc vuông?',
      'Còn lại 3 góc vuông (1 góc vuông cũ bị cắt thành 2 góc không vuông).',
    )
    return [mBlk, viz, quiz]
  }

  if (kind === 'g3_poly_rect' || kind === 'g3_draw_geo' || kind === 'g3_solid3d' || kind === 'g3_ch3_rev') {
    const w = rng.int(4, 6), h = rng.int(2, 4), r = rng.int(3, 6), c = rng.int(4, 8)
    const isSolid = kind === 'g3_solid3d'
    if (goal === 'kp') {
      const exp = exploreBlk(
        isSolid ? 'Khám phá đặc điểm Khối lập phương và Khối hộp chữ nhật:' : 'Khám phá đặc điểm các hình phẳng (Tam giác, Tứ giác, HCN, Hình vuông):',
        isSolid
          ? {
              badge: 'Quan sát mẫu · Hình khối 3D',
              example: '6 mặt · 8 đỉnh · 12 cạnh',
              steps: [
                'Khối lập phương có 6 mặt đều là hình vuông bằng nhau, 8 đỉnh và 12 cạnh bằng nhau.',
                'Khối hộp chữ nhật có 6 mặt đều là hình chữ nhật, 8 đỉnh và 12 cạnh.',
                'Trong hình vẽ 3D, các cạnh bị khuất phía sau được vẽ bằng nét đứt.',
              ],
              rule: 'Cả khối lập phương và khối hộp chữ nhật đều có 6 mặt, 8 đỉnh và 12 cạnh.',
              tryItems: [
                { q: 'Số đỉnh của khối lập phương là:', a: '8 đỉnh' },
                { q: 'Số mặt của khối hộp chữ nhật là:', a: '6 mặt' },
              ],
            }
          : {
              badge: 'Quan sát mẫu · Hình phẳng',
              example: `HCN (${w} cm × ${h} cm) · Hình vuông (cạnh 4 cm)`,
              steps: [
                'Hình tam giác có 3 đỉnh, 3 cạnh; hình tứ giác có 4 đỉnh, 4 cạnh.',
                'Hình chữ nhật có 4 góc vuông, 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau.',
                'Hình vuông có 4 góc vuông và 4 cạnh có độ dài bằng nhau.',
              ],
              rule: 'Hình vuông là hình chữ nhật đặc biệt có 4 cạnh bằng nhau.',
              tryItems: [
                { q: `Hình vuông cạnh ${c} cm có tổng 4 cạnh là:`, a: `${c * 4} cm` },
                { q: `HCN dài ${w * 2} cm, rộng ${h * 2} cm có cạnh đối diện dài:`, a: `${w * 2} cm` },
              ],
            },
      )
      const viz = vizRow(
        'Quan sát mẫu hình học trực quan dưới đây:',
        isSolid
          ? [
              { vizType: 'geo3dMid', h: 130, params: { mode: 'cube', len: `${c} cm` }, caption: `Khối lập phương cạnh ${c} cm` },
              { vizType: 'geo3dMid', h: 130, params: { mode: 'box', len: `${w + 3} cm`, w: `${w} cm`, h: `${h} cm` }, caption: 'Khối hộp chữ nhật' },
            ]
          : [
              { vizType: 'areaGrid', h: 135, params: { shape: 'rect', w, h }, caption: `Hình chữ nhật (${w} cm × ${h} cm)` },
              { vizType: 'circleGeo', h: 135, params: { showDiameter: true, showRadius: true, radiusVal: `${r} cm` }, caption: `Hình tròn tâm O, r = ${r} cm` },
            ],
      )
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        ['Hình vuông có 4 góc vuông và 4 cạnh bằng nhau.', true],
        ['Khối lập phương có 6 mặt đều là hình tròn.', false],
        ['Trong hình chữ nhật, hai cạnh dài có độ dài bằng nhau.', true],
      ])
      return [exp, viz, tf]
    }
    if (goal === 'hd') {
      const b1 = fillBlanks('Điền số thích hợp vào chỗ chấm:', [
        ['Hình tam giác có', 3, 'đỉnh và 3 cạnh.'],
        ['Hình chữ nhật có', 4, 'góc vuông và 2 cặp cạnh đối bằng nhau.'],
        ['Khối lập phương có', 6, 'mặt, 8 đỉnh và 12 cạnh.'],
        ['Khối hộp chữ nhật có', 12, 'cạnh và 8 đỉnh.'],
      ])
      const b2 = fillEqs('Tính nhanh độ dài cạnh và số bộ phận của hình:', [
        [`Tổng độ dài 4 cạnh hình vuông cạnh ${c} cm`, c * 4, 'cm'],
        [`Đường kính hình tròn bán kính ${r} cm`, r * 2, 'cm'],
        [`Tổng số đỉnh của 3 khối lập phương`, 24, 'đỉnh'],
        [`Tổng số mặt của 4 khối hộp chữ nhật`, 24, 'mặt'],
      ])
      const w = word1(
        `Chú thợ mộc uốn một sợi dây thép thành một khung hình vuông có cạnh dài ${c * 2} cm. Hỏi sợi dây thép đó dài bao nhiêu xăng-ti-mét?`,
        [`Khung hình vuông cạnh: ${c * 2} cm`, `Số cạnh: 4 cạnh`, `Độ dài dây: ? cm`],
        'Độ dài sợi dây thép chú thợ mộc đã dùng là:',
        `${c * 2} × 4 = ${c * 8} (cm)`,
        `Đáp số: ${c * 8} cm.`,
      )
      return [b1, b2, w]
    }
    // lt
    const mBlk = matchBlk('Nối tên hình học với đặc điểm đúng:', [
      ['Hình vuông', '4 góc vuông, 4 cạnh bằng nhau'],
      ['Hình chữ nhật', '4 góc vuông, 2 cạnh dài và 2 cạnh ngắn bằng nhau'],
      ['Khối lập phương', '6 mặt hình vuông, 8 đỉnh, 12 cạnh'],
      ['Hình tròn tâm O', 'Đường kính gấp 2 lần bán kính'],
    ], rng)
    const cmp = cmpBlk('So sánh (điền >, <, =):', [
      [`${c} × 4`, `${(w + h) * 2}`],
      [`${r} × 2`, `${r + 3}`],
      [`12 × 2`, `8 × 3`],
      [`6 × 4`, `4 × 5`],
    ])
    const w2 = word2(
      `Bạn Minh dùng que tính xếp thành ${h} hình vuông rời nhau và ${w} hình tam giác rời nhau (mỗi cạnh 1 que tính). Hỏi bạn Minh đã dùng tất cả bao nhiêu que tính?`,
      [`${h} hình vuông (mỗi hình 4 que)`, `${w} hình tam giác (mỗi hình 3 que)`, `Tổng số que tính: ? que`],
      `Số que tính xếp ${h} hình vuông và ${w} hình tam giác là:`, `${h} × 4 = ${h * 4} (que) và ${w} × 3 = ${w * 3} (que)`,
      'Tổng số que tính Minh đã dùng là:', `${h * 4} + ${w * 3} = ${h * 4 + w * 3} (que)`,
      `Đáp số: ${h * 4 + w * 3} que tính.`,
    )
    const quiz = robotQuizBlk(
      'Góc Rô-bốt đố em:',
      `Cần bao nhiêu viên xúc xắc nhỏ giống nhau để xếp thành một khối lập phương lớn có mỗi cạnh gồm 2 viên?`,
      'Tầng dưới cần 2 × 2 = 4 viên, tầng trên cần 4 viên. Tổng cộng cần 8 viên xúc xắc.',
    )
    return [mBlk, cmp, w2, quiz]
  }

  // ===== CHỦ ĐỀ 4: PHÉP NHÂN, PHÉP CHIA TRONG PHẠM VI 100 (Bài 23 – 29) =====
  if (kind === 'g3_mul2x1') {
    const a1 = rng.int(12, 31), b1 = 3
    const a2 = rng.int(14, 24), b2 = 4
    const a3 = rng.int(16, 42), b3 = 2
    const a4 = rng.int(13, 19), b4 = 5
    if (goal === 'kp') {
      const sA = rng.int(23, 28), sB = 3
      const uProd = (sA % 10) * sB, carry = Math.floor(uProd / 10), uDig = uProd % 10
      const tDig = Math.floor(sA / 10) * sB + carry
      const exp = exploreBlk('Khám phá cách nhân số có hai chữ số với số có một chữ số:', {
        badge: 'Quan sát mẫu · Nhân 2 chữ số × 1 chữ số',
        example: `${sA} × ${sB} = ${sA * sB}`,
        steps: [
          `Đặt tính: viết thừa số ${sB} thẳng cột với chữ số hàng đơn vị của ${sA}.`,
          `Bước 1 (hàng đơn vị): ${sB} nhân ${sA % 10} bằng ${uProd}, viết ${uDig}${carry ? ` nhớ ${carry}` : ''}.`,
          `Bước 2 (hàng chục): ${sB} nhân ${Math.floor(sA / 10)} bằng ${Math.floor(sA / 10) * sB}${carry ? `, thêm ${carry} bằng ${tDig}` : ''}, viết ${tDig}. Vậy ${sA} × ${sB} = ${sA * sB}.`,
        ],
        rule: 'Nhân lần lượt từ phải sang trái: nhân với hàng đơn vị trước, rồi nhân với hàng chục (nhớ cộng thêm phần nhớ).',
        tryItems: [
          { q: `${a3} × 2 =`, a: String(a3 * 2) },
          { q: `20 × 4 =`, a: '80' },
        ],
      })
      const seq = cellsBlk('Hoàn thành bảng quy luật nhân số tròn chục:', [
        { vals: [10, 20, 30, 40, 50, 60], blanks: [2, 4] },
        { vals: [20, 40, 60, 80, 100, 120], blanks: [1, 3, 5] },
      ])
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        [`${a1} × ${b1} = ${a1 * b1}`, true],
        [`${a2} × ${b2} = ${a2 * b2 - 10}`, false],
        ['Khi nhân 26 × 3, ta nhân 3 với 6 trước rồi mới nhân 3 với 2.', true],
      ])
      return [exp, seq, tf]
    }
    if (goal === 'hd') {
      const m1 = rng.int(2, 4) * 10, m2 = rng.int(2, 3) * 10
      const mental = fillEqs('Tính nhẩm (số tròn chục × số có 1 chữ số):', [
        [`${m1} × 2`, m1 * 2], [`${m2} × 3`, m2 * 3], [`20 × 4`, 80], [`10 × 5`, 50],
      ])
      const vert = vertBlock('Đặt tính rồi tính:', [[a1, '×', b1], [a2, '×', b2], [a3, '×', b3], [a4, '×', b4]])
      const w = word1(
        `Mỗi thùng có ${a2} hộp sữa. Hỏi ${b2} thùng như thế có tất cả bao nhiêu hộp sữa?`,
        [`1 thùng: ${a2} hộp sữa`, `${b2} thùng: ? hộp sữa`, ''],
        `Số hộp sữa trong ${b2} thùng là:`,
        `${a2} × ${b2} = ${a2 * b2} (hộp)`,
        `Đáp số: ${a2 * b2} hộp sữa.`,
      )
      return [mental, vert, w]
    }
    // lt
    const cmp = cmpBlk('So sánh giá trị biểu thức (điền >, <, =):', [
      [`${a1} × ${b1}`, `${a3} × ${b3}`],
      [`${a2} × 3`, `${a2} + ${a2} + ${a2}`],
      [`${a4} × 4`, `80`],
      [`24 × 3`, `18 × 4`],
    ])
    const spot = spotFixBlk('Giúp Rô-bốt tìm lỗi sai và đặt tính lại cho đúng:', [
      { a: String(a1), b: String(b1), op: '×', shown: String(a1 * b1 - 10), misaligned: false },
      { a: String(a3), b: String(b3), op: '×', shown: String(a3 * b3), misaligned: false },
      { a: String(a2), b: String(b2), op: '×', shown: String(a2 * b2 + 10), misaligned: false },
    ])
    const per = rng.int(14, 22), boxes = 3, sold = rng.int(12, 25)
    const w2 = word2(
      `Cửa hàng nhập về ${boxes} thùng bánh, mỗi thùng có ${per} gói bánh. Sau đó cửa hàng đã bán đi ${sold} gói bánh. Hỏi cửa hàng còn lại bao nhiêu gói bánh?`,
      [`Nhập về: ${boxes} thùng × ${per} gói`, `Đã bán: ${sold} gói`, `Còn lại: ? gói`],
      'Số gói bánh cửa hàng nhập về là:', `${per} × ${boxes} = ${per * boxes} (gói)`,
      'Số gói bánh cửa hàng còn lại là:', `${per * boxes} − ${sold} = ${per * boxes - sold} (gói)`,
      `Đáp số: ${per * boxes - sold} gói bánh.`,
    )
    const ciph = cipherBlk(rng, [`${a1} × 2`, `${a2} × 3`, `${a3} × 2`, `${a4} × 4`, `15 × 6`, `25 × 3`])
    return [cmp, spot, w2, ciph]
  }

  if (kind === 'g3_times' || kind === 'g3_reduce') {
    const isTimes = kind === 'g3_times'
    const a = rng.int(6, 15), k = rng.int(2, 4)
    const big = a * k
    if (goal === 'kp') {
      const exp = exploreBlk(
        isTimes ? 'Khám phá quy tắc "Gấp một số lên một số lần":' : 'Khám phá quy tắc "Giảm một số đi một số lần":',
        isTimes
          ? {
              badge: 'Quan sát mẫu · Gấp lên nhiều lần',
              example: `Gấp ${a} lên ${k} lần → ${a} × ${k} = ${big}`,
              steps: [
                `Đoạn thẳng AB dài ${a} cm. Đoạn thẳng CD dài gấp ${k} lần đoạn thẳng AB.`,
                `Muốn tìm độ dài CD, ta lấy ${a} nhân với ${k}: ${a} × ${k} = ${big} (cm).`,
                `Chú ý phân biệt: "Gấp lên ${k} lần" (nhân ${k}) khác với "Thêm ${k} đơn vị" (cộng ${k}).`,
              ],
              rule: 'Muốn gấp một số lên một số lần, ta lấy số đó NHÂN với số lần.',
              tryItems: [
                { q: `Gấp ${a + 2} lên 3 lần được:`, a: String((a + 2) * 3) },
                { q: `Thêm 3 đơn vị vào ${a + 2} được:`, a: String(a + 5) },
              ],
            }
          : {
              badge: 'Quan sát mẫu · Giảm đi nhiều lần',
              example: `Giảm ${big} đi ${k} lần → ${big} : ${k} = ${a}`,
              steps: [
                `Hàng trên có ${big} quả cam. Hàng dưới có số cam giảm đi ${k} lần so với hàng trên.`,
                `Muốn tìm số cam hàng dưới, ta lấy ${big} chia cho ${k}: ${big} : ${k} = ${a} (quả).`,
                `Chú ý phân biệt: "Giảm đi ${k} lần" (chia ${k}) khác với "Bớt đi ${k} đơn vị" (trừ ${k}).`,
              ],
              rule: 'Muốn giảm một số đi một số lần, ta lấy số đó CHIA cho số lần.',
              tryItems: [
                { q: `Giảm ${3 * (a + 1)} đi 3 lần được:`, a: String(a + 1) },
                { q: `Bớt ${3 * (a + 1)} đi 3 đơn vị được:`, a: String(3 * (a + 1) - 3) },
              ],
            },
      )
      const viz = vizRow('Quan sát sơ đồ phép tính liên hoàn rồi điền số:', [
        { vizType: 'flowCalc', h: 98, params: { mode: 'chain', start: isTimes ? a : big, op1: isTimes ? `gấp ${k} lần` : `giảm ${k} lần`, op2: `+ ${rng.int(5, 15)}` } },
      ])
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        isTimes ? [`Gấp ${a} lên ${k} lần ta được ${big}.`, true] : [`Giảm ${big} đi ${k} lần ta được ${a}.`, true],
        isTimes ? [`Gấp 8 lên 4 lần bằng 8 + 4.`, false] : [`Giảm 24 đi 4 lần bằng 24 − 4.`, false],
        ['Gấp 12 lên 2 lần rồi giảm kết quả đi 2 lần thì trở về đúng số 12.', true],
      ])
      return [exp, viz, tf]
    }
    if (goal === 'hd') {
      const b1 = fillEqs(
        isTimes ? 'Tính (Gấp một số lên một số lần):' : 'Tính (Giảm một số đi một số lần):',
        isTimes
          ? [[`Gấp ${a} lên ${k} lần`, a * k], [`Gấp ${a + 3} lên 3 lần`, (a + 3) * 3], [`Gấp ${a + 1} lên 4 lần`, (a + 1) * 4], [`Gấp ${a + 2} lên 5 lần`, (a + 2) * 5]]
          : [[`Giảm ${big} đi ${k} lần`, a], [`Giảm ${3 * (a + 2)} đi 3 lần`, a + 2], [`Giảm ${4 * (a + 1)} đi 4 lần`, a + 1], [`Giảm ${5 * rng.int(4, 12)} đi 5 lần`, 0]].map(([l, v]) => {
              if (v) return [l, v]
              const m = l.match(/(\d+)\D+(\d+)/)
              return [l, Number(m[1]) / Number(m[2])]
            }),
      )
      const b2 = fillBlanks('Phân biệt "gấp/giảm lần" và "thêm/bớt đơn vị":', [
        [`Gấp ${a} lên 3 lần được`, a * 3, `; thêm 3 vào ${a} được ${a + 3}.`],
        [`Giảm ${big} đi ${k} lần được`, a, `; bớt ${k} ở ${big} được ${big - k}.`],
        [`Đoạn dây dài ${a * 4} cm, giảm đi 4 lần còn`, a, 'cm.'],
        [`Đoạn dây dài ${a} cm, gấp lên 4 lần được`, a * 4, 'cm.'],
      ])
      const nm = rng.pick(NAMES)
      const w = isTimes
        ? word1(
            `${nm} hái được ${a} quả cam. Chị của ${nm} hái được số cam gấp ${k} lần số cam của ${nm}. Hỏi chị của ${nm} hái được bao nhiêu quả cam?`,
            [`${nm}: ${a} quả cam`, `Chị: gấp ${k} lần ${nm}`, `Chị: ? quả cam`],
            `Số quả cam chị của ${nm} hái được là:`,
            `${a} × ${k} = ${big} (quả)`,
            `Đáp số: ${big} quả cam.`,
          )
        : word1(
            `Buổi sáng cửa hàng bán được ${big} kg gạo. Buổi chiều số gạo bán được giảm đi ${k} lần so với buổi sáng. Hỏi buổi chiều cửa hàng bán được bao nhiêu ki-lô-gam gạo?`,
            [`Buổi sáng: ${big} kg`, `Buổi chiều: giảm ${k} lần`, `Buổi chiều: ? kg`],
            'Số ki-lô-gam gạo buổi chiều bán được là:',
            `${big} : ${k} = ${a} (kg)`,
            `Đáp số: ${a} kg gạo.`,
          )
      return [b1, b2, w]
    }
    // lt
    const chain = raceChainBlk('Đường đua Gấp – Giảm liên hoàn 4 chặng:', isTimes ? a : big, isTimes
      ? [
          { label: `gấp ${k} lần`, op: 'mul', val: k },
          { label: `thêm ${k * 2}`, op: 'add', val: k * 2 },
          { label: `giảm ${k} lần`, op: 'div', val: k },
          { label: 'gấp 3 lần', op: 'mul', val: 3 },
        ]
      : [
          { label: `giảm ${k} lần`, op: 'div', val: k },
          { label: 'gấp 4 lần', op: 'mul', val: 4 },
          { label: 'bớt 4', op: 'sub', val: 4 },
          { label: 'giảm 2 lần', op: 'div', val: 2 },
        ])
    const nm1 = rng.pick(NAMES), nm2 = rng.pick(NAMES.filter((x) => x !== nm1))
    const w2 = isTimes
      ? word2(
          `${nm1} gấp được ${a} ngôi sao. ${nm2} gấp được số ngôi sao gấp ${k} lần ${nm1}. Hỏi cả hai bạn gấp được tất cả bao nhiêu ngôi sao?`,
          [`${nm1}: ${a} ngôi sao`, `${nm2}: gấp ${k} lần ${nm1}`, `Cả hai bạn: ? ngôi sao`],
          `Số ngôi sao ${nm2} gấp được là:`, `${a} × ${k} = ${big} (ngôi sao)`,
          'Số ngôi sao cả hai bạn gấp được là:', `${a} + ${big} = ${a + big} (ngôi sao)`,
          `Đáp số: ${a + big} ngôi sao.`,
          { mode: 'times', label1: nm1, label2: nm2, val1: String(a), val2: String(k), unit: 'sao', factor: k, showTotal: true },
        )
      : word2(
          `Buổi sáng cửa hàng bán được ${big} kg gạo. Buổi chiều số gạo bán được giảm đi ${k} lần so với buổi sáng. Hỏi cả hai buổi cửa hàng bán được bao nhiêu ki-lô-gam gạo?`,
          [`Buổi sáng: ${big} kg`, `Buổi chiều: giảm ${k} lần`, `Cả hai buổi: ? kg`],
          'Số ki-lô-gam gạo buổi chiều bán được là:', `${big} : ${k} = ${a} (kg)`,
          'Số ki-lô-gam gạo cả hai buổi bán được là:', `${big} + ${a} = ${big + a} (kg)`,
          `Đáp số: ${big + a} kg gạo.`,
          { mode: 'reduce', label1: 'Sáng', label2: 'Chiều', val1: String(big), val2: String(k), unit: 'kg', factor: k, showTotal: true },
        )
    const cmp = cmpBlk('So sánh giá trị hai biểu thức (điền >, <, =):', [
      [`${a} × ${k}`, `${a} + ${k}`],
      [`${big} : ${k}`, `${big} − ${k}`],
      [`${a} × 4`, `${a * 2} × 2`],
      [`${big * 2} : 2`, `${big}`],
    ])
    const quiz = robotQuizBlk(
      'Góc Rô-bốt đố em:',
      `Một số khi gấp lên ${k} lần rồi giảm đi 2 lần thì được ${a * k}. Tìm số ban đầu đó.`,
      `Trước khi giảm 2 lần là ${a * k} × 2 = ${a * k * 2}. Số ban đầu là ${a * k * 2} : ${k} = ${a * 2}.`,
    )
    return [chain, cmp, w2, quiz]
  }

  if (kind === 'g3_div_rem' || kind === 'g3_div2x1') {
    const mk2 = (d, rem) => {
      const q = rng.int(11, Math.floor(94 / d))
      const r = rem ? rng.int(1, d - 1) : 0
      return [Math.min(99, q * d + r), d]
    }
    const d1 = rng.int(3, 5), q1 = rng.int(12, Math.floor(88 / d1)), r1 = rng.int(1, d1 - 1)
    if (goal === 'kp') {
      const exp = exploreBlk(
        kind === 'g3_div_rem' ? 'Khám phá Phép chia hết và Phép chia có dư:' : 'Khám phá cách chia số có hai chữ số cho số có một chữ số:',
        {
          badge: 'Quan sát mẫu · Đặt tính chia',
          example: `${d1 * q1 + r1} : ${d1} = ${q1} (dư ${r1})`,
          steps: [
            `Chia lần lượt từ trái sang phải (từ hàng chục rồi hạ chữ số hàng đơn vị xuống chia tiếp).`,
            `Phép chia ${d1 * q1} : ${d1} = ${q1} có số dư bằng 0 gọi là PHÉP CHIA HẾT.`,
            `Phép chia ${d1 * q1 + r1} : ${d1} = ${q1} (dư ${r1}) gọi là PHÉP CHIA CÓ DƯ. Số dư ${r1} luôn BÉ HƠN số chia ${d1}.`,
          ],
          rule: 'Trong phép chia có dư, số dư luôn BÉ HƠN số chia (số dư lớn nhất bằng số chia trừ 1).',
          tryItems: [
            { q: `Số dư lớn nhất có thể khi chia cho ${d1 + 2} là:`, a: String(d1 + 1) },
            { q: `Phép chia ${d1 * 7 + 1} : ${d1} có thương và số dư là:`, a: `7 (dư 1)` },
          ],
        },
      )
      const seq = cellsBlk('Điền số bị chia tròn chục thích hợp theo quy luật chia:', [
        { vals: [20, 40, 60, 80], blanks: [1, 3] },
        { vals: [10, 20, 30, 40], blanks: [2] },
      ])
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        ['Trong phép chia có dư, số dư luôn bé hơn số chia.', true],
        ['Phép chia cho 5 có thể có số dư bằng 6.', false],
        ['Số dư lớn nhất có thể trong phép chia cho 7 là 6.', true],
      ])
      const mcq = mcqBlk(
        'Khoanh vào chữ đặt trước đáp án đúng:',
        `Phép chia nào dưới đây là phép chia CÓ DƯ?`,
        [`${d1 * 6} : ${d1}`, `${d1 * 8 + r1} : ${d1}`, `48 : 6`, `63 : 9`],
        1,
      )
      return [exp, seq, tf, mcq]
    }
    if (goal === 'hd') {
      const mental = fillEqs('Tính nhẩm (chia số tròn chục):', [
        ['40 : 2', 20], ['60 : 3', 20], ['80 : 4', 20], ['90 : 3', 30],
      ])
      const ldiv = longDiv('Đặt tính rồi tính:', [
        mk2(2, false), mk2(3, false), mk2(4, true), mk2(5, true),
      ])
      const w = word1(
        `Cô giáo có ${d1 * q1} quyển vở, chia đều cho ${d1} tổ. Hỏi mỗi tổ được chia bao nhiêu quyển vở?`,
        [`Có tất cả: ${d1 * q1} quyển`, `Chia đều: ${d1} tổ`, `Mỗi tổ: ? quyển`],
        'Số quyển vở mỗi tổ được chia là:',
        `${d1 * q1} : ${d1} = ${q1} (quyển)`,
        `Đáp số: ${q1} quyển vở.`,
      )
      return [mental, ldiv, w]
    }
    // lt
    const cmp = cmpBlk('So sánh thương của hai phép chia (điền >, <, =):', [
      [`${d1 * q1} : ${d1}`, `${q1 + 2}`],
      [`84 : 4`, `63 : 3`],
      [`96 : 3`, `64 : 2`],
      [`75 : 5`, `48 : 4`],
    ])
    const expr = exprBlk('Tính giá trị của biểu thức:', [
      `${d1 * q1} : ${d1} + ${rng.int(18, 45)}`,
      `(${rng.int(12, 20) * 4} + 16) : 4`,
      `96 : 3 − 14`,
    ])
    const dBoat = rng.int(4, 6), qBoat = rng.int(6, 11), rBoat = rng.int(1, dBoat - 1), totalP = dBoat * qBoat + rBoat
    const w2 = word2(
      `Có ${totalP} khách du lịch cần qua sông. Mỗi chiếc thuyền chở được nhiều nhất ${dBoat} người (không kể người lái). Hỏi cần ÍT NHẤT bao nhiêu chiếc thuyền để chở hết số khách đó?`,
      [`Tổng số khách: ${totalP} người`, `Mỗi thuyền tối đa: ${dBoat} người`, `Cần ít nhất: ? thuyền`],
      'Thực hiện phép chia số khách cho sức chứa 1 thuyền:', `${totalP} : ${dBoat} = ${qBoat} (thuyền), dư ${rBoat} người`,
      `Vì còn dư ${rBoat} người nên cần thêm 1 thuyền nữa. Số thuyền ít nhất là:`, `${qBoat} + 1 = ${qBoat + 1} (thuyền)`,
      `Đáp số: ${qBoat + 1} chiếc thuyền.`,
    )
    const maze = buildMaze(
      rng,
      'Mê cung phép chia hết: Giúp chuột tìm pho mát bằng cách đi qua các số CHIA HẾT CHO 3:',
      () => rng.int(4, 29) * 3,
      () => rng.int(4, 29) * 3 + rng.pick([1, 2]),
      'mouse',
    )
    return [cmp, expr, w2, maze]
  }

  if (kind === 'g3_word2step' || kind === 'g3_ch4_rev') {
    const v1 = rng.int(14, 26), k = rng.int(2, 4), d = rng.int(6, 14)
    if (goal === 'kp') {
      const exp = exploreBlk('Khám phá cách phân tích Bài toán giải bằng hai bước tính:', {
        badge: 'Quan sát mẫu · Sơ đồ 2 bước tính',
        example: `Bước 1: Tìm đại lượng trung gian → Bước 2: Tìm đáp số`,
        steps: [
          `Đọc kĩ đề bài và vẽ sơ đồ đoạn thẳng để thấy rõ mối liên hệ giữa hai đại lượng.`,
          `Bước 1: Tìm đại lượng chưa biết trực tiếp (gấp lên, giảm đi, nhiều hơn hoặc ít hơn).`,
          `Bước 2: Lấy kết quả Bước 1 kết hợp với dữ kiện ban đầu để trả lời câu hỏi của bài toán.`,
        ],
        rule: 'Bài toán 2 bước tính luôn có 2 câu lời giải, 2 phép tính và 1 đáp số cuối cùng.',
        tryItems: [
          { q: `Thùng 1 có ${v1} l, thùng 2 gấp ${k} lần → Thùng 2 có:`, a: `${v1 * k} l` },
          { q: `Cả hai thùng có tất cả:`, a: `${v1 + v1 * k} l` },
        ],
      })
      const viz = vizRow('Hoàn thành sơ đồ 2 bước liên hoàn trước khi giải bài toán:', [
        { vizType: 'flowCalc', h: 98, params: { mode: 'chain', start: v1, op1: `× ${k}`, op2: `+ ${v1}` }, caption: `Tìm số thứ hai rồi tính tổng` },
      ])
      const tf = tfBlk('Kiểm tra nhanh phương pháp giải — Đúng ghi Đ, sai ghi S:', [
        ['Trong bài toán hai bước tính, ta phải tìm đại lượng trung gian ở bước 1 trước.', true],
        ['Vẽ sơ đồ đoạn thẳng giúp nhìn rõ số phần bằng nhau khi gặp từ "gấp ... lần".', true],
        ['Bài toán hai bước tính chỉ cần viết một phép tính duy nhất là xong.', false],
      ])
      return [exp, viz, tf]
    }
    if (goal === 'hd') {
      const vert = vertBlock('Đặt tính rồi tính (rèn kĩ năng tính nhanh):', [
        [v1, '×', k], [rng.int(16, 32), '×', 3], [rng.int(14, 24), '×', 4], [rng.int(22, 46), '×', 2],
      ])
      const ldiv = longDiv('Đặt tính chia:', [[v1 * k, k], [78, 3], [85, 4], [92, 4]])
      const w = word1(
        `Lớp 3A trồng được ${v1} cây xanh. Lớp 3B trồng được nhiều hơn lớp 3A là ${d} cây. Hỏi lớp 3B trồng được bao nhiêu cây xanh?`,
        [`Lớp 3A: ${v1} cây`, `Lớp 3B: nhiều hơn ${d} cây`, `Lớp 3B: ? cây`],
        'Số cây xanh lớp 3B trồng được là:',
        `${v1} + ${d} = ${v1 + d} (cây)`,
        `Đáp số: ${v1 + d} cây xanh.`,
      )
      return [vert, ldiv, w]
    }
    // lt
    const evenV1 = v1 % 2 === 0 ? v1 : v1 + 1
    const expr = exprBlk('Tính giá trị biểu thức (mô phỏng 2 bước tính):', [
      `${v1} + ${v1} × ${k}`,
      `${evenV1 * 3} − ${evenV1} : 2`,
      `(${v1} + ${d}) × 2`,
    ])
    const w2 = word2(
      `Thùng thứ nhất đựng ${v1} l dầu. Thùng thứ hai đựng số dầu gấp ${k} lần thùng thứ nhất. Hỏi cả hai thùng đựng tất cả bao nhiêu lít dầu?`,
      [`Thùng 1: ${v1} l`, `Thùng 2: gấp ${k} lần thùng 1`, `Cả hai thùng: ? l`],
      'Số lít dầu thùng thứ hai đựng là:', `${v1} × ${k} = ${v1 * k} (l)`,
      'Số lít dầu cả hai thùng đựng là:', `${v1} + ${v1 * k} = ${v1 + v1 * k} (l)`,
      `Đáp số: ${v1 + v1 * k} l dầu.`,
      { mode: 'times', label1: 'Thùng 1', label2: 'Thùng 2', val1: String(v1), val2: String(k), unit: 'l', factor: k, showTotal: true },
    )
    const chain = raceChainBlk('Đường đua phép tính 4 chặng:', v1, [
      { label: `gấp ${k} lần`, op: 'mul', val: k },
      { label: `thêm ${d}`, op: 'add', val: d },
      { label: 'bớt 6', op: 'sub', val: 6 },
      { label: 'thêm 10', op: 'add', val: 10 },
    ])
    const quiz = robotQuizBlk(
      'Góc Rô-bốt đố em:',
      `Ngăn trên có ${v1} quyển sách. Nếu chuyển 4 quyển từ ngăn dưới lên ngăn trên thì hai ngăn có số sách bằng nhau. Hỏi lúc đầu ngăn dưới có bao nhiêu quyển sách?`,
      `Sau khi chuyển, mỗi ngăn có ${v1} + 4 = ${v1 + 4} quyển. Lúc đầu ngăn dưới có ${v1 + 4} + 4 = ${v1 + 8} quyển sách.`,
    )
    return [expr, w2, chain, quiz]
  }

  // ===== CHỦ ĐỀ 5: ĐO LƯỜNG mm, g, ml, °C (Bài 30 – 35) =====
  if (['g3_mm', 'g3_gram', 'g3_ml', 'g3_temp', 'g3_meas_exp', 'g3_ch5_rev'].includes(kind)) {
    const mm1 = rng.int(24, 54), mm2 = rng.int(42, 76)
    const g1 = rng.pick([200, 250, 300, 350, 400]), g2 = rng.pick([500, 600, 650, 750])
    const m1 = rng.pick([200, 250, 300, 350]), m2 = rng.pick([500, 600, 700, 800])
    const t1 = rng.int(18, 25), t2 = rng.int(30, 39)

    if (goal === 'kp') {
      const cfg = {
        g3_mm: {
          title: 'Khám phá đơn vị đo độ dài Mi-li-mét (mm):', ex: '1 cm = 10 mm · 1 dm = 100 mm',
          steps: ['Mi-li-mét (kí hiệu: mm) dùng để đo các vật rất ngắn hoặc mỏng như bề dày quyển sách, hạt gạo.', 'Trên thước kẻ, khoảng cách giữa hai vạch chia nhỏ liền nhau là 1 mm.', 'Đổi đơn vị: 1 cm = 10 mm; 1 dm = 100 mm; 1 m = 1 000 mm.'],
          rule: '1 cm = 10 mm · 1 dm = 100 mm · 1 m = 1 000 mm.',
          tryItems: [{ q: '4 cm =', a: '40 mm' }, { q: '70 mm =', a: '7 cm' }],
          viz: [{ vizType: 'measure3', h: 118, params: { mode: 'rulerMm', mm: mm1 }, caption: 'Băng giấy A' }, { vizType: 'measure3', h: 118, params: { mode: 'rulerMm', mm: mm2 }, caption: 'Băng giấy B' }],
          tfs: [['1 cm bằng 10 mm.', true], ['1 dm bằng 10 mm.', false], ['Bề dày một đồng xu thường đo bằng đơn vị mm.', true]],
        },
        g3_gram: {
          title: 'Khám phá đơn vị đo khối lượng Gam (g):', ex: '1 kg = 1 000 g',
          steps: ['Gam (kí hiệu: g) dùng để đo khối lượng các vật nhẹ như gói bánh, quả trứng, túi kẹo.', 'Quan sát kim cân đồng hồ chỉ đến vạch số nào để đọc số gam tương ứng.', 'Đổi đơn vị chuẩn: 1 kg = 1 000 g.'],
          rule: '1 kg = 1 000 g. Khi cộng trừ số đo khối lượng phải đưa về cùng đơn vị gam (g).',
          tryItems: [{ q: '1 kg =', a: '1 000 g' }, { q: `${g1} g + ${g2} g =`, a: `${g1 + g2} g` }],
          viz: [{ vizType: 'measure3', h: 142, params: { mode: 'dialScale', grams: g1 }, caption: 'Túi cam' }, { vizType: 'measure3', h: 142, params: { mode: 'dialScale', grams: g2 }, caption: 'Quả bưởi' }],
          tfs: [['1 kg bằng 1 000 g.', true], ['500 g nặng hơn 1 kg.', false], ['Ta dùng cân đồng hồ để đo khối lượng vật theo đơn vị gam.', true]],
        },
        g3_ml: {
          title: 'Khám phá đơn vị đo dung tích Mi-li-lít (ml):', ex: '1 l = 1 000 ml',
          steps: ['Mi-li-lít (kí hiệu: ml) dùng để đo lượng chất lỏng ít như hộp sữa, chai nước khoáng, cốc nước.', 'Đọc vạch chia ngang mực nước trên thành ca đong để biết số mi-li-lít.', 'Đổi đơn vị chuẩn: 1 l = 1 000 ml.'],
          rule: '1 l = 1 000 ml.',
          tryItems: [{ q: '1 l =', a: '1 000 ml' }, { q: `1 000 ml − ${m1} ml =`, a: `${1000 - m1} ml` }],
          viz: [{ vizType: 'measure3', h: 140, params: { mode: 'beakerMl', ml: m1 }, caption: 'Ca A' }, { vizType: 'measure3', h: 140, params: { mode: 'beakerMl', ml: m2 }, caption: 'Ca B' }],
          tfs: [['1 lít bằng 1 000 ml.', true], ['Hộp sữa tươi 180 ml chứa nhiều nước hơn 1 lít.', false], ['300 ml + 700 ml bằng đúng 1 lít.', true]],
        },
        g3_temp: {
          title: 'Khám phá Nhiệt độ và Đơn vị đo nhiệt độ (°C):', ex: 'Nước đá tan: 0°C · Nước sôi: 100°C',
          steps: ['Đơn vị đo nhiệt độ thường dùng là độ C (kí hiệu: °C), đọc bằng nhiệt kế.', 'Nhiệt độ càng cao thì càng nóng; nhiệt độ càng thấp thì càng lạnh.', 'Nhiệt độ cơ thể người khỏe mạnh khoảng 37°C.'],
          rule: 'Đọc vạch chia ngang đỉnh cột thủy ngân trên nhiệt kế để xác định nhiệt độ (°C).',
          tryItems: [{ q: `Chênh lệch giữa ${t2}°C và ${t1}°C là:`, a: `${t2 - t1}°C` }, { q: 'Nước sôi ở nhiệt độ:', a: '100°C' }],
          viz: [{ vizType: 'measure3', h: 145, params: { mode: 'thermometer', temp: t1 }, caption: 'Buổi sáng' }, { vizType: 'measure3', h: 145, params: { mode: 'thermometer', temp: t2 }, caption: 'Buổi trưa' }],
          tfs: [['Đơn vị đo nhiệt độ là độ C (°C).', true], [`Nhiệt độ ${t2}°C lạnh hơn nhiệt độ ${t1}°C.`, false], ['Nước sôi ở 100°C và nước đá đang tan ở 0°C.', true]],
        },
      }[kind] || {
        title: 'Khám phá hệ thống đơn vị đo lường lớp 3 (mm, g, ml, °C):', ex: '1 cm = 10 mm · 1 kg = 1 000 g · 1 l = 1 000 ml',
        steps: ['Đo độ dài ngắn: mi-li-mét (mm); đo khối lượng nhẹ: gam (g).', 'Đo dung tích nhỏ: mi-li-lít (ml); đo độ nóng lạnh: độ C (°C).', 'Đọc chính xác vạch chia trên thước kẻ, cân đồng hồ, ca đong và nhiệt kế.'],
        rule: 'Luôn kiểm tra đơn vị trước khi tính toán và so sánh các số đo.',
        tryItems: [{ q: '1 kg =', a: '1 000 g' }, { q: '1 l =', a: '1 000 ml' }],
        viz: [
          { vizType: 'measure3', h: 130, params: { mode: 'rulerMm', mm: mm1 }, caption: 'Thước mm' },
          { vizType: 'measure3', h: 130, params: { mode: 'dialScale', grams: g1 }, caption: 'Cân đồng hồ g' },
          { vizType: 'measure3', h: 130, params: { mode: 'beakerMl', ml: m1 }, caption: 'Ca đong ml' },
        ],
        tfs: [['1 kg bằng 1 000 g và 1 l bằng 1 000 ml.', true], ['1 cm bằng 100 mm.', false], ['37°C ấm hơn 20°C.', true]],
      }
      return [
        exploreBlk(cfg.title, { badge: 'Quan sát mẫu · Đo lường', example: cfg.ex, steps: cfg.steps, rule: cfg.rule, tryItems: cfg.tryItems }),
        vizRow('Quan sát dụng cụ đo lường rồi đọc số đo chính xác:', cfg.viz),
        tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', cfg.tfs),
      ]
    }
    if (goal === 'hd') {
      const c1 = rng.int(3, 9), c2 = rng.int(2, 8)
      const b1 = fillEqs('Đổi đơn vị đo lường cơ bản (Số ?):', [
        [`${c1} cm`, c1 * 10, 'mm'],
        [`${c2 * 10} mm`, c2, 'cm'],
        ['1 kg', 1000, 'g'],
        ['1 l', 1000, 'ml'],
      ])
      const b2 = fillEqs('Thực hiện phép tính có kèm đơn vị đo:', [
        [`${mm1} mm + ${mm2} mm`, mm1 + mm2, 'mm'],
        [`${g1} g + ${g2} g`, g1 + g2, 'g'],
        [`1000 ml − ${m1} ml`, 1000 - m1, 'ml'],
        [`${t2}°C − ${t1}°C`, t2 - t1, '°C'],
      ])
      const w = kind === 'g3_temp'
        ? word1(
            `Buổi sáng nhiệt độ ngoài trời là ${t1}°C, đến buổi trưa nhiệt độ tăng lên ${t2}°C. Hỏi buổi trưa nóng hơn buổi sáng bao nhiêu độ C?`,
            [`Buổi sáng: ${t1}°C`, `Buổi trưa: ${t2}°C`, `Nóng hơn: ? °C`],
            'Buổi trưa nóng hơn buổi sáng số độ C là:', `${t2} − ${t1} = ${t2 - t1} (°C)`, `Đáp số: ${t2 - t1}°C.`,
          )
        : kind === 'g3_ml'
          ? word1(
              `Trong bình có 1 000 ml nước. Mai rót ra ${m1} ml để tưới hoa. Hỏi trong bình còn lại bao nhiêu mi-li-lít nước?`,
              [`Có: 1 000 ml`, `Rót ra: ${m1} ml`, `Còn lại: ? ml`],
              'Số mi-li-lít nước còn lại trong bình là:', `1000 − ${m1} = ${1000 - m1} (ml)`, `Đáp số: ${1000 - m1} ml nước.`,
            )
          : word1(
              `Một hộp bánh cân nặng ${g1} g, một túi kẹo cân nặng ${g2} g. Hỏi cả hộp bánh và túi kẹo cân nặng bao nhiêu gam?`,
              [`Hộp bánh: ${g1} g`, `Túi kẹo: ${g2} g`, `Cả hai: ? g`],
              'Cả hộp bánh và túi kẹo cân nặng là:', `${g1} + ${g2} = ${g1 + g2} (g)`, `Đáp số: ${g1 + g2} g.`,
            )
      return [b1, b2, w]
    }
    // lt
    const cmp = cmpBlk('So sánh các số đo cùng đơn vị (điền >, <, =):', [
      [`${g1} g + ${g2} g`, `1000 g`],
      [`${m1} ml + ${m2} ml`, `1000 ml`],
      [`${mm1} mm + 20 mm`, `${mm2} mm`],
      [`${t2}°C`, `${t1}°C + 10°C`],
    ])
    const mBlk = matchBlk('Nối hai số đo bằng nhau:', [
      ['1 kg', '1 000 g'], ['2 l', '2 000 ml'], ['5 cm', '50 mm'], ['3 dm', '300 mm'],
    ], rng)
    const packG = rng.pick([150, 200, 250]), cnt = 3
    const w2 = word2(
      `Mẹ mua ${cnt} gói đường, mỗi gói cân nặng ${packG} g và 1 hộp sữa cân nặng ${g1} g. Hỏi mẹ đã mua tất cả bao nhiêu gam đường và sữa?`,
      [`Đường: ${cnt} gói × ${packG} g`, `Sữa: ${g1} g`, `Tất cả: ? g`],
      `Số gam đường mẹ mua là:`, `${packG} × ${cnt} = ${packG * cnt} (g)`,
      'Tổng số gam đường và sữa mẹ mua là:', `${packG * cnt} + ${g1} = ${packG * cnt + g1} (g)`,
      `Đáp số: ${packG * cnt + g1} g.`,
    )
    const quiz = robotQuizBlk(
      'Góc Rô-bốt đố em:',
      `Một chai nước mắm đầy chứa 1 l nước mắm. Mẹ đã rót đầy 2 cốc, mỗi cốc ${m1} ml. Hỏi trong chai còn lại bao nhiêu mi-li-lít nước mắm?`,
      `Đổi 1 l = 1 000 ml. Đã rót ${m1} × 2 = ${m1 * 2} ml. Còn lại: 1 000 − ${m1 * 2} = ${1000 - m1 * 2} ml.`,
    )
    return [cmp, mBlk, w2, quiz]
  }

  // ===== CHỦ ĐỀ 6: PHÉP NHÂN, CHIA PV 1 000 & BIỂU THỨC (Bài 36 – 40) =====
  if (kind === 'g3_mul3x1') {
    const p1 = [rng.int(112, 321), 2], p2 = [rng.int(124, 245), 3], p3 = [rng.int(105, 198), 4], p4 = [rng.int(112, 185), 5]
    if (goal === 'kp') {
      const sA = rng.int(124, 236), sB = 3
      const exp = exploreBlk('Khám phá cách nhân số có ba chữ số với số có một chữ số:', {
        badge: 'Quan sát mẫu · Nhân 3 chữ số × 1 chữ số',
        example: `${sA} × ${sB} = ${sA * sB}`,
        steps: [
          `Đặt tính thẳng cột hàng đơn vị.`,
          `Nhân lần lượt từ phải sang trái: hàng đơn vị → hàng chục → hàng trăm.`,
          `Cộng phần nhớ (nếu có) vào tích hàng liền trước. Kết quả: ${sA} × ${sB} = ${sA * sB}.`,
        ],
        rule: 'Quy tắc nhân 3 chữ số với 1 chữ số giống nhân 2 chữ số: luôn nhân từ phải sang trái và nhớ sang hàng kế tiếp.',
        tryItems: [
          { q: `200 × 4 =`, a: '800' },
          { q: `123 × 2 =`, a: '246' },
        ],
      })
      const seq = cellsBlk('Hoàn thành bảng quy luật nhân số tròn trăm với 2:', [
        { vals: [100, 200, 300, 400], blanks: [2] },
        { vals: [200, 400, 600, 800], blanks: [1, 3] },
      ])
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        [`${p1[0]} × 2 = ${p1[0] * 2}`, true],
        [`${p2[0]} × 3 = ${p2[0] * 3 + 10}`, false],
        ['300 × 3 = 900', true],
      ])
      return [exp, seq, tf]
    }
    if (goal === 'hd') {
      const m1 = rng.int(2, 4) * 100, m2 = rng.int(2, 3) * 100
      const mental = fillEqs('Tính nhẩm (tròn trăm × số có 1 chữ số):', [
        [`${m1} × 2`, m1 * 2], [`${m2} × 3`, m2 * 3], ['200 × 4', 800], ['100 × 9', 900],
      ])
      const vert = vertBlock('Đặt tính rồi tính:', [p1, p2, p3, p4].map(([a, b]) => [a, '×', b]))
      const w = word1(
        `Mỗi chuyến xe chở được ${p2[0]} thùng hàng. Hỏi ${p2[1]} chuyến xe như thế chở được tất cả bao nhiêu thùng hàng?`,
        [`1 chuyến: ${p2[0]} thùng`, `${p2[1]} chuyến: ? thùng`, ''],
        `Số thùng hàng ${p2[1]} chuyến xe chở được là:`,
        `${p2[0]} × ${p2[1]} = ${p2[0] * p2[1]} (thùng)`,
        `Đáp số: ${p2[0] * p2[1]} thùng hàng.`,
      )
      return [mental, vert, w]
    }
    // lt
    const expr = exprBlk('Tính giá trị của biểu thức:', [
      `${rng.int(120, 250)} + ${p1[0]} × 2`,
      `950 − ${p2[0]} × 3`,
      `(${rng.int(105, 145)} + 35) × 4`,
    ])
    const spot = spotFixBlk('Giúp Rô-bốt kiểm tra và sửa phép đặt tính nhân:', [
      { a: String(p1[0]), b: '2', op: '×', shown: String(p1[0] * 2), misaligned: false },
      { a: String(p2[0]), b: '3', op: '×', shown: String(p2[0] * 3 - 10), misaligned: false },
      { a: String(p3[0]), b: '4', op: '×', shown: String(p3[0] * 4 + 100), misaligned: false },
    ])
    const w2 = word2(
      `Kho hàng có ${p3[1]} kệ hàng, mỗi kệ xếp ${p3[0]} hộp sữa. Người ta đã xuất bán ${rng.int(180, 260)} hộp sữa. Hỏi trong kho còn lại bao nhiêu hộp sữa?`,
      [`Có: ${p3[1]} kệ × ${p3[0]} hộp`, `Xuất bán: 200 hộp`, `Còn lại: ? hộp`],
      'Số hộp sữa trong kho ban đầu là:', `${p3[0]} × ${p3[1]} = ${p3[0] * p3[1]} (hộp)`,
      'Số hộp sữa còn lại trong kho là:', `${p3[0] * p3[1]} − 200 = ${p3[0] * p3[1] - 200} (hộp)`,
      `Đáp số: ${p3[0] * p3[1] - 200} hộp sữa.`,
    )
    // đồng bộ số 200 trong đề bài w2 cho khớp 100% lời giải
    w2.text = `Kho hàng có ${p3[1]} kệ hàng, mỗi kệ xếp ${p3[0]} hộp sữa. Người ta đã xuất bán 200 hộp sữa. Hỏi trong kho còn lại bao nhiêu hộp sữa?`
    const ciph = cipherBlk(rng, [`${p1[0]} × 2`, `150 × 3`, `125 × 4`, `210 × 4`, `305 × 2`, `115 × 5`])
    return [expr, spot, w2, ciph]
  }

  if (kind === 'g3_div3x1') {
    const mk3 = (d, rem) => {
      const q = rng.int(104, Math.min(245, Math.floor(960 / d)))
      const r = rem ? rng.int(1, d - 1) : 0
      return [Math.min(999, q * d + r), d]
    }
    const d1 = rng.int(3, 5), q1 = rng.int(112, 185)
    if (goal === 'kp') {
      const exp = exploreBlk('Khám phá cách chia số có ba chữ số cho số có một chữ số:', {
        badge: 'Quan sát mẫu · Chia 3 chữ số : 1 chữ số',
        example: `${d1 * q1} : ${d1} = ${q1}`,
        steps: [
          `Lấy chữ số hàng trăm chia trước; nếu chữ số hàng trăm bé hơn số chia thì lấy luôn hai chữ số đầu để chia.`,
          `Hạ lần lượt chữ số hàng chục, rồi hàng đơn vị xuống chia tiếp cho đến hết.`,
          `Chú ý: nếu số đem chia ở một lượt bé hơn số chia thì viết 0 ở thương rồi hạ tiếp chữ số sau.`,
        ],
        rule: 'Chia từ trái sang phải; ở mỗi lượt chia, số dư luôn phải bé hơn số chia.',
        tryItems: [
          { q: '600 : 3 =', a: '200' },
          { q: '840 : 4 =', a: '210' },
        ],
      })
      const seq = cellsBlk('Hoàn thành dãy thương khi chia số tròn trăm cho 2:', [
        { vals: [200, 400, 600, 800], blanks: [2] },
        { vals: [100, 200, 300, 400], blanks: [1, 3] },
      ])
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        [`${d1 * q1} : ${d1} = ${q1}`, true],
        ['608 : 2 = 34', false],
        ['Khi chữ số hàng trăm bé hơn số chia, ta lấy hai chữ số đầu tiên để chia.', true],
      ])
      return [exp, seq, tf]
    }
    if (goal === 'hd') {
      const mental = fillEqs('Tính nhẩm (số tròn trăm chia số có 1 chữ số):', [
        ['600 : 2', 300], ['900 : 3', 300], ['800 : 4', 200], ['500 : 5', 100],
      ])
      const ldiv = longDiv('Đặt tính rồi tính:', [mk3(2, false), mk3(3, false), mk3(4, true), mk3(5, true)])
      const w = word1(
        `Một nhà máy đóng đều ${d1 * q1} hộp bánh vào ${d1} thùng lớn. Hỏi mỗi thùng lớn chứa bao nhiêu hộp bánh?`,
        [`Có tất cả: ${d1 * q1} hộp`, `Đóng đều: ${d1} thùng`, `Mỗi thùng: ? hộp`],
        'Số hộp bánh trong mỗi thùng lớn là:',
        `${d1 * q1} : ${d1} = ${q1} (hộp)`,
        `Đáp số: ${q1} hộp bánh.`,
      )
      return [mental, ldiv, w]
    }
    // lt
    const expr = exprBlk('Tính giá trị của biểu thức:', [
      `${d1 * q1} : ${d1} + ${rng.int(120, 240)}`,
      `(${d1 * q1} − ${d1 * 20}) : ${d1}`,
      `840 : 4 − 75`,
    ])
    const cmp = cmpBlk('So sánh giá trị hai vế (điền >, <, =):', [
      [`648 : 3`, `216`],
      [`840 : 4`, `630 : 3`],
      [`${d1 * q1} : ${d1}`, `${q1 + 15}`],
      [`900 : 3`, `150 × 2`],
    ])
    const dBox = 6, qBox = rng.int(18, 28), rBox = rng.int(1, 5), tot = dBox * qBox + rBox
    const w2 = word2(
      `Một xưởng gốm làm được ${tot} chiếc cốc và đóng vào các hộp, mỗi hộp xếp nhiều nhất ${dBox} chiếc. Hỏi cần ít nhất bao nhiêu hộp để đóng hết toàn bộ số cốc đó?`,
      [`Tổng số cốc: ${tot} chiếc`, `Mỗi hộp: ${dBox} chiếc`, `Cần ít nhất: ? hộp`],
      'Thực hiện phép chia số cốc cho sức chứa mỗi hộp:', `${tot} : ${dBox} = ${qBox} (hộp), dư ${rBox} chiếc`,
      `Vì còn dư ${rBox} chiếc nên cần thêm 1 hộp nữa. Số hộp ít nhất là:`, `${qBox} + 1 = ${qBox + 1} (hộp)`,
      `Đáp số: ${qBox + 1} hộp.`,
    )
    const quiz = robotQuizBlk(
      'Góc Rô-bốt đố em:',
      `Một số chia cho ${d1} được thương là ${q1} và số dư là số dư lớn nhất có thể. Tìm số bị chia đó.`,
      `Số dư lớn nhất là ${d1 - 1}. Số bị chia là: ${q1} × ${d1} + ${d1 - 1} = ${q1 * d1 + d1 - 1}.`,
    )
    return [expr, cmp, w2, quiz]
  }

  if (kind === 'g3_expr' || kind === 'g3_hk1_expr') {
    const a = rng.int(110, 260), b = rng.int(14, 42), c = rng.int(2, 5)
    const d = rng.int(3, 6), q = rng.int(30, 85)
    const p1 = rng.int(25, 65), p2 = rng.int(15, 55), m = rng.int(3, 5)
    const big = rng.int(320, 680), s1 = rng.int(80, 180), s2 = rng.int(40, 120)
    if (goal === 'kp') {
      const exp = exploreBlk('Khám phá thứ tự thực hiện phép tính trong Biểu thức số:', {
        badge: 'Quan sát mẫu · 3 Quy tắc vàng',
        example: `(${p1} + ${p2}) × 2 = ${p1 + p2} × 2 = ${(p1 + p2) * 2}`,
        steps: [
          `Quy tắc 1: Nếu biểu thức chỉ có cộng, trừ (hoặc chỉ có nhân, chia) → tính từ TRÁI sang PHẢI.`,
          `Quy tắc 2: Nếu biểu thức có cộng, trừ, nhân, chia → thực hiện NHÂN, CHIA trước rồi mới CỘNG, TRỪ.`,
          `Quy tắc 3: Nếu biểu thức có dấu ngoặc () → thực hiện các phép tính TRONG NGOẶC trước.`,
        ],
        rule: 'Thứ tự ưu tiên: Ngoặc () → Nhân / Chia → Cộng / Trừ (trái sang phải).',
        tryItems: [
          { q: `20 + 10 × 3 =`, a: '50' },
          { q: `(20 + 10) × 3 =`, a: '90' },
        ],
      })
      const tf = tfBlk('Nhận diện nhanh quy tắc tính giá trị biểu thức — Đúng ghi Đ, sai ghi S:', [
        ['Trong biểu thức có dấu ngoặc (), ta thực hiện các phép tính trong ngoặc trước.', true],
        ['Trong biểu thức có cộng, trừ, nhân, chia, ta thực hiện cộng, trừ trước rồi mới nhân, chia.', false],
        ['Nếu biểu thức chỉ có phép cộng và phép trừ, ta tính lần lượt từ trái sang phải.', true],
      ])
      const mcq = mcqBlk(
        'Khoanh vào chữ đặt trước đáp án đúng:',
        `Giá trị của biểu thức ${a} + ${b} × ${c} là:`,
        [String((a + b) * c), String(a + b * c), String(a + b + c), String(a + b * c + 10)],
        1,
      )
      return [exp, tf, mcq]
    }
    if (goal === 'hd') {
      const e1 = exprBlk('Tính giá trị các biểu thức (không có ngoặc):', [
        `${big} − ${s1} + ${s2}`,
        `${a} + ${b} × ${c}`,
        `${d * q} : ${d} + ${s2}`,
        `450 − ${b} × ${c}`,
      ])
      const e2 = exprBlk('Tính giá trị các biểu thức (có dấu ngoặc):', [
        `(${d * q} − ${d * 10}) : ${d}`,
        `${m} × (${p1} + ${p2})`,
      ])
      const w = word1(
        `Lan có ${p1} nhãn vở, Mai có ${p2} nhãn vở. Số nhãn vở của cả hai bạn được chia đều vào 5 phong bì. Hỏi mỗi phong bì có bao nhiêu nhãn vở? (Biết ${p1} + ${p2} = ${p1 + p2})`,
        [`Lan: ${p1} · Mai: ${p2}`, `Chia đều: 5 phong bì`, `Mỗi phong bì: ? nhãn`],
        'Số nhãn vở có trong mỗi phong bì là:',
        `(${p1} + ${p2}) : 5 = ${Math.floor((p1 + p2) / 5)} (nhãn vở)`,
        `Đáp số: ${Math.floor((p1 + p2) / 5)} nhãn vở.`,
      )
      // đảm bảo chia hết cho 5
      const pp1 = rng.int(4, 12) * 5, pp2 = rng.int(3, 9) * 5
      w.text = `Lan có ${pp1} nhãn vở, Mai có ${pp2} nhãn vở. Cô giáo gộp lại rồi chia đều vào 5 phong bì. Viết biểu thức tính số nhãn vở trong mỗi phong bì.`
      w.sum = [`Lan: ${pp1} nhãn · Mai: ${pp2} nhãn`, `Chia đều: 5 phong bì`, `Mỗi phong bì: ? nhãn`]
      w.calculation = `(${pp1} + ${pp2}) : 5 = ${(pp1 + pp2) / 5} (nhãn vở)`
      w.finalAnswer = `Đáp số: ${(pp1 + pp2) / 5} nhãn vở.`
      return [e1, e2, w]
    }
    // lt
    const cmp = cmpBlk('So sánh giá trị hai biểu thức (điền >, <, =):', [
      [`${p1} + ${p2} × 2`, `(${p1} + ${p2}) × 2`],
      [`${a} + ${b} × ${c}`, `${a + b * c}`],
      [`120 : 3 + 40`, `120 : (3 + 3)`],
      [`${m} × (${p1} − 10)`, `${m} × ${p1} − 10`],
    ])
    const pairs = uniqueMatchPairs(rng, 4, () => {
      const x = rng.int(12, 45), y = rng.int(4, 15), k = rng.int(2, 4)
      const val = x + y * k
      return { val, left: `${x} + ${y} × ${k}`, right: String(val) }
    })
    const mBlk = matchBlk('Nối mỗi biểu thức với giá trị đúng của nó:', pairs, rng)
    const ciph = cipherBlk(rng, [`15 + 5 × 4`, `(12 + 8) × 3`, `80 − 60 : 2`, `4 × (25 − 10)`, `100 : 5 + 30`, `(90 − 30) : 6`])
    const quiz = robotQuizBlk(
      'Góc Rô-bốt đố em:',
      'Hãy đặt một cặp dấu ngoặc đơn () vào biểu thức 40 + 20 × 3 − 10 để được kết quả LỚN NHẤT.',
      '(40 + 20) × 3 − 10 = 60 × 3 − 10 = 170.',
    )
    return [cmp, mBlk, ciph, quiz]
  }

  if (kind === 'g3_ratio') {
    const k1 = rng.int(2, 6), b1 = rng.int(4, 12)
    const k2 = rng.int(3, 7), b2 = rng.int(3, 11)
    const k3 = rng.int(2, 5), b3 = rng.int(5, 14)
    if (goal === 'kp') {
      const exp = exploreBlk('Khám phá cách tìm "Số lớn gấp mấy lần số bé":', {
        badge: 'Quan sát mẫu · So sánh gấp mấy lần',
        example: `Số lớn ${k1 * b1}, số bé ${b1} → ${k1 * b1} : ${b1} = ${k1} (lần)`,
        steps: [
          `Đoạn AB dài ${k1 * b1} cm, đoạn CD dài ${b1} cm.`,
          `Muốn biết AB dài gấp mấy lần CD, ta lấy độ dài AB chia cho độ dài CD: ${k1 * b1} : ${b1} = ${k1} (lần).`,
          `Chú ý đơn vị của phép tính so sánh gấp mấy lần là "(lần)".`,
        ],
        rule: 'Muốn biết số lớn gấp mấy lần số bé, ta lấy SỐ LỚN CHIA CHO SỐ BÉ.',
        tryItems: [
          { q: `${k2 * b2} gấp ${b2} số lần là:`, a: `${k2} lần` },
          { q: `${k3 * b3} gấp ${b3} số lần là:`, a: `${k3} lần` },
        ],
      })
      const viz = vizRow('Quan sát tam giác số rồi tìm thương (số lần):', [
        { vizType: 'flowCalc', h: 110, params: { mode: 'triangle', top: k1 * b1, left: b1, right: k1, hide: 'right' }, caption: `${k1 * b1} gấp mấy lần ${b1}?` },
        { vizType: 'flowCalc', h: 110, params: { mode: 'triangle', top: k2 * b2, left: b2, right: k2, hide: 'right' }, caption: `${k2 * b2} gấp mấy lần ${b2}?` },
      ])
      const tf = tfBlk('Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', [
        ['Muốn biết số lớn gấp mấy lần số bé, ta lấy số lớn chia cho số bé.', true],
        [`Số ${k1 * b1} gấp số ${b1} là ${k1 * b1 - b1} lần.`, false],
        ['36 gấp 6 là 6 lần.', true],
      ])
      return [exp, viz, tf]
    }
    if (goal === 'hd') {
      const b = fillEqs('Số lớn gấp mấy lần số bé? (Điền số thích hợp):', [
        [`Số lớn ${k1 * b1}, số bé ${b1} → Gấp`, k1, 'lần'],
        [`Số lớn ${k2 * b2}, số bé ${b2} → Gấp`, k2, 'lần'],
        [`Số lớn ${k3 * b3}, số bé ${b3} → Gấp`, k3, 'lần'],
        [`Đoạn AB dài ${k1 * 6} cm, CD dài 6 cm → Gấp`, k1, 'lần'],
      ])
      const w = word1(
        `Con lợn cân nặng ${k2 * b2} kg, con gà cân nặng ${b2} kg. Hỏi con lợn cân nặng gấp mấy lần con gà?`,
        [`Con lợn: ${k2 * b2} kg`, `Con gà: ${b2} kg`, `Con lợn gấp ? lần con gà`],
        'Con lợn cân nặng gấp con gà số lần là:',
        `${k2 * b2} : ${b2} = ${k2} (lần)`,
        `Đáp số: ${k2} lần.`,
      )
      const f2 = fillBlanks('Phân biệt "nhiều hơn bao nhiêu" và "gấp mấy lần":', [
        [`${k1 * b1} nhiều hơn ${b1} là`, k1 * b1 - b1, `đơn vị; ${k1 * b1} gấp ${b1} là ${k1} lần.`],
        [`${k2 * b2} nhiều hơn ${b2} là`, k2 * b2 - b2, `đơn vị; ${k2 * b2} gấp ${b2} là ${k2} lần.`],
      ])
      return [b, f2, w]
    }
    // lt
    const pairs = uniqueMatchPairs(rng, 4, () => {
      const f = rng.int(2, 9), s = rng.int(4, 12)
      return { val: f, left: `${f * s} : ${s}`, right: `${f} lần` }
    })
    const mBlk = matchBlk('Nối phép chia so sánh với số lần tương ứng:', pairs, rng)
    const big = (k1 + 1) * b1, add = b1
    const w2 = word2(
      `Năm nay con ${b1} tuổi, tuổi bố là ${big - add} tuổi. Hỏi sau ${add} năm nữa, tuổi bố gấp mấy lần tuổi con hiện nay?`,
      [`Con hiện nay: ${b1} tuổi`, `Bố hiện nay: ${big - add} tuổi`, `Sau ${add} năm, bố gấp ? lần con hiện nay`],
      `Tuổi bố sau ${add} năm nữa là:`, `${big - add} + ${add} = ${big} (tuổi)`,
      'Số lần tuổi bố sau đó gấp tuổi con hiện nay là:', `${big} : ${b1} = ${k1 + 1} (lần)`,
      `Đáp số: ${k1 + 1} lần.`,
    )
    const quiz = robotQuizBlk(
      'Góc Rô-bốt đố em:',
      `Trong vườn có ${k2 * b2} cây cam và ${b2} cây chanh. Nếu trồng thêm ${b2} cây chanh nữa thì lúc này số cây cam gấp mấy lần số cây chanh?`,
      `Số cây chanh mới là ${b2 * 2} cây. Tỉ số là (${k2 * b2}) : (${b2 * 2})${k2 % 2 === 0 ? ` = ${k2 / 2} lần` : ` (nếu k2 chẵn)`}.`,
    )
    // đảm bảo k2 chẵn trong quiz để chia hết số nguyên
    const kEven = rng.pick([4, 6, 8])
    quiz.question = `Trong vườn có ${kEven * b2} cây cam và ${b2} cây chanh. Nếu trồng thêm ${b2} cây chanh nữa thì số cây cam gấp mấy lần số cây chanh?`
    quiz.answer = `Số cây chanh lúc sau là ${b2} + ${b2} = ${b2 * 2} cây. Số cây cam gấp số cây chanh: ${kEven * b2} : ${b2 * 2} = ${kEven / 2} lần.`
    return [mBlk, w2, quiz]
  }

  // ===== ÔN TẬP CHƯƠNG 6 & ÔN TẬP HỌC KÌ 1 (Bài 40, 41, 42, 43, 44) =====
  const a = rng.int(124, 285), m = rng.int(2, 3), d = rng.int(3, 6), q = rng.int(112, 155), r = rng.int(1, d - 1)
  const rad = rng.int(3, 6), tc = rng.int(20, 35)

  if (goal === 'kp') {
    const exp = exploreBlk('Khám phá & hệ thống kiến thức trọng tâm Học kì 1:', {
      badge: 'Quan sát mẫu · Sơ đồ kiến thức HK1',
      example: `${a} × ${m} = ${a * m} · ${d * q + r} : ${d} = ${q} (dư ${r})`,
      steps: [
        'Phép nhân, phép chia trong phạm vi 1 000: đặt tính thẳng cột, nhân từ phải sang trái, chia từ trái sang phải.',
        'Giá trị biểu thức: Ngoặc () → Nhân/Chia → Cộng/Trừ.',
        'Hình học & Đo lường: 1 cm = 10 mm, 1 kg = 1 000 g, 1 l = 1 000 ml, đường kính = bán kính × 2.',
      ],
      rule: 'Đọc kĩ yêu cầu, kiểm tra đơn vị đo và thử lại bằng phép tính ngược sau khi làm bài.',
      tryItems: [
        { q: `Hình tròn bán kính ${rad} cm → Đường kính =`, a: `${rad * 2} cm` },
        { q: `1/4 của 48 là:`, a: '12' },
      ],
    })
    const viz = vizRow('Quan sát hình ảnh trực quan và đọc kết quả:', [
      { vizType: 'circleGeo', h: 120, params: { showDiameter: true, showRadius: true, radiusVal: `${rad} cm` }, caption: `Hình tròn r = ${rad} cm` },
      { vizType: 'fraction', h: 120, params: { shape: 'circle', parts: rng.pick([3, 4, 5, 6]), hideAnswer: true }, caption: 'Một phần mấy?' },
      { vizType: 'measure3', h: 120, params: { mode: 'thermometer', temp: tc }, caption: 'Đọc nhiệt kế (°C)' },
    ])
    const tf = tfBlk('Kiểm tra nhanh kiến thức HK1 — Đúng ghi Đ, sai ghi S:', [
      ['Trong biểu thức có dấu ngoặc, ta luôn tính trong ngoặc trước.', true],
      ['Trong phép chia cho 6, số dư lớn nhất có thể là 6.', false],
      ['1 kg = 1 000 g và 1 l = 1 000 ml.', true],
    ])
    return [exp, viz, tf]
  }

  if (goal === 'hd') {
    const vert = vertBlock('Đặt tính rồi tính (phép nhân):', [[a, '×', m], [rng.int(115, 230), '×', 4], [rng.int(24, 48), '×', 3], [rng.int(108, 195), '×', 5]])
    const ldiv = longDiv('Đặt tính rồi tính (phép chia):', [[d * q, d], [d * q + r, d], [84, 4], [648, 3]])
    const w = word1(
      `Một cửa hàng nhập về ${d * q} kg gạo, chia đều vào ${d} kho nhỏ. Hỏi mỗi kho nhỏ chứa bao nhiêu ki-lô-gam gạo?`,
      [`Tổng số gạo: ${d * q} kg`, `Chia đều: ${d} kho`, `Mỗi kho: ? kg`],
      'Số ki-lô-gam gạo trong mỗi kho nhỏ là:',
      `${d * q} : ${d} = ${q} (kg)`,
      `Đáp số: ${q} kg gạo.`,
    )
    return [vert, ldiv, w]
  }

  // lt (Luyện tập tổng hợp HK1)
  const expr = exprBlk('Tính giá trị của biểu thức:', [
    `${rng.int(120, 280)} + ${rng.int(16, 42)} × 4`,
    `(${rng.int(50, 80) * 6} − ${rng.int(10, 20) * 6}) : 6`,
    `648 : 3 + 125`,
  ])
  const cmp = cmpBlk('So sánh giá trị biểu thức (điền >, <, =):', [
    [`${a} × ${m}`, `${a * m + 10}`],
    [`${d * q} : ${d}`, `${q}`],
    [`150 × 4`, `300 × 2`],
    [`240 : 4 + 40`, `100`],
  ])
  const v1 = rng.int(18, 32), k = rng.int(2, 4)
  const w2 = word2(
    `Kho thứ nhất có ${v1} bao gạo. Kho thứ hai có số bao gạo gấp ${k} lần kho thứ nhất. Hỏi cả hai kho có tất cả bao nhiêu bao gạo?`,
    [`Kho 1: ${v1} bao`, `Kho 2: gấp ${k} lần kho 1`, `Cả hai kho: ? bao`],
    'Số bao gạo ở kho thứ hai là:', `${v1} × ${k} = ${v1 * k} (bao)`,
    'Số bao gạo ở cả hai kho là:', `${v1} + ${v1 * k} = ${v1 + v1 * k} (bao)`,
    `Đáp số: ${v1 + v1 * k} bao gạo.`,
    { mode: 'times', label1: 'Kho 1', label2: 'Kho 2', val1: String(v1), val2: String(k), unit: 'bao', factor: k, showTotal: true },
  )
  const ciph = cipherBlk(rng, ['120 × 3', '450 − 180', '84 : 4', '25 × 4', '630 : 7', '150 + 250'])
  return [expr, cmp, w2, ciph]
}
