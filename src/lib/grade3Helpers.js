// Bộ hàm dựng khối bài tập sư phạm dùng chung cho Tập 1 (Bài 1–44) & Tập 2 (Bài 45–81) Toán 3 – KNTT
import { uid } from './id'

export const blk = (type, prompt, extra = {}) => ({ id: uid(), type, prompt, icon: null, style: {}, ...extra })

export const fmtSp = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

export const ROMAN_20 = [
  '', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X',
  'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX',
]

export const NAMES = ['Minh', 'Lan', 'An', 'Hà', 'Nam', 'Mai', 'Khoa', 'Vy', 'Long', 'Chi', 'Bảo', 'Thư']
export const UNITS_OBJ = [
  ['quyển vở', 'quyển'], ['bút chì', 'chiếc'], ['viên bi', 'viên'],
  ['quả cam', 'quả'], ['bông hoa', 'bông'], ['quyển truyện', 'quyển'],
]

// Làm tròn chuẩn SGK: chữ số hàng xét < 5 làm tròn xuống, >= 5 làm tròn lên
export function roundSgk(n, unit) {
  const rem = n % unit
  return rem >= unit / 2 ? n - rem + unit : n - rem
}

// Đọc số tự nhiên tiếng Việt chuẩn SGK Tiểu học (0 → 100 000)
const DIGITS_VN = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín']

function readGroup3(n, showZeroHundred) {
  const h = Math.floor(n / 100)
  const t = Math.floor((n % 100) / 10)
  const u = n % 10
  const parts = []
  if (h > 0 || showZeroHundred) parts.push(`${DIGITS_VN[h]} trăm`)
  if (t > 1) {
    parts.push(`${DIGITS_VN[t]} mươi`)
    if (u === 1) parts.push('mốt')
    else if (u === 5) parts.push('lăm')
    else if (u > 0) parts.push(DIGITS_VN[u])
  } else if (t === 1) {
    parts.push('mười')
    if (u === 5) parts.push('lăm')
    else if (u > 0) parts.push(DIGITS_VN[u])
  } else if (u > 0) {
    if (h > 0 || showZeroHundred) parts.push('linh')
    parts.push(DIGITS_VN[u])
  }
  return parts.join(' ')
}

export function readVnNumber(num) {
  const n = Math.max(0, Math.floor(Number(num) || 0))
  if (n === 0) return 'Không'
  const th = Math.floor(n / 1000)
  const rem = n % 1000
  const parts = []
  if (th > 0) parts.push(`${readGroup3(th, false)} nghìn`)
  if (rem > 0) parts.push(readGroup3(rem, th > 0))
  const text = parts.join(' ').trim()
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/* ---------- Các hàm dựng khối bài tập chuẩn ---------- */
export const exploreBlk = (prompt, opts) => blk('explore', prompt, opts)

export const fillEqs = (prompt, list) => blk('fill', prompt, {
  items: list.map(([left, ans, unit = '']) => ({ k: 'eq', left, ans: String(ans), unit })),
})

export const fillBlanks = (prompt, list) => blk('fill', prompt, {
  items: list.map(([pre, ans, post]) => ({ k: 'eq2', pre, ans: String(ans), post })),
})

export const cellsBlk = (prompt, rows) => blk('fill', prompt, {
  items: rows.map(({ vals, blanks, line = false }) => ({
    k: 'cells',
    line: !!line,
    cells: vals.map((v, i) => (blanks.includes(i) ? { a: String(v) } : { t: String(v) })),
  })),
})

export const vertBlock = (prompt, list) => blk('vertical', prompt, {
  items: list.map(([a, op, b]) => ({ a: String(a), op, b: String(b) })),
})

export const longDiv = (prompt, list) => blk('longdiv', prompt, {
  items: list.map(([dividend, divisor]) => ({ dividend: String(dividend), divisor: String(divisor) })),
})

export const exprBlk = (prompt, list) => blk('expr', prompt, {
  items: list.map((expr, i) => ({ label: `${String.fromCharCode(97 + i)})`, expr })),
})

export const cmpBlk = (prompt, list) => blk('compare', prompt, {
  items: list.map(([l, r]) => ({ l: String(l), r: String(r) })),
})

export const tfBlk = (prompt, list) => blk('truefalse', prompt, {
  items: list.map(([text, v]) => ({ text, v })),
})

export const mcqBlk = (prompt, question, options, correct) => blk('mcq', prompt, {
  shape: 'cloud',
  question,
  options: options.map((text, i) => ({ key: String.fromCharCode(65 + i), text })),
  correct,
})

export const matchBlk = (prompt, pairs, rng) => {
  const order = rng.shuffle(pairs.map((_, i) => i))
  return blk('match', prompt, {
    left: pairs.map(([l]) => ({ icon: null, label: String(l) })),
    right: order.map((idx) => ({ icon: null, label: String(pairs[idx][1]) })),
    map: pairs.map((_, i) => order.indexOf(i)),
  })
}

export const vizRow = (prompt, items) => blk('vizrow', prompt, { items })

export const word1 = (text, sum, stmt, calc, finalAns, prompt = 'Giải bài toán sau:') => blk('word', prompt, {
  steps: 1,
  lines: 4,
  sumLines: 3,
  text,
  sum,
  solutionStatement: stmt,
  calculation: calc,
  finalAnswer: finalAns,
})

export const word2 = (text, sum, stmt1, calc1, stmt2, calc2, finalAns, diagram, prompt = 'Giải bài toán vận dụng (2 bước tính):') => blk('word', prompt, {
  steps: 2,
  lines: 6,
  sumLines: 3,
  showDiagram: !!diagram,
  diagram,
  text,
  sum,
  solutionStatement: stmt1,
  calculation: calc1,
  solutionStatement2: stmt2,
  calculation2: calc2,
  finalAnswer: finalAns,
})

export const placeValueBlk = (prompt, rows) => blk('placevalue', prompt, {
  rows: rows.map((r) => ({
    num: String(r.num),
    hide: r.hide,
    read: r.read || readVnNumber(r.num),
  })),
})

export const roundMachineBlk = (prompt, items) => blk('roundmachine', prompt, { items })

export const mulWheelBlk = (prompt, items) => blk('mulwheel', prompt, { items })

export const pyramidBlk = (prompt, opts) => blk('pyramid', prompt, opts)

export const romanMazeBlk = (prompt, steps) => blk('romanmaze', prompt, { steps })

export const raceChainBlk = (prompt, start, hops) => blk('racechain', prompt, { start, hops })

export const areaCompareBlk = (prompt, left, right) => blk('areacompare', prompt, { left, right })

export const miniMarketBlk = (prompt, items, paid) => blk('minimarket', prompt, { items, paid })

export const probBoxBlk = (prompt, items) => blk('probbox', prompt, { items })

export const statsTableBlk = (prompt, opts) => blk('statstable', prompt, opts)

export const spotFixBlk = (prompt, items) => blk('spotfix', prompt, { icon: 'robot', items })

export const robotQuizBlk = (prompt, question, answer) => blk('robotquiz', prompt, { question, answer })

export const mazeBlk = (prompt, { mazeTheme = 'mouse', cells, path }) => blk('maze', prompt, {
  mazeTheme,
  size: 3,
  cells: cells.map(String),
  path,
})

// Bộ từ khóa di tích Việt Nam cho trò chơi Giải mã mật thư (6 chữ cái)
const CIPHER_WORDS = [
  { name: 'Vịnh Hạ Long', letters: ['H', 'Ạ', 'L', 'O', 'N', 'G'] },
  { name: 'Phố cổ Hội An', letters: ['H', 'Ộ', 'I', 'A', 'N', '!'] },
  { name: 'Thủ đô Hà Nội', letters: ['H', 'À', 'N', 'Ộ', 'I', '!'] },
  { name: 'Thành phố Đà Lạt', letters: ['Đ', 'À', 'L', 'Ạ', 'T', '!'] },
  { name: 'Đảo Phú Quốc', letters: ['P', 'H', 'Ú', 'Q', 'U', 'Ố'] },
  { name: 'Cầu Cần Thơ', letters: ['C', 'Ầ', 'N', 'T', 'H', 'Ơ'] },
]

export const cipherBlk = (rng, exprs, promptPrefix = 'Trò chơi Giải mã mật thư: Tính rồi viết chữ cái tương ứng để tìm địa danh Việt Nam') => {
  const chosen = rng.pick(CIPHER_WORDS.filter((w) => !w.letters.includes('!')))
  const letters = chosen.letters.slice(0, exprs.length)
  return blk('cipher', `${promptPrefix}:`, {
    items: exprs.map((expr, i) => ({ letter: letters[i] || 'A', expr })),
  })
}

// Tìm đường đi ngắn nhất hợp lệ (4 hướng kề cạnh) từ ô 0 đến ô cuối cùng (size*size - 1) trong tập ô path
// Đảm bảo Đáp án GV KHÔNG BAO GIỜ tô dư ô nhánh ngoài đường đi chính
export function computeShortestMazePath(size, path = []) {
  const n = size === 4 ? 4 : 3
  const goal = n * n - 1
  const allowed = new Set(Array.isArray(path) ? path : [])
  if (!allowed.has(0) || !allowed.has(goal)) return [...allowed]

  const queue = [0]
  const prev = new Map([[0, -1]])
  while (queue.length > 0) {
    const cur = queue.shift()
    if (cur === goal) {
      const res = []
      let p = cur
      while (p !== -1) {
        res.push(p)
        p = prev.get(p)
      }
      return res.reverse()
    }
    const r = Math.floor(cur / n)
    const c = cur % n
    const dirs = [
      [r, c + 1],
      [r + 1, c],
      [r, c - 1],
      [r - 1, c],
    ]
    for (const [nr, nc] of dirs) {
      if (nr < 0 || nr >= n || nc < 0 || nc >= n) continue
      const next = nr * n + nc
      if (allowed.has(next) && !prev.has(next)) {
        prev.set(next, cur)
        queue.push(next)
      }
    }
  }
  return [...allowed]
}

// Tạo bài toán mê cung 3×3 tìm đường qua các ô thỏa điều kiện (đường đi ngắn nhất duy nhất từ ô 0 → ô 8, không nhánh thừa)
const MAZE_PATHS = [
  [0, 1, 4, 7, 8],
  [0, 3, 4, 5, 8],
  [0, 3, 4, 7, 8],
  [0, 1, 2, 5, 8],
]

export function buildMaze(rng, prompt, goodGen, badGen, theme = 'bee') {
  const rawPath = rng.pick(MAZE_PATHS)
  const path = computeShortestMazePath(3, rawPath)
  const pathSet = new Set(path)
  const cells = Array.from({ length: 9 }, (_, i) => (pathSet.has(i) ? goodGen(i) : badGen(i)))
  return mazeBlk(prompt, { mazeTheme: theme, cells, path })
}

// Đảm bảo danh sách cặp nối (match) luôn có kết quả số phân biệt
export function uniqueMatchPairs(rng, count, factory) {
  const out = []
  const usedVals = new Set()
  let guard = 0
  while (out.length < count && guard++ < 150) {
    const item = factory(out.length)
    if (!item || usedVals.has(item.val)) continue
    usedVals.add(item.val)
    out.push([item.left, item.right])
  }
  return out
}
