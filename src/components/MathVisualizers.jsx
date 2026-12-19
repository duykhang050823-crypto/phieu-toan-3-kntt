import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import { Icon } from './icons'
import {
  AngleGeoSvg, AreaGridSvg, CalendarSvg, CircleGeoSvg, FlowCalcSvg, FractionSvg,
  Geo3dMidSvg, GRADE3_VIZ_PRESETS, Grade3ParamEditor, Measure3Svg, VnMoneySvg,
} from './Grade3Visualizers'

const ROMAN_HOURS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']

export const MATH_VIZ_PRESETS = [
  {
    vizType: 'clock',
    label: 'Đồng hồ kim (Thường & La Mã)',
    desc: '60 vạch phút · I–XII',
    w: 175, h: 200,
    params: { hour: 5, minute: 43, roman: false, showNumbers: true, showAnswerBox: true },
  },
  ...GRADE3_VIZ_PRESETS,
  {
    vizType: 'numline',
    label: 'Tia số tự động',
    desc: 'Bước 1, 2, 5, 10, 100',
    w: 420, h: 95,
    params: { start: 100, step: 100, count: 6, blanks: [2, 4] },
  },
  {
    vizType: 'scale',
    label: 'Cân thăng bằng',
    desc: 'Nghiêng + quả cân kg',
    w: 260, h: 155,
    params: { tilt: 'equal', itemIcon: 'apple', itemLabel: 'Túi táo', leftWeights: [], rightWeights: [2, 1] },
  },
  {
    vizType: 'partwhole',
    label: 'Sơ đồ Tách – Gộp',
    desc: 'Chuẩn SGK KNTT',
    w: 185, h: 150,
    params: { total: 140, partA: 80, partB: 60, hide: 'total' },
  },
  {
    vizType: 'shapeRuler',
    label: 'Đường gấp khúc & Thước',
    desc: 'Gấp khúc / Thước cm',
    w: 270, h: 135,
    params: { mode: 'polyline', ab: 4, bc: 5, cd: 3, unit: 'cm', rulerLen: 7 },
  },
]

/* ---------- 1. ĐỒNG HỒ KIM (60 VẠCH PHÚT + MẶT SỐ LA MÃ I–XII) ---------- */
export function ClockSvg({ p, lineArt, show }) {
  const hour = Math.max(1, Math.min(12, Number(p.hour) || 12))
  const minute = Math.max(0, Math.min(59, Number(p.minute) || 0))
  const hourDeg = ((hour % 12) + minute / 60) * 30
  const minDeg = minute * 6
  const stroke = '#000000'
  return (
    <div className="flex h-full w-full flex-col items-center justify-center">
      <svg viewBox="0 0 140 140" className="max-h-[82%] w-full" aria-label={`Đồng hồ ${hour} giờ ${minute} phút`}>
        <circle cx="70" cy="70" r="62" fill={lineArt ? '#fff' : '#fef9c3'} stroke={stroke} strokeWidth="3.2" />
        <circle cx="70" cy="70" r="56" fill="#fff" stroke={lineArt ? '#000' : '#f59e0b'} strokeWidth="1.5" />
        {Array.from({ length: 60 }).map((_, i) => {
          const a = (i * 6 - 90) * (Math.PI / 180)
          const big = i % 5 === 0
          const r1 = big ? 47 : 51.5
          const r2 = 55
          return (
            <line
              key={i}
              x1={70 + r1 * Math.cos(a)} y1={70 + r1 * Math.sin(a)}
              x2={70 + r2 * Math.cos(a)} y2={70 + r2 * Math.sin(a)}
              stroke={stroke} strokeWidth={big ? 2.4 : 1}
            />
          )
        })}
        {p.showNumbers !== false && Array.from({ length: 12 }).map((_, i) => {
          const n = i + 1
          const a = (n * 30 - 90) * (Math.PI / 180)
          return (
            <text
              key={n}
              x={70 + 37.5 * Math.cos(a)}
              y={70 + 37.5 * Math.sin(a) + 4}
              textAnchor="middle"
              fontSize={p.roman ? '10' : '12'}
              fontWeight="800"
              fill={stroke}
            >
              {p.roman ? ROMAN_HOURS[i] : n}
            </text>
          )
        })}
        {/* Kim phút (dài) */}
        <line x1="70" y1="70" x2="70" y2="23" stroke={lineArt ? '#000' : '#0284c7'} strokeWidth="3" strokeLinecap="round" transform={`rotate(${minDeg} 70 70)`} />
        {/* Kim giờ (ngắn) */}
        <line x1="70" y1="70" x2="70" y2="38" stroke={lineArt ? '#000' : '#dc2626'} strokeWidth="4.4" strokeLinecap="round" transform={`rotate(${hourDeg} 70 70)`} />
        <circle cx="70" cy="70" r="4.5" fill={stroke} />
      </svg>
      {p.showAnswerBox !== false && (
        <div className="mt-1 flex items-center gap-1 text-[12px] font-extrabold text-slate-900">
          <span className="inline-flex h-6 w-8 items-center justify-center rounded border-2 border-slate-800 bg-white">
            {show ? <span className="ans">{hour}</span> : ''}
          </span> giờ
          <span className="inline-flex h-6 w-8 items-center justify-center rounded border-2 border-slate-800 bg-white">
            {show ? <span className="ans">{String(minute).padStart(2, '0')}</span> : ''}
          </span> phút
        </div>
      )}
    </div>
  )
}

/* ---------- 2. TIA SỐ TỰ ĐỘNG ---------- */
function NumLineSvg({ p, lineArt, show = false }) {
  const start = Number(p.start) || 0
  const step = Number(p.step) || 1
  const count = Math.max(3, Math.min(9, Number(p.count) || 6))
  const blanks = Array.isArray(p.blanks) ? p.blanks : []
  const W = 420
  const padL = 28, padR = 40
  const span = (W - padL - padR) / (count - 1)
  return (
    <svg viewBox={`0 0 ${W} 86`} className="h-full w-full" aria-label="Tia số tự động">
      <line x1="12" y1="24" x2={W - 14} y2="24" stroke="#000" strokeWidth="2.5" />
      <polygon points={`${W - 6},24 ${W - 18},17 ${W - 18},31`} fill="#000" />
      {Array.from({ length: count }).map((_, i) => {
        const x = padL + i * span
        const val = start + i * step
        const isBlank = blanks.includes(i)
        return (
          <g key={i}>
            <line x1={x} y1="15" x2={x} y2="33" stroke="#000" strokeWidth="2.4" />
            {isBlank ? (
              <g>
                <rect x={x - 20} y="41" width="40" height="32" rx="7" fill="#fff" stroke="#000" strokeWidth="2" />
                <text x={x} y="62" textAnchor="middle" fontSize="15" fontWeight="800" fill={show ? '#e11d48' : (lineArt ? '#000' : '#94a3b8')}>
                  {show ? val : '?'}
                </text>
              </g>
            ) : (
              <text x={x} y="62" textAnchor="middle" fontSize="16" fontWeight="800" fill="#000">{val}</text>
            )}
          </g>
        )
      })}
    </svg>
  )
}

/* ---------- 3. CÂN THĂNG BẰNG ---------- */
function ScaleSvg({ p, lineArt }) {
  const angle = p.tilt === 'left' ? -10 : p.tilt === 'right' ? 10 : 0
  const rad = (angle * Math.PI) / 180
  const cx = 130, cy = 48, arm = 80
  const lx = cx - arm * Math.cos(rad), ly = cy - arm * Math.sin(rad)
  const rx = cx + arm * Math.cos(rad), ry = cy + arm * Math.sin(rad)
  const lw = p.leftWeights || []
  const rw = p.rightWeights || [2, 1]
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 260 150" className="h-full w-full" aria-label="Cân thăng bằng">
        {/* Đế & trụ */}
        <polygon points="118,142 142,142 135,50 125,50" fill={lineArt ? '#fff' : '#cbd5e1'} stroke="#000" strokeWidth="2.2" />
        <rect x="88" y="138" width="84" height="9" rx="4" fill={lineArt ? '#fff' : '#94a3b8'} stroke="#000" strokeWidth="2.2" />
        {/* Thanh cân nghiêng */}
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#000" strokeWidth="4" strokeLinecap="round" />
        <circle cx={cx} cy={cy} r="5.5" fill={lineArt ? '#fff' : '#f59e0b'} stroke="#000" strokeWidth="2" />
        {/* Đĩa trái */}
        <line x1={lx} y1={ly} x2={lx} y2={ly + 36} stroke="#000" strokeWidth="2" />
        <path d={`M${lx - 34} ${ly + 36}h68c-6 11-62 11-68 0z`} fill={lineArt ? '#fff' : '#fde68a'} stroke="#000" strokeWidth="2" />
        {/* Đĩa phải */}
        <line x1={rx} y1={ry} x2={rx} y2={ry + 36} stroke="#000" strokeWidth="2" />
        <path d={`M${rx - 34} ${ry + 36}h68c-6 11-62 11-68 0z`} fill={lineArt ? '#fff' : '#fde68a'} stroke="#000" strokeWidth="2" />
        {/* Quả cân đĩa trái */}
        {lw.map((w, i) => (
          <g key={`l${i}`} transform={`translate(${lx - 20 + i * 24}, ${ly + 12})`}>
            <rect width="22" height="23" rx="3" fill={lineArt ? '#fff' : '#64748b'} stroke="#000" strokeWidth="1.8" />
            <text x="11" y="15" textAnchor="middle" fontSize="9" fontWeight="800" fill={lineArt ? '#000' : '#fff'}>{w}kg</text>
          </g>
        ))}
        {/* Quả cân đĩa phải */}
        {rw.map((w, i) => (
          <g key={`r${i}`} transform={`translate(${rx - (rw.length * 24) / 2 + i * 24}, ${ry + 12})`}>
            <rect width="22" height="23" rx="3" fill={lineArt ? '#fff' : '#64748b'} stroke="#000" strokeWidth="1.8" />
            <text x="11" y="15" textAnchor="middle" fontSize="9" fontWeight="800" fill={lineArt ? '#000' : '#fff'}>{w}kg</text>
          </g>
        ))}
      </svg>
      {/* Vật phẩm trên đĩa trái (nếu không có quả cân trái) */}
      {!lw.length && p.itemIcon && (
        <div className="pointer-events-none absolute" style={{ left: `${((lx - 18) / 260) * 100}%`, top: `${((ly + 2) / 150) * 100}%`, width: '16%' }}>
          <Icon name={p.itemIcon} size="100%" lineArt={lineArt} />
        </div>
      )}
    </div>
  )
}

/* ---------- 4. SƠ ĐỒ TÁCH – GỘP SỐ ---------- */
function PartWholeSvg({ p, lineArt, show = false }) {
  const hide = p.hide || 'total'
  const node = (cx, cy, val, isHide, fill) => (
    <g>
      <circle cx={cx} cy={cy} r="24" fill={isHide || lineArt ? '#fff' : fill} stroke="#000" strokeWidth="2.5" />
      <text x={cx} y={cy + 6} textAnchor="middle" fontSize="18" fontWeight="800" fill={isHide && show ? '#e11d48' : (isHide && !lineArt ? '#94a3b8' : '#000')}>
        {isHide ? (show ? val : '?') : val}
      </text>
    </g>
  )
  return (
    <svg viewBox="0 0 180 144" className="h-full w-full" aria-label="Sơ đồ tách gộp số">
      <path d="M90 52 C90 76, 44 74, 44 92" fill="none" stroke="#000" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M90 52 C90 76, 136 74, 136 92" fill="none" stroke="#000" strokeWidth="2.6" strokeLinecap="round" />
      {node(90, 28, p.total ?? 14, hide === 'total', '#fef08a')}
      {node(44, 114, p.partA ?? 8, hide === 'a', '#bae6fd')}
      {node(136, 114, p.partB ?? 6, hide === 'b', '#bbf7d0')}
    </svg>
  )
}

/* ---------- 5. HÌNH KHỐI & ĐƯỜNG GẤP KHÚC / THƯỚC ---------- */
function ShapeRulerSvg({ p, lineArt, show = false }) {
  const mode = p.mode || 'polyline'
  if (['cylinder', 'sphere', 'cube', 'box'].includes(mode)) {
    const names = { cylinder: 'Khối trụ', sphere: 'Khối cầu', cube: 'Khối lập phương', box: 'Khối hộp chữ nhật' }
    return (
      <div className="flex h-full w-full flex-col items-center justify-center">
        <Icon name={mode} size="76%" lineArt={lineArt} />
        <div className="text-xs font-extrabold text-slate-900">{names[mode]}</div>
      </div>
    )
  }
  if (mode === 'ruler') {
    const len = Math.max(2, Math.min(10, Number(p.rulerLen) || 7))
    return (
      <svg viewBox="0 0 240 88" className="h-full w-full" aria-label="Thước kẻ cm">
        <g transform="translate(14, 6)">
          <rect x="0" y="4" width={len * 20 - 10} height="16" rx="2" fill={lineArt ? '#fff' : '#fbbf24'} stroke="#000" strokeWidth="2" />
          <polygon points={`${len * 20 - 10},4 ${len * 20},12 ${len * 20 - 10},20`} fill={lineArt ? '#fff' : '#fde68a'} stroke="#000" strokeWidth="2" />
          <line x1={len * 20} y1="20" x2={len * 20} y2="38" stroke="#000" strokeWidth="1.5" strokeDasharray="3 2" />
        </g>
        <rect x="8" y="38" width="224" height="36" rx="4" fill={lineArt ? '#fff' : '#fef3c7'} stroke="#000" strokeWidth="2" />
        {Array.from({ length: 11 }).map((_, k) => (
          <g key={k} transform={`translate(${14 + k * 20}, 38)`}>
            <line x1="0" y1="0" x2="0" y2="12" stroke="#000" strokeWidth="1.8" />
            <text x="0" y="28" textAnchor="middle" fontSize="11" fontWeight="800" fill="#000">{k}</text>
          </g>
        ))}
        <text x="225" y="70" textAnchor="end" fontSize="9" fontWeight="800" fill="#000">{p.unit || 'cm'}</text>
        {show && (
          <text x="120" y="86" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#e11d48">
            Độ dài: {len} {p.unit || 'cm'}
          </text>
        )}
      </svg>
    )
  }
  // polyline ABCD
  const u = p.unit || 'cm'
  const totalLen = (Number(p.ab ?? 4) || 0) + (Number(p.bc ?? 5) || 0) + (Number(p.cd ?? 3) || 0)
  return (
    <svg viewBox="0 0 260 120" className="h-full w-full" aria-label="Đường gấp khúc ABCD">
      <polyline points="22,86 92,30 168,82 238,28" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {[['A', 22, 86, -4, 18], ['B', 92, 30, 0, -10], ['C', 168, 82, 0, 18], ['D', 238, 28, 4, -10]].map(([lb, x, y, dx, dy]) => (
        <g key={lb}>
          <circle cx={x} cy={y} r="4" fill="#000" />
          <text x={x + dx} y={y + dy} textAnchor="middle" fontSize="14" fontWeight="800" fill="#000">{lb}</text>
        </g>
      ))}
      <text x="48" y="50" textAnchor="middle" fontSize="13" fontWeight="800" fill={lineArt ? '#000' : '#0369a1'}>{p.ab ?? 4} {u}</text>
      <text x="134" y="48" textAnchor="middle" fontSize="13" fontWeight="800" fill={lineArt ? '#000' : '#0369a1'}>{p.bc ?? 5} {u}</text>
      <text x="212" y="68" textAnchor="middle" fontSize="13" fontWeight="800" fill={lineArt ? '#000' : '#0369a1'}>{p.cd ?? 3} {u}</text>
      {show && (
        <text x="130" y="114" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#e11d48">
          Độ dài ABCD = {totalLen} {u}
        </text>
      )}
    </svg>
  )
}

/* ---------- Bảng chỉnh thông số trực quan ---------- */
export function ParamEditor({ vizType, params, onChange }) {
  const set = (patch) => {
    const fieldKey = Object.keys(patch).sort().join(',')
    onChange({ ...params, ...patch }, fieldKey)
  }
  if (vizType === 'clock') {
    return (
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-2 gap-2">
          <label className="text-xs font-bold">Giờ (1–12)<input type="number" min={1} max={12} value={params.hour} onChange={(e) => set({ hour: Number(e.target.value) })} className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1" /></label>
          <label className="text-xs font-bold">Phút (0–59)<input type="number" min={0} max={59} value={params.minute} onChange={(e) => set({ minute: Number(e.target.value) })} className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1" /></label>
        </div>
        <div className="flex gap-1">
          {[[5, 43], [8, 50], [7, 15], [10, 35]].map(([h, m]) => (
            <button key={`${h}:${m}`} type="button" onClick={() => set({ hour: h, minute: m })} className="flex-1 cursor-pointer rounded border border-slate-200 bg-slate-50 py-0.5 text-[11px] font-bold hover:bg-amber-50">{h}:{String(m).padStart(2, '0')}</button>
          ))}
        </div>
        <label className="flex cursor-pointer items-center gap-1.5 text-xs font-bold"><input type="checkbox" checked={!!params.roman} onChange={(e) => set({ roman: e.target.checked })} /> Mặt số La Mã (I – XII)</label>
        <label className="flex cursor-pointer items-center gap-1.5 text-xs font-bold"><input type="checkbox" checked={params.showNumbers !== false} onChange={(e) => set({ showNumbers: e.target.checked })} /> Hiện chữ số trên mặt</label>
        <label className="flex cursor-pointer items-center gap-1.5 text-xs font-bold"><input type="checkbox" checked={params.showAnswerBox !== false} onChange={(e) => set({ showAnswerBox: e.target.checked })} /> Hiện ô “? giờ ? phút”</label>
      </div>
    )
  }
  if (vizType === 'numline') {
    const cnt = Math.max(3, Math.min(9, Number(params.count) || 6))
    const blanks = params.blanks || []
    const toggleBlank = (i) => set({ blanks: blanks.includes(i) ? blanks.filter((x) => x !== i) : [...blanks, i] })
    return (
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-3 gap-1.5">
          <label className="text-[11px] font-bold">Bắt đầu<input type="number" value={params.start} onChange={(e) => set({ start: Number(e.target.value) })} className="mt-0.5 w-full rounded border border-slate-300 px-1.5 py-1" /></label>
          <label className="text-[11px] font-bold">Bước nhảy
            <select value={params.step} onChange={(e) => set({ step: Number(e.target.value) })} className="mt-0.5 w-full rounded border border-slate-300 px-1 py-1">
              {[1, 2, 5, 10, 100].map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>
          <label className="text-[11px] font-bold">Số vạch<input type="number" min={3} max={9} value={cnt} onChange={(e) => set({ count: Number(e.target.value) })} className="mt-0.5 w-full rounded border border-slate-300 px-1.5 py-1" /></label>
        </div>
        <div>
          <div className="mb-1 text-[11px] font-bold text-slate-600">Bấm chọn vị trí ẩn thành dấu ?:</div>
          <div className="flex flex-wrap gap-1">
            {Array.from({ length: cnt }).map((_, i) => (
              <button key={i} type="button" onClick={() => toggleBlank(i)}
                className={`cursor-pointer rounded border px-2 py-0.5 text-xs font-bold ${blanks.includes(i) ? 'border-amber-500 bg-amber-100 text-amber-900' : 'border-slate-200 bg-white'}`}>
                {blanks.includes(i) ? '?' : (Number(params.start) || 0) + i * (Number(params.step) || 1)}
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }
  if (vizType === 'scale') {
    const rw = params.rightWeights || []
    return (
      <div className="flex flex-col gap-2">
        <div className="flex gap-1">
          {[['left', 'Trái nặng'], ['equal', 'Thăng bằng'], ['right', 'Phải nặng']].map(([k, l]) => (
            <button key={k} type="button" onClick={() => set({ tilt: k })} className={`flex-1 cursor-pointer rounded border py-1 text-[11px] font-bold ${params.tilt === k ? 'border-amber-500 bg-amber-100' : 'border-slate-200'}`}>{l}</button>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <span className="text-[11px] font-bold">Vật:</span>
          {[['apple', 'Táo'], ['carrot', 'Cà rốt'], ['chick', 'Gà'], ['box', 'Hộp']].map(([ic, lb]) => (
            <button key={ic} type="button" onClick={() => set({ itemIcon: ic })} className={`cursor-pointer rounded border px-1.5 py-0.5 text-[11px] font-bold ${params.itemIcon === ic ? 'border-amber-500 bg-amber-100' : 'border-slate-200'}`}>{lb}</button>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <span className="text-[11px] font-bold">Quả cân:</span>
          {[1, 2, 5].map((w) => (
            <button key={w} type="button" onClick={() => set({ rightWeights: [...rw.slice(0, 2), w] })} className="cursor-pointer rounded border border-slate-200 px-1.5 py-0.5 text-[11px] font-bold hover:bg-amber-50">+{w}kg</button>
          ))}
          {rw.length > 0 && <button type="button" onClick={() => set({ rightWeights: rw.slice(0, -1) })} className="cursor-pointer rounded border border-rose-200 px-1.5 py-0.5 text-[11px] font-bold text-rose-600">Xóa</button>}
        </div>
      </div>
    )
  }
  if (vizType === 'partwhole') {
    return (
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-3 gap-1.5">
          <label className="text-[11px] font-bold">Tổng<input type="number" value={params.total} onChange={(e) => set({ total: Number(e.target.value) })} className="mt-0.5 w-full rounded border border-slate-300 px-1.5 py-1" /></label>
          <label className="text-[11px] font-bold">Số 1<input type="number" value={params.partA} onChange={(e) => set({ partA: Number(e.target.value) })} className="mt-0.5 w-full rounded border border-slate-300 px-1.5 py-1" /></label>
          <label className="text-[11px] font-bold">Số 2<input type="number" value={params.partB} onChange={(e) => set({ partB: Number(e.target.value) })} className="mt-0.5 w-full rounded border border-slate-300 px-1.5 py-1" /></label>
        </div>
        <div className="flex gap-1">
          {[['total', 'Ẩn Tổng'], ['a', 'Ẩn Số 1'], ['b', 'Ẩn Số 2'], ['none', 'Hiện hết']].map(([k, l]) => (
            <button key={k} type="button" onClick={() => set({ hide: k })} className={`flex-1 cursor-pointer rounded border py-0.5 text-[10px] font-bold ${params.hide === k ? 'border-amber-500 bg-amber-100' : 'border-slate-200'}`}>{l}</button>
          ))}
        </div>
      </div>
    )
  }
  if (['fraction', 'flowCalc', 'circleGeo', 'angleGeo', 'areaGrid', 'geo3dMid', 'measure3', 'calendar', 'vnMoney'].includes(vizType)) {
    return <Grade3ParamEditor vizType={vizType} params={params} set={set} />
  }
  // shapeRuler
  return (
    <div className="flex flex-col gap-2">
      <div className="grid grid-cols-3 gap-1">
        {[['polyline', 'Gấp khúc'], ['ruler', 'Thước cm'], ['cylinder', 'Khối trụ'], ['sphere', 'Khối cầu'], ['cube', 'Lập phương'], ['box', 'Hộp CN']].map(([k, l]) => (
          <button key={k} type="button" onClick={() => set({ mode: k })} className={`cursor-pointer rounded border py-1 text-[10px] font-bold ${params.mode === k ? 'border-amber-500 bg-amber-100' : 'border-slate-200'}`}>{l}</button>
        ))}
      </div>
      {params.mode === 'polyline' && (
        <div className="grid grid-cols-4 gap-1">
          <label className="text-[10px] font-bold">AB<input type="number" value={params.ab ?? 4} onChange={(e) => set({ ab: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-1 py-0.5" /></label>
          <label className="text-[10px] font-bold">BC<input type="number" value={params.bc ?? 5} onChange={(e) => set({ bc: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-1 py-0.5" /></label>
          <label className="text-[10px] font-bold">CD<input type="number" value={params.cd ?? 3} onChange={(e) => set({ cd: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-1 py-0.5" /></label>
          <label className="text-[10px] font-bold">Đơn vị
            <select value={params.unit || 'cm'} onChange={(e) => set({ unit: e.target.value })} className="w-full rounded border border-slate-300 px-0.5 py-0.5">
              <option value="cm">cm</option><option value="dm">dm</option><option value="m">m</option>
            </select>
          </label>
        </div>
      )}
      {params.mode === 'ruler' && (
        <label className="text-xs font-bold">Độ dài bút chì ({params.rulerLen ?? 7} cm)
          <input type="range" min={2} max={10} value={params.rulerLen ?? 7} onChange={(e) => set({ rulerLen: Number(e.target.value) })} className="w-full accent-amber-500" />
        </label>
      )}
    </div>
  )
}

/* ---------- Hộp thoại Popover chỉnh Thông số qua Portal (chống cắt overflow:hidden & chống mất chọn) ---------- */
export function MathParamPopover({ open, anchorRef, vizType, params, onChange, onClose, title = 'Thông số hình Toán' }) {
  const popoverRef = useRef(null)
  const [pos, setPos] = useState({ top: 0, left: 0, ready: false })

  const reposition = useCallback(() => {
    const anchor = anchorRef?.current
    if (!anchor) return
    const rect = anchor.getBoundingClientRect()
    const popEl = popoverRef.current
    const popW = popEl?.offsetWidth || 288
    const popH = popEl?.offsetHeight || 240
    const pad = 12
    const vw = window.innerWidth
    const vh = window.innerHeight

    let top = rect.bottom + 8
    if (top + popH + pad > vh && rect.top - popH - 8 >= pad) {
      top = rect.top - popH - 8
    }
    top = Math.max(pad, Math.min(top, Math.max(pad, vh - popH - pad)))

    let left = rect.left
    if (left + popW + pad > vw) {
      left = rect.right - popW
    }
    left = Math.max(pad, Math.min(left, Math.max(pad, vw - popW - pad)))

    setPos({ top: Math.round(top), left: Math.round(left), ready: true })
  }, [anchorRef])

  useLayoutEffect(() => {
    if (!open) {
      setPos((prev) => (prev.ready ? { ...prev, ready: false } : prev))
      return
    }
    reposition()
    const rafId = requestAnimationFrame(reposition)
    window.addEventListener('scroll', reposition, true)
    window.addEventListener('resize', reposition)
    let ro = null
    if (popoverRef.current && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(reposition)
      ro.observe(popoverRef.current)
    }
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', reposition, true)
      window.removeEventListener('resize', reposition)
      ro?.disconnect()
    }
  }, [open, reposition, vizType, params])

  // Chỉ đóng khi bấm ngoài vùng bảng hoặc nhấn Esc (không đóng đột ngột khi thao tác trong bảng)
  useEffect(() => {
    if (!open) return
    const handleOutside = (e) => {
      const target = e.target
      if (popoverRef.current?.contains(target)) return
      if (anchorRef?.current?.contains(target)) return
      onClose?.()
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        e.stopImmediatePropagation()
        onClose?.()
      }
    }
    document.addEventListener('pointerdown', handleOutside, true)
    window.addEventListener('keydown', handleKeyDown, true)
    return () => {
      document.removeEventListener('pointerdown', handleOutside, true)
      window.removeEventListener('keydown', handleKeyDown, true)
    }
  }, [open, anchorRef, onClose])

  if (!open || typeof document === 'undefined') return null

  return createPortal(
    <div
      ref={popoverRef}
      role="dialog"
      aria-label={title}
      data-html2canvas-ignore="true"
      data-param-popover="true"
      onPointerDown={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      className="no-print print:hidden w-72 max-w-[calc(100vw-24px)] max-h-[calc(100vh-24px)] overflow-y-auto rounded-2xl border border-slate-200/95 bg-white p-3.5 text-slate-800 shadow-2xl shadow-slate-900/20"
      style={{
        position: 'fixed',
        top: `${pos.top}px`,
        left: `${pos.left}px`,
        zIndex: 9999,
        fontSize: '12px',
        visibility: pos.ready ? 'visible' : 'hidden',
      }}
    >
      <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
          <SlidersHorizontal size={13} className="text-indigo-600" />
          {title}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => { e.stopPropagation(); onClose?.() }}
            className="cursor-pointer rounded-lg bg-indigo-600 px-2.5 py-0.5 text-[11px] font-bold text-white transition-colors hover:bg-indigo-700"
          >
            Xong
          </button>
          <button
            type="button"
            aria-label="Đóng bảng thông số"
            title="Đóng (Esc)"
            onPointerDown={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => { e.stopPropagation(); onClose?.() }}
            className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={14} />
          </button>
        </div>
      </div>
      <ParamEditor vizType={vizType} params={params || {}} onChange={onChange} />
    </div>,
    document.body,
  )
}

export default function MathVisualizer({ item, lineArt, show = false }) {
  const p = item.params || {}
  return (
    <div className="relative h-full w-full select-none">
      {item.vizType === 'clock' && <ClockSvg p={p} lineArt={lineArt} show={show} />}
      {item.vizType === 'numline' && <NumLineSvg p={p} lineArt={lineArt} show={show} />}
      {item.vizType === 'scale' && <ScaleSvg p={p} lineArt={lineArt} />}
      {item.vizType === 'partwhole' && <PartWholeSvg p={p} lineArt={lineArt} show={show} />}
      {item.vizType === 'shapeRuler' && <ShapeRulerSvg p={p} lineArt={lineArt} show={show} />}
      {item.vizType === 'fraction' && <FractionSvg p={p} lineArt={lineArt} show={show} />}
      {item.vizType === 'flowCalc' && <FlowCalcSvg p={p} lineArt={lineArt} show={show} />}
      {item.vizType === 'circleGeo' && <CircleGeoSvg p={p} lineArt={lineArt} />}
      {item.vizType === 'angleGeo' && <AngleGeoSvg p={p} lineArt={lineArt} />}
      {item.vizType === 'areaGrid' && <AreaGridSvg p={p} lineArt={lineArt} show={show} />}
      {item.vizType === 'geo3dMid' && <Geo3dMidSvg p={p} lineArt={lineArt} show={show} />}
      {item.vizType === 'measure3' && <Measure3Svg p={p} lineArt={lineArt} show={show} />}
      {item.vizType === 'calendar' && <CalendarSvg p={p} lineArt={lineArt} />}
      {item.vizType === 'vnMoney' && <VnMoneySvg p={p} lineArt={lineArt} show={show} />}
    </div>
  )
}
