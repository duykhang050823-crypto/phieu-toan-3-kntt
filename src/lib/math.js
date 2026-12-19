// Tính biểu thức đơn giản an toàn (chỉ số và + − × ÷ ngoặc). Trả về null nếu không tính được.
export function evalExpr(input) {
  if (input == null) return null
  let s = String(input)
    .replace(/(\d)\s(\d{3})(?!\d)/g, '$1$2')
    .replace(/(\d)\s(\d{3})(?!\d)/g, '$1$2')
    .replace(/(\d)\s*[xX]\s*(?=\d)/g, '$1*')
    .replace(/[×·]/g, '*')
    .replace(/[÷:]/g, '/')
    .replace(/[−–—]/g, '-')
    .replace(/[°²]/g, '')
    .replace(/\p{L}+/gu, '')
    .replace(/,/g, '.')
  if (!/\d/.test(s) || !/^[\d\s+\-*/().]+$/.test(s)) return null
  try {
    const v = Function(`"use strict";return (${s})`)()
    return Number.isFinite(v) ? Math.round(v * 1e9) / 1e9 : null
  } catch {
    return null
  }
}

export const fmt = (n) => (n == null ? '' : String(n))

export function calcVertical(a, b, op) {
  const x = Number(a), y = Number(b)
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null
  if (op === '×' || op === '*') return x * y
  return op === '−' || op === '-' ? x - y : x + y
}

// Dịch tất cả số trong một chuỗi đi d đơn vị.
export const shiftNumbers = (str, d) =>
  typeof str === 'string' ? str.replace(/\d+/g, (m) => String(Math.max(0, Number(m) + d))) : str

export function minNumber(str) {
  const m = typeof str === 'string' ? str.match(/\d+/g) : null
  return m ? Math.min(...m.map(Number)) : Infinity
}

export const hasCarryAdd = (a, b) => {
  let c = 0
  while (a > 0 || b > 0) {
    if ((a % 10) + (b % 10) + c >= 10) return true
    a = Math.floor(a / 10); b = Math.floor(b / 10)
  }
  return false
}
export const hasBorrow = (a, b) => {
  while (b > 0) {
    if (a % 10 < b % 10) return true
    a = Math.floor(a / 10); b = Math.floor(b / 10)
  }
  return false
}

// Đặt tính chia cột dọc chuẩn Tiểu học VN (số bị chia 2–5 chữ số, số chia 1 chữ số)
export function computeLongDivision(dividendInput, divisorInput) {
  const dividend = Math.max(10, Math.min(99999, Math.abs(Math.floor(Number(dividendInput) || 0))))
  const divisor = Math.max(1, Math.min(9, Math.abs(Math.floor(Number(divisorInput) || 2))))
  const digits = String(dividend).split('')
  const n = digits.length
  let idx = 0
  let cur = Number(digits[0])
  if (cur < divisor && n > 1) {
    idx = 1
    cur = Number(digits[0] + digits[1])
  }

  let quotient = ''
  const rows = []

  while (idx < n) {
    const qDigit = Math.floor(cur / divisor)
    const rem = cur % divisor
    quotient += String(qDigit)
    if (idx + 1 < n) {
      const nextDigit = digits[idx + 1]
      rows.push({
        colEnd: idx + 1,
        text: `${rem}${nextDigit}`,
        isFinal: false,
      })
      cur = rem * 10 + Number(nextDigit)
    } else {
      rows.push({
        colEnd: idx,
        text: String(rem),
        isFinal: true,
      })
    }
    idx++
  }

  return {
    dividend,
    divisor,
    digits,
    quotient,
    remainder: dividend % divisor,
    rows,
  }
}

// Tính giá trị biểu thức số Toán 3 (tự động tách bước 1 theo quy tắc ngoặc -> nhân/chia -> cộng/trừ)
export function evalExpressionStep(input) {
  if (!input || typeof input !== 'string') return { step1: '', finalVal: '' }
  const clean = input.trim().replace(/\s+/g, ' ')
  const finalNum = evalExpr(clean)
  if (finalNum == null) return { step1: '', finalVal: '' }

  const fmtVal = (v) => (Number.isInteger(v) ? String(v) : String(v))
  let step1 = ''

  // 1. Ưu tiên dấu ngoặc (...)
  const parenRe = /\(([^()]+)\)/
  const pm = clean.match(parenRe)
  if (pm) {
    const inner = evalExpr(pm[1])
    if (inner != null) {
      step1 = clean.replace(parenRe, fmtVal(inner)).replace(/\s+/g, ' ').trim()
    }
  } else {
    // 2. Ưu tiên phép nhân / chia trước cộng / trừ
    const mulDivRe = /(\d+(?:\.\d+)?)\s*([×*÷:])\s*(\d+(?:\.\d+)?)/
    const addSubRe = /(\d+(?:\.\d+)?)\s*([+−–\-])\s*(\d+(?:\.\d+)?)/
    const hasAddSub = addSubRe.test(clean)
    const mdm = clean.match(mulDivRe)
    if (mdm && hasAddSub) {
      const subVal = evalExpr(mdm[0])
      if (subVal != null) step1 = clean.replace(mulDivRe, fmtVal(subVal)).replace(/\s+/g, ' ').trim()
    } else {
      // 3. Cùng thứ tự ưu tiên: tính từ trái sang phải
      const firstOpRe = /(\d+(?:\.\d+)?)\s*([×*÷:+−–\-])\s*(\d+(?:\.\d+)?)/
      const fm = clean.match(firstOpRe)
      if (fm) {
        const subVal = evalExpr(fm[0])
        if (subVal != null) {
          const cand = clean.replace(firstOpRe, fmtVal(subVal)).replace(/\s+/g, ' ').trim()
          if (cand !== fmtVal(finalNum)) step1 = cand
        }
      }
    }
  }

  // Nếu bước 1 trùng kết quả cuối (biểu thức chỉ có 1 phép tính), giữ step1 trống
  if (step1 === fmtVal(finalNum)) step1 = ''
  return { step1, finalVal: fmtVal(finalNum) }
}
