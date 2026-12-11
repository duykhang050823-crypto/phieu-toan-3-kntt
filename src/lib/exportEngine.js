import {
  AlignmentType, BorderStyle, Document, Packer, PageBreak, PageOrientation,
  Paragraph, Table, TableCell, TableRow, TextRun, WidthType,
} from 'docx'
import { saveAs } from 'file-saver'
import { toPng } from 'html-to-image'
import { GOALS, lessonByNo } from '../data/curriculum'
import { calcVertical, computeLongDivision, evalExpr, evalExpressionStep } from './math'

const FONT = 'Arial'
const NO_BORDER = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' }
const NO_BORDERS = { top: NO_BORDER, bottom: NO_BORDER, left: NO_BORDER, right: NO_BORDER }
const THIN_BORDER = { style: BorderStyle.SINGLE, size: 6, color: '334155' }
const BOX_BORDERS = { top: THIN_BORDER, bottom: THIN_BORDER, left: THIN_BORDER, right: THIN_BORDER }
const DOTTED_BOTTOM = { top: NO_BORDER, left: NO_BORDER, right: NO_BORDER, bottom: { style: BorderStyle.DOTTED, size: 6, color: '64748B' } }

const run = (text, opts = {}) => new TextRun({ text: String(text ?? ''), font: FONT, size: opts.size || 26, bold: opts.bold, italics: opts.italic, color: opts.color || '111827' })
const p = (children, opts = {}) => new Paragraph({
  children: Array.isArray(children) ? children : [run(children, opts)],
  alignment: opts.align || AlignmentType.LEFT,
  spacing: { before: opts.before ?? 60, after: opts.after ?? 80, line: opts.line ?? 300 },
  indent: opts.indent ? { left: opts.indent } : undefined,
})

function buildHeaderDocx(meta, hiddenHeaderParts = []) {
  const hidden = new Set(Array.isArray(hiddenHeaderParts) ? hiddenHeaderParts : [])
  const lesson = lessonByNo(meta.lessonNo)
  const goal = GOALS.find((g) => g.id === meta.goal)?.label || ''
  const subtitle = meta.subtitle ?? `Bài ${lesson.no}: ${lesson.title} · ${goal}`
  const rows = []
  if (!hidden.has('school') || !hidden.has('date')) {
    rows.push(new TableRow({
      children: [
        new TableCell({ borders: NO_BORDERS, width: { size: 55, type: WidthType.PERCENTAGE }, children: [p(hidden.has('school') ? '' : `Trường: ${meta.school || '………………………………'}`, { size: 24, bold: true })] }),
        new TableCell({ borders: NO_BORDERS, width: { size: 45, type: WidthType.PERCENTAGE }, children: [p(hidden.has('date') ? '' : (meta.date || 'Thứ ……, ngày ….. tháng ….. năm ………'), { size: 24, align: AlignmentType.RIGHT })] }),
      ],
    }))
  }
  if (!hidden.has('className') || !hidden.has('studentName')) {
    rows.push(new TableRow({
      children: [
        new TableCell({ borders: NO_BORDERS, children: [p(hidden.has('className') ? '' : `Lớp: ${meta.className || '…………'}`, { size: 24, bold: true })] }),
        new TableCell({ borders: NO_BORDERS, children: [p(hidden.has('studentName') ? '' : `Họ và tên: ${meta.studentName || '…………………………………………'}`, { size: 24, bold: true })] }),
      ],
    }))
  }
  const out = []
  if (rows.length) out.push(new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, borders: NO_BORDERS, rows }))
  if (!hidden.has('titleBand')) {
    if (!hidden.has('title')) out.push(p([run(meta.title || 'PHIẾU HỌC TẬP – TOÁN 3', { size: 34, bold: true, color: '1E3A8A' })], { align: AlignmentType.CENTER, before: 140, after: 40 }))
    if (!hidden.has('subtitle')) out.push(p([run(subtitle, { size: 26, bold: true, color: '334155' })], { align: AlignmentType.CENTER, before: 0, after: 180 }))
  }
  return out
}

function buildBlockDocx(b, exNo, showAns) {
  const out = []
  const isEval = ['selfeval', 'praise', 'footer'].includes(b.type)
  if (b.hidden) return out

  if (!isEval && (!b.hideBadge || !b.hidePrompt)) {
    const runs = []
    if (!b.hideBadge) runs.push(run(`Bài ${exNo}. `, { bold: true, size: 26, color: '0F766E' }))
    if (!b.hidePrompt) runs.push(run(b.prompt || '', { bold: true, size: 26 }))
    out.push(p(runs, { before: 160, after: 80 }))
  }

  if (b.type === 'fill') {
    const rows = []
    const items = b.items || []
    for (let i = 0; i < items.length; i += 3) {
      const slice = items.slice(i, i + 3)
      rows.push(new TableRow({
        children: slice.map((it) => {
          let txt = ''
          if (it.k === 'eq') {
            const v = evalExpr(it.left)
            txt = `${it.left} = ${showAns ? (v ?? it.ans) : '[     ]'} ${it.unit || ''}`.trim()
          } else if (it.k === 'eq2') {
            txt = `${it.pre} ${showAns ? it.ans : '[     ]'} ${it.post}`
          } else if (it.k === 'cells') {
            txt = (it.cells || []).map((c) => (c.a !== undefined ? (showAns ? `[${c.a}]` : '[   ]') : c.t)).join('   →   ')
          } else if (it.k === 'split') {
            const c = it.cells || []
            const fmt = (x) => (x?.a !== undefined ? (showAns ? x.a : '?') : x?.t || '')
            txt = `Tách/Gộp: ${fmt(c[0])} = ${fmt(c[1])} + ${fmt(c[2])}`
          } else if (it.k === 'count') {
            txt = `Có ${showAns ? it.n : '[   ]'} ${it.label || 'hình'}`
          } else if (it.k === 'groups') {
            txt = `${it.per} × ${it.groups} = ${showAns ? it.per * it.groups : '[   ]'}`
          }
          return new TableCell({ borders: NO_BORDERS, children: [p(txt, { size: 26 })] })
        }),
      }))
    }
    if (rows.length) out.push(new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, borders: NO_BORDERS, rows }))
  } else if (b.type === 'longdiv') {
    const items = b.items || []
    if (items.length) {
      out.push(new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        borders: NO_BORDERS,
        rows: [new TableRow({
          children: items.map((it) => {
            const div = computeLongDivision(it.dividend, it.divisor)
            const remTxt = div.remainder > 0 ? ` (dư ${div.remainder})` : ''
            return new TableCell({
              borders: BOX_BORDERS,
              children: [
                p(`${div.dividend}  |  ${div.divisor}`, { bold: true, align: AlignmentType.CENTER, size: 26 }),
                p(showAns ? `Thương: ${div.quotient}${remTxt}` : '…………………', { align: AlignmentType.CENTER, size: 24, color: showAns ? 'E11D48' : '111827', bold: showAns }),
              ],
            })
          }),
        })],
      }))
    }
  } else if (b.type === 'expr') {
    ;(b.items || []).forEach((it) => {
      const { step1, finalVal } = evalExpressionStep(it.expr)
      const s1 = it.step1Override || step1
      const fin = it.finalOverride || finalVal
      out.push(p(`${it.label ? `${it.label} ` : ''}${it.expr}`, { bold: true, size: 26 }))
      out.push(p(`    = ${showAns ? (s1 || fin) : '…………………………………'}`, { size: 25, color: showAns ? 'E11D48' : '111827', bold: showAns }))
      out.push(p(`    = ${showAns && s1 ? fin : '…………………………………'}`, { size: 25, color: showAns ? 'E11D48' : '111827', bold: showAns }))
    })
  } else if (b.type === 'statstable') {
    const headers = b.headers || []
    const rows = b.rows || []
    if (headers.length) {
      out.push(new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          new TableRow({ children: headers.map((h) => new TableCell({ borders: BOX_BORDERS, children: [p(h, { bold: true, align: AlignmentType.CENTER, size: 24 })] })) }),
          ...rows.map((r) => new TableRow({ children: r.map((c) => new TableCell({ borders: BOX_BORDERS, children: [p(c, { align: AlignmentType.CENTER, size: 24 })] })) })),
        ],
      }))
    }
    ;(b.questions || []).forEach((item, idx) => {
      out.push(p(`${String.fromCharCode(97 + idx)}) ${item.q}  ${showAns ? item.ans : '………………………'}`, { size: 25, color: showAns ? 'E11D48' : '111827' }))
    })
    if (b.prob) {
      out.push(p(`${b.prob.text}  ${showAns ? `[✓ ${b.prob.answer}]` : '☐ Chắc chắn   ☐ Có thể   ☐ Không thể'}`, { size: 24 }))
    }
  } else if (b.type === 'vizrow') {
    ;(b.items || []).forEach((it, idx) => {
      const cap = it.caption || `Hình ${idx + 1}`
      const ans = it.answerText ? ` — ${it.answerPrefix || ''} ${showAns ? it.answerText : '……………'}` : ''
      out.push(p(`• ${cap}${ans}`, { size: 25, color: showAns && it.answerText ? 'E11D48' : '111827' }))
    })
  } else if (b.type === 'vertical') {
    const items = b.items || []
    const cells = items.map((it) => {
      const res = calcVertical(it.a, it.b, it.op)
      return new TableCell({
        borders: BOX_BORDERS,
        children: [
          p(String(it.a), { align: AlignmentType.RIGHT, size: 28, bold: true, before: 40, after: 0 }),
          p(`${it.op}  ${it.b}`, { align: AlignmentType.RIGHT, size: 28, bold: true, before: 0, after: 40 }),
          p('————', { align: AlignmentType.RIGHT, size: 24, before: 0, after: 40 }),
          p(showAns && res != null ? String(res) : ' ', { align: AlignmentType.RIGHT, size: 28, bold: true, color: 'E11D48', before: 40, after: 120 }),
        ],
      })
    })
    if (cells.length) out.push(new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows: [new TableRow({ children: cells })] }))
  } else if (b.type === 'compare') {
    const items = b.items || []
    const rows = []
    for (let i = 0; i < items.length; i += 2) {
      rows.push(new TableRow({
        children: items.slice(i, i + 2).map((it) => {
          const l = evalExpr(it.l), r = evalExpr(it.r)
          const sym = l != null && r != null ? (l > r ? '>' : l < r ? '<' : '=') : '…'
          return new TableCell({ borders: NO_BORDERS, children: [p(`${it.l}   ( ${showAns ? sym : '   '} )   ${it.r}`, { size: 26 })] })
        }),
      }))
    }
    if (rows.length) out.push(new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, borders: NO_BORDERS, rows }))
  } else if (b.type === 'truefalse') {
    (b.items || []).forEach((it) => {
      const [lhs, rhs] = String(it.text).split('=')
      const l = rhs !== undefined ? evalExpr(lhs) : null, r = rhs !== undefined ? evalExpr(rhs) : null
      const val = l != null && r != null ? l === r : it.v
      out.push(p(`[ ${showAns && val != null ? (val ? 'Đ' : 'S') : '   '} ]   ${it.text}`, { size: 26 }))
    })
  } else if (b.type === 'match') {
    const n = Math.max((b.left || []).length, (b.right || []).length)
    const rows = Array.from({ length: n }, (_, i) => new TableRow({
      children: [
        new TableCell({ borders: BOX_BORDERS, width: { size: 42, type: WidthType.PERCENTAGE }, children: [p(b.left?.[i]?.label || '', { align: AlignmentType.CENTER, bold: true })] }),
        new TableCell({ borders: NO_BORDERS, width: { size: 16, type: WidthType.PERCENTAGE }, children: [p('•       •', { align: AlignmentType.CENTER })] }),
        new TableCell({ borders: BOX_BORDERS, width: { size: 42, type: WidthType.PERCENTAGE }, children: [p(b.right?.[i]?.label || '', { align: AlignmentType.CENTER, bold: true })] }),
      ],
    }))
    if (rows.length) out.push(new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows }))
  } else if (b.type === 'word') {
    out.push(p(b.text || '', { size: 26, after: 100 }))
    const legacy = Array.isArray(b.sol) ? b.sol : []
    const twoStep = b.steps === 2
    const stmt = b.solutionStatement ?? (legacy.length >= 3 ? legacy[0] : 'Số lượng cần tìm là:')
    const calc = b.calculation ?? (legacy.length >= 3 ? legacy[1] : legacy[0] || '')
    const stmt2 = b.solutionStatement2 ?? 'Tổng số lượng cả hai phần là:'
    const calc2 = b.calculation2 ?? ''
    const ans = b.finalAnswer ?? (legacy.length >= 3 ? legacy[2] : legacy[1] || '')
    const mode = showAns ? 'answer' : (b.displayMode || 'blank')
    const sumLines = Math.max(3, b.sumLines || 3)
    const solLines = Math.max(twoStep ? 5 : 3, b.lines || (twoStep ? 6 : 4))

    const sumChildren = [p([run('Tóm tắt', { bold: true, size: 26 })], { align: AlignmentType.CENTER })]
    for (let i = 0; i < sumLines; i++) {
      const txt = showAns && b.sum?.[i] ? b.sum[i] : '……………………………………'
      sumChildren.push(p(txt, { size: 24, color: showAns && b.sum?.[i] ? 'E11D48' : '64748B' }))
    }

    const solChildren = [p([run('Bài giải', { bold: true, size: 26 })], { align: AlignmentType.CENTER })]
    for (let i = 0; i < solLines; i++) {
      if (mode === 'answer' && i === 0) solChildren.push(p(stmt, { indent: 360, size: 26, color: 'E11D48' }))
      else if (mode === 'answer' && i === 1) solChildren.push(p(calc, { align: AlignmentType.CENTER, size: 26, bold: true, color: 'E11D48' }))
      else if (mode === 'answer' && twoStep && i === 2) solChildren.push(p(stmt2, { indent: 360, size: 26, color: 'E11D48' }))
      else if (mode === 'answer' && twoStep && i === 3) solChildren.push(p(calc2, { align: AlignmentType.CENTER, size: 26, bold: true, color: 'E11D48' }))
      else if (mode === 'answer' && ((twoStep && i === 4) || (!twoStep && i === 2))) solChildren.push(p(ans, { align: AlignmentType.CENTER, size: 26, bold: true, color: 'E11D48' }))
      else if (mode === 'hint' && (i === 0 || (twoStep && i === 2))) solChildren.push(p('Lời giải: ……………………………… là:', { indent: 360, size: 24, color: '64748B' }))
      else if (mode === 'hint' && (i === 1 || (twoStep && i === 3))) solChildren.push(p('……… … ……… = ……… (………)', { align: AlignmentType.CENTER, size: 24, color: '64748B' }))
      else if (mode === 'hint' && ((twoStep && i === 4) || (!twoStep && i === 2))) solChildren.push(p('Đáp số: ……… ………… .', { align: AlignmentType.CENTER, size: 24, color: '64748B' }))
      else solChildren.push(p('…………………………………………………………………………', { align: AlignmentType.CENTER, size: 24, color: '94A3B8' }))
    }

    const wordCols = []
    if (!b.hideSummary) wordCols.push(new TableCell({ borders: BOX_BORDERS, width: { size: b.hideSolution ? 100 : 38, type: WidthType.PERCENTAGE }, children: sumChildren }))
    if (!b.hideSolution) wordCols.push(new TableCell({ borders: BOX_BORDERS, width: { size: b.hideSummary ? 100 : 62, type: WidthType.PERCENTAGE }, children: solChildren }))
    if (wordCols.length) {
      out.push(new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [new TableRow({ children: wordCols })],
      }))
    }
  } else if (b.type === 'chain') {
    const vals = [evalExpr(b.start)]
    const parts = [`[ ${b.start} ]`]
    for (const st of b.steps || []) {
      const prev = vals[vals.length - 1]
      const nxt = prev != null ? evalExpr(`${prev} ${st.op}`) : null
      vals.push(nxt)
      parts.push(` —(${st.op})→  [ ${showAns && nxt != null ? nxt : ' ? '} ]`)
    }
    out.push(p(parts.join(' '), { size: 26, bold: true, align: AlignmentType.CENTER }))
  } else if (b.type === 'maze') {
    const sz = b.size === 4 ? 4 : 3
    const rows = Array.from({ length: sz }, (_, r) => new TableRow({
      children: Array.from({ length: sz }, (__, c) => {
        const idx = r * sz + c
        const onP = showAns && (b.path || []).includes(idx)
        return new TableCell({
          borders: BOX_BORDERS,
          children: [p(b.cells?.[idx] || '', { align: AlignmentType.CENTER, bold: true, color: onP ? 'E11D48' : '111827' })],
        })
      }),
    }))
    out.push(new Table({ width: { size: 70, type: WidthType.PERCENTAGE }, rows }))
  } else if (b.type === 'colorby') {
    out.push(p(`Tô màu ${b.hiColor || 'đỏ'} nếu kết quả > ${b.threshold ?? 15}, màu ${b.loColor || 'xanh'} nếu kết quả < ${b.threshold ?? 15}.`, { size: 24, italic: true }))
    out.push(p((b.items || []).map((it) => {
      const v = evalExpr(it.expr)
      return `( ${it.expr}${showAns && v != null ? ` = ${v}` : ''} )`
    }).join('     '), { size: 26, bold: true }))
  } else if (b.type === 'spotfix') {
    (b.items || []).forEach((it) => {
      const real = calcVertical(it.a, it.b, it.op)
      const ok = !it.misaligned && real != null && String(real) === String(it.shown).trim()
      out.push(p(`Rô-bốt làm: ${it.a} ${it.op} ${it.b} = ${it.shown}   →   [ ${showAns ? (ok ? 'Đ' : 'S') : 'Đ/S'} ]   Đặt tính lại: ${showAns && !ok ? `${it.a} ${it.op} ${it.b} = ${real}` : '………………'}`, { size: 25 }))
    })
  } else if (b.type === 'measure') {
    (b.items || []).forEach((it) => {
      if (it.kind === 'scale') {
        const tot = (it.weights || []).reduce((s, w) => s + Number(w || 0), 0)
        out.push(p(`${it.itemLabel || 'Túi táo'} cân bằng các quả cân (${(it.weights || []).map((w) => `${w}kg`).join(' + ')}) → Nặng: ${showAns ? tot : '[   ]'} ${it.unit || 'kg'}`, { size: 25 }))
      } else if (it.kind === 'jug') {
        out.push(p(`${it.label || 'Bình nước đựng'} (${it.count} ca 1 lít) → ${showAns ? it.count : '[   ]'} ${it.unit || 'l'}`, { size: 25 }))
      } else {
        out.push(p(`${it.label || 'Bút chì dài'}: ${showAns ? it.length : '[   ]'} ${it.unit || 'cm'}`, { size: 25 }))
      }
    })
  } else if (b.type === 'mcq') {
    out.push(p(b.question || '', { size: 26 }))
    out.push(p((b.options || []).map((o, i) => `${o.key}. ${o.text}${showAns && b.correct === i ? ' (✓)' : ''}`).join('       '), { size: 26, bold: true }))
  } else if (b.type === 'placevalue') {
    const hdr = ['Chục nghìn', 'Nghìn', 'Trăm', 'Chục', 'Đơn vị', 'Viết số', 'Đọc số']
    const rows = [
      new TableRow({ children: hdr.map((h) => new TableCell({ borders: BOX_BORDERS, children: [p(h, { bold: true, align: AlignmentType.CENTER, size: 22 })] })) }),
      ...(b.rows || []).map((r) => {
        const d = String(r.num || '').replace(/\D/g, '').padStart(5, ' ').split('')
        return new TableRow({
          children: [
            ...d.map((ch) => new TableCell({ borders: BOX_BORDERS, children: [p(r.hide === 'digits' ? (showAns ? (ch.trim() || '0') : '?') : ch.trim(), { align: AlignmentType.CENTER, size: 22, color: r.hide === 'digits' && showAns ? 'E11D48' : '111827' })] })),
            new TableCell({ borders: BOX_BORDERS, children: [p(r.hide === 'num' ? (showAns ? String(r.num) : '?') : String(r.num), { align: AlignmentType.CENTER, bold: true, size: 22, color: r.hide === 'num' && showAns ? 'E11D48' : '111827' })] }),
            new TableCell({ borders: BOX_BORDERS, children: [p(r.hide === 'read' ? (showAns ? (r.read || '') : '………………') : (r.read || ''), { size: 22, color: r.hide === 'read' && showAns ? 'E11D48' : '111827' })] }),
          ],
        })
      }),
    ]
    out.push(new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows }))
  } else if (b.type === 'cipher') {
    const items = b.items || []
    out.push(p(items.map((it) => `(${it.letter}) ${it.expr} = ${showAns ? (evalExpr(it.expr) ?? '?') : '…'}`).join('   |   '), { size: 24 }))
    out.push(p(`Từ khóa: ${showAns ? items.map((it) => it.letter).join(' ') : items.map(() => '[  ]').join(' ')}`, { size: 26, bold: true, color: showAns ? 'E11D48' : '111827' }))
  } else if (b.type === 'roundmachine') {
    ;(b.items || []).forEach((it) => {
      const u = Number(it.unit) || 100
      const res = Math.floor((Number(it.input) + u / 2) / u) * u
      out.push(p(`${it.input}  —(${it.label})→  ${showAns ? res : '[  ?  ]'}`, { size: 25, bold: true, color: showAns ? 'E11D48' : '111827' }))
    })
  } else if (b.type === 'mulwheel') {
    ;(b.items || []).forEach((w) => {
      const line = (w.nums || []).map((v) => {
        const res = w.op === ':' ? Math.round((v / w.factor) * 100) / 100 : v * w.factor
        return `${v} ${w.op} ${w.factor} = ${showAns ? res : '…'}`
      }).join('   ·   ')
      out.push(p(line, { size: 24 }))
    })
  } else if (b.type === 'pyramid') {
    const base = b.base || [12, 18, 15, 25]
    const r2 = [base[0] + base[1], base[1] + base[2], base[2] + base[3]]
    const r3 = [r2[0] + r2[1], r2[1] + r2[2]]
    const top = r3[0] + r3[1]
    out.push(p(b.mode === 'triangle'
      ? `Tam giác tích 3 đỉnh (${(b.tri || [4, 6, 5]).join(', ')}) → 3 cạnh: ${showAns ? `${(b.tri?.[0] || 4) * (b.tri?.[1] || 6)}, ${(b.tri?.[0] || 4) * (b.tri?.[2] || 5)}, ${(b.tri?.[1] || 6) * (b.tri?.[2] || 5)}` : '?, ?, ?'}`
      : `Tháp 4 tầng — Đáy: ${base.join(', ')} → Đỉnh: ${showAns ? top : '?'}`, { size: 25, bold: true }))
  } else if (b.type === 'romanmaze') {
    out.push(p((b.steps || []).map((s) => `${s.q}${showAns && s.ok ? ' (✓)' : ''}`).join('   |   '), { size: 25, bold: true }))
  } else if (b.type === 'racechain') {
    let cur = Number(b.start) || 12
    const parts = [`[ ${cur} ]`]
    ;(b.hops || []).forEach((h) => {
      if (h.op === 'mul') cur *= h.val
      else if (h.op === 'div') cur = Math.round((cur / h.val) * 100) / 100
      else if (h.op === 'add') cur += h.val
      else cur -= h.val
      parts.push(`—(${h.label})→ [ ${showAns ? cur : ' ? '} ]`)
    })
    out.push(p(parts.join(' '), { size: 25, bold: true }))
  } else if (b.type === 'areacompare') {
    const areaOf = (s) => (s.shape === 'L' ? s.w * s.h - s.cutW * s.cutH : s.w * s.h)
    const aL = areaOf(b.left || { shape: 'L', w: 5, h: 4, cutW: 2, cutH: 2 })
    const aR = areaOf(b.right || { shape: 'rect', w: 4, h: 4 })
    const sym = aL > aR ? '>' : aL < aR ? '<' : '='
    out.push(p(`Diện tích Hình A (${showAns ? `${aL} cm²` : '? cm²'})   [ ${showAns ? sym : '  '} ]   Diện tích Hình B (${showAns ? `${aR} cm²` : '? cm²'})`, { size: 25, bold: true }))
  } else if (b.type === 'minimarket') {
    const items = b.items || []
    const total = items.reduce((s, it) => s + (Number(it.price) || 0), 0)
    const paid = Number(b.paid) || 100000
    out.push(p(items.map((it) => `${it.name}: ${it.price} đ`).join('   |   '), { size: 24 }))
    out.push(p(`Đưa: ${paid} đ · Tổng mua: ${showAns ? `${total} đ` : '…………'} · Tiền thừa: ${showAns ? `${Math.max(0, paid - total)} đ` : '…………'}`, { size: 25, bold: true }))
  } else if (b.type === 'probbox') {
    ;(b.items || []).forEach((it) => {
      out.push(p(`${it.text}   →   ${showAns ? `[✓ ${it.ans}]` : '[ Chắc chắn / Có thể / Không thể ]'}`, { size: 24 }))
    })
  } else if (b.type === 'robotquiz') {
    out.push(p(b.question || '', { size: 25 }))
    out.push(p(`Trả lời: ${showAns ? (b.answer || '') : '………………………………………………………………'}`, { size: 25, bold: true, color: showAns ? 'E11D48' : '64748B' }))
  } else if (isEval) {
    const hiddenLv = Array.isArray(b.hiddenEvalLevels) ? b.hiddenEvalLevels : []
    const lvText = [
      ['excellent', '☐ Hoàn thành xuất sắc'],
      ['good', '☐ Làm tốt'],
      ['practice', '☐ Cần ôn lại'],
    ].filter(([k]) => !hiddenLv.includes(k)).map(([, l]) => l).join('    ')
    const evalChildren = [p(b.evalTitle || b.prompt || 'Góc tự đánh giá & Chinh phục', { bold: true, align: AlignmentType.CENTER, size: 24 })]
    if (lvText) evalChildren.push(p(lvText, { align: AlignmentType.CENTER, size: 20 }))
    if (!b.hideEvalNote) evalChildren.push(p(b.evalNote || 'Bài em thấy thú vị nhất / cần hỏi thêm: …………………………', { align: AlignmentType.LEFT, size: 20, italic: true }))
    const evalCell = new TableCell({
      borders: BOX_BORDERS,
      width: { size: 50, type: WidthType.PERCENTAGE },
      children: evalChildren,
    })
    const praiseCell = new TableCell({
      borders: BOX_BORDERS,
      width: { size: 50, type: WidthType.PERCENTAGE },
      children: [
        p(`${b.praiseTitle || b.prompt || 'Lời nhận xét của thầy/cô'}${b.hideStars ? '' : '   ★★★★★'}`, { bold: true, size: 24 }),
        p(b.praise || '……………………………………………………………………', { size: 24 }),
        p('……………………………………………………………………', { size: 24 }),
      ],
    })
    const cols = b.type === 'selfeval' ? [evalCell] : b.type === 'praise' ? [praiseCell] : [
      ...(b.showEval !== false ? [evalCell] : []),
      ...(b.showPraise !== false ? [praiseCell] : []),
    ]
    if (cols.length) out.push(new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows: [new TableRow({ children: cols })] }))
  }
  return out
}

// 1. Xuất file Word chỉnh sửa được (.docx) thật sự (hỗ trợ lọc theo các trang đã chọn)
export async function exportToDocx(sheet, showAnsGlobal, pageNumbers = null) {
  const { meta, pages = [] } = sheet
  const land = meta.orientation === 'landscape'
  const children = []

  pages.forEach((pg, pIdx) => {
    if (pIdx > 0) children.push(new Paragraph({ children: [new PageBreak()] }))
    if (pg.showHeader) children.push(...buildHeaderDocx(meta, pg.hiddenHeaderParts))
    const showAns = !!showAnsGlobal
    let exNo = 0
    ;(pg.blocks || []).forEach((b) => {
      const isEval = ['selfeval', 'praise', 'footer'].includes(b.type)
      if (!isEval) exNo++
      children.push(...buildBlockDocx(b, exNo, showAns))
    })
  })

  const doc = new Document({
    sections: [{
      properties: {
        page: {
          size: {
            width: land ? 16838 : 11906,
            height: land ? 11906 : 16838,
            orientation: land ? PageOrientation.LANDSCAPE : PageOrientation.PORTRAIT,
          },
          margin: { top: 640, right: land ? 840 : 720, bottom: 640, left: land ? 840 : 720 },
        },
      },
      children,
    }],
  })

  const blob = await Packer.toBlob(doc)
  const suffix = Array.isArray(pageNumbers) && pageNumbers.length > 0 ? `_Trang${pageNumbers.join('-')}` : ''
  saveAs(blob, `phieu-toan-3-bai-${meta.lessonNo}${suffix}.docx`)
}

// 2. Xuất ảnh PNG siêu nét (3x pixelRatio) theo đúng danh sách trang đã chọn để gửi Zalo phụ huynh
export async function exportPagesToPng(pageItems, lessonNo) {
  const normalized = (pageItems || [])
    .map((item, idx) => (item && item.el ? { el: item.el, pageNo: item.pageNo ?? idx + 1 } : { el: item, pageNo: idx + 1 }))
    .filter((item) => Boolean(item.el))
  if (!normalized.length) throw new Error('Không tìm thấy trang phiếu để xuất ảnh.')
  const filter = (node) => !(node?.classList && node.classList.contains('no-print')) && !(node?.getAttribute && node.getAttribute('data-html2canvas-ignore') === 'true')

  for (let i = 0; i < normalized.length; i++) {
    const { el, pageNo } = normalized[i]
    const dataUrl = await toPng(el, {
      pixelRatio: 3,
      backgroundColor: '#ffffff',
      filter,
      cacheBust: true,
    })
    const a = document.createElement('a')
    a.download = `phieu-toan-3-bai-${lessonNo}-trang-${pageNo}.png`
    a.href = dataUrl
    a.click()
    if (normalized.length > 1) await new Promise((r) => setTimeout(r, 250))
  }
}
