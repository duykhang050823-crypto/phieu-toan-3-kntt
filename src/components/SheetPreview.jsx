import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AlertTriangle, ArrowDown, ArrowRight, ArrowUp, Copy, Move, Plus, Ruler, Sparkles, Trash2 } from 'lucide-react'
import Editable from './Editable'
import IconSlot from './IconSlot'
import Movable from './Movable'
import { BlockShell, isEvalBlock, SheetCtx } from './Blocks'
import { AlignmentGuides, CanvasBox, CanvasItemContent, markTransformEnd, wasJustTransforming } from './CanvasLayer'
import { GoalBadgeIconSvg } from './math-svg'
import { getGoalPalette } from '../lib/goalPalette'
import { PAGE_BORDERS, THEMES } from '../lib/themes'
import { BG_PATTERNS } from '../lib/backgrounds'
import { GOALS, lessonByNo } from '../data/curriculum'

export const ADD_TYPES_G3 = [
  ['longdiv', 'Đặt tính chia (T)'],
  ['expr', 'Giá trị biểu thức'],
  ['word2', 'Lời văn 2 bước + Sơ đồ'],
  ['statstable', 'Bảng số liệu & Xác suất'],
]

export const ADD_TYPES_CLASSIC = [
  ['vertical', 'Đặt tính +, −'],
  ['fill', 'Điền số'],
  ['compare', 'So sánh'],
  ['match', 'Nối hình'],
  ['word', 'Toán lời văn'],
  ['truefalse', 'Đúng / Sai'],
]

export const ADD_TYPES_NEW = [
  ['chain', 'Chuỗi phép tính'],
  ['maze', 'Mê cung toán'],
  ['colorby', 'Tô màu kết quả'],
  ['spotfix', 'Sửa lỗi Rô-bốt'],
  ['measure', 'Cân & Đo lường'],
  ['mcq', 'Trắc nghiệm hình'],
]

export const ADD_TYPES = [...ADD_TYPES_G3, ...ADD_TYPES_CLASSIC, ...ADD_TYPES_NEW]

const CORNERS = [
  { left: '-1.3em', top: '-1.3em' }, { right: '-1.3em', top: '-1.3em' },
  { left: '-1.3em', bottom: '-1.3em' }, { right: '-1.3em', bottom: '-1.3em' },
]

function AddBlock({ onAdd }) {
  const [open, setOpen] = useState(false)
  return (
    <div data-export-ignore="true" data-html2canvas-ignore="true" className="no-print print:hidden relative mt-2 flex justify-center" style={{ fontSize: '13px' }}>
      <button type="button" onClick={() => setOpen((o) => !o)}
        className="flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border-2 border-dashed border-slate-400 bg-white/90 px-4 font-bold text-slate-600 hover:border-amber-500 hover:text-amber-700">
        <Plus size={16} /> Thêm bài tập mới vào trang này
      </button>
      {open && (
        <div className="absolute bottom-full z-50 mb-2 w-[380px] rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl">
          <div className="mb-1.5 text-xs font-extrabold uppercase tracking-wide text-blue-600">Chuyên biệt Toán 3 – KNTT</div>
          <div className="mb-2.5 grid grid-cols-2 gap-1">
            {ADD_TYPES_G3.map(([t, l]) => (
              <button key={t} type="button" onClick={() => { onAdd(t); setOpen(false) }}
                className="min-h-[36px] cursor-pointer rounded-lg border border-blue-200 bg-blue-50/70 px-2.5 text-left text-xs font-extrabold text-blue-900 hover:border-blue-400 hover:bg-blue-100">+ {l}</button>
            ))}
          </div>
          <div className="mb-1.5 text-xs font-extrabold uppercase tracking-wide text-slate-400">Dạng SGK cơ bản</div>
          <div className="mb-2.5 grid grid-cols-2 gap-1">
            {ADD_TYPES_CLASSIC.map(([t, l]) => (
              <button key={t} type="button" onClick={() => { onAdd(t); setOpen(false) }}
                className="min-h-[36px] cursor-pointer rounded-lg border border-slate-100 px-2.5 text-left text-xs font-bold text-slate-700 hover:border-amber-300 hover:bg-amber-50">+ {l}</button>
            ))}
          </div>
          <div className="mb-1.5 flex items-center gap-1 text-xs font-extrabold uppercase tracking-wide text-violet-600">
            <Sparkles size={13} className="text-violet-500" /> 6 Dạng sinh động mới
          </div>
          <div className="grid grid-cols-2 gap-1">
            {ADD_TYPES_NEW.map(([t, l]) => (
              <button key={t} type="button" onClick={() => { onAdd(t); setOpen(false) }}
                className="min-h-[36px] cursor-pointer rounded-lg border border-violet-100 bg-violet-50/50 px-2.5 text-left text-xs font-bold text-violet-900 hover:border-violet-300 hover:bg-violet-100">+ {l}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function SheetPreview({
  meta, page, pageIndex, totalPages, isActive, onActivate,
  setMeta, setOrientation, ctx, onOverflow, onAdd, onFitOnePage, onPushOverflow,
  onMovePage, onDuplicatePage, onDeletePage, onTogglePageHeader, onRenamePage,
  zoom, moveMode, selected, onSelect, onDeleteSelected, onDuplicateSelected, onLayerSelected, onToggleLock, onUpdateBlockBox, onUpdateCanvasItem, registerPageRef,
  blockNumberMap = null, printPreview = false,
  printHidden = false, isLastPrintPage = false,
}) {
  const { blocks = [], canvasItems = [] } = page
  const th = THEMES[meta.theme] || THEMES.forest
  const lesson = lessonByNo(meta.lessonNo)
  const goalPal = getGoalPalette(meta.goal)
  const goal = GOALS.find((g) => g.id === meta.goal)?.label || goalPal.label
  const land = meta.orientation === 'landscape'
  const freeform = meta.layoutMode === 'freeform'
  const photocopy = !!meta.photocopy
  const lineArt = photocopy || !!th.lineArt || !!meta.bw
  const localRef = useRef(null)
  const frame = useRef(null)
  const blocksGridRef = useRef(null)
  const lastOverRef = useRef(false)
  const [guides, setGuides] = useState([])
  const [isOver, setIsOver] = useState(false)

  const sheetW = land ? 1123 : 794
  const sheetH = land ? 794 : 1123

  const bindRef = useCallback((el) => {
    localRef.current = el
    registerPageRef?.(page.id, el)
  }, [page.id, registerPageRef])

  // Đo tràn trang A4 chính xác theo chiều cao thực tế khi in (loại trừ toàn bộ nút/toolbar editor có data-export-ignore="true" như nút + Thêm bài tập)
  useLayoutEffect(() => {
    const updateOver = (next) => {
      if (lastOverRef.current === next) return
      lastOverRef.current = next
      setIsOver((prev) => (prev === next ? prev : next))
      onOverflow?.(page.id, next)
    }

    const frameEl = frame.current
    if (!frameEl || freeform) {
      updateOver(false)
      return
    }

    let rafId = 0
    const check = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        const el = localRef.current
        const fEl = frame.current
        const gridEl = blocksGridRef.current
        if (!el || !fEl) return
        if (!gridEl || blocks.filter((b) => !b.hidden).length === 0) {
          updateOver(false)
          return
        }

        const sRect = el.getBoundingClientRect()
        const scale = sRect.width > 0 ? sRect.width / sheetW : (zoom || 1)
        const gridRect = gridEl.getBoundingClientRect()
        const csSheet = window.getComputedStyle(el)
        const csFrame = window.getComputedStyle(fEl)
        const bottomReserve =
          (parseFloat(csSheet.paddingBottom) || 0) +
          (parseFloat(csFrame.paddingBottom) || 0) +
          (parseFloat(csFrame.borderBottomWidth) || 0)

        // Loại trừ chiều cao in-flow của các thanh công cụ nhỏ chỉ hiện trong trình soạn thảo (data-export-ignore="true")
        let editorIgnoredH = 0
        if (!land) {
          gridEl.querySelectorAll('[data-export-ignore="true"]').forEach((node) => {
            const cs = window.getComputedStyle(node)
            if (cs.display === 'none' || cs.position === 'absolute' || cs.position === 'fixed') return
            const h = node.getBoundingClientRect().height / scale
            if (h > 0) editorIgnoredH += h + (parseFloat(cs.marginTop) || 0) + (parseFloat(cs.marginBottom) || 0)
          })
        } else {
          // A4 ngang 2 cột: tính độ cao bỏ qua lớn nhất trên 1 cột thay vì cộng dồn cả 2 cột
          let colLeft = 0
          let colRight = 0
          const midX = sRect.left + sRect.width / 2
          gridEl.querySelectorAll('[data-export-ignore="true"]').forEach((node) => {
            const cs = window.getComputedStyle(node)
            if (cs.display === 'none' || cs.position === 'absolute' || cs.position === 'fixed') return
            const r = node.getBoundingClientRect()
            const h = r.height / scale
            if (h <= 0) return
            if (r.left + r.width / 2 < midX) colLeft += h
            else colRight += h
          })
          editorIgnoredH = Math.max(colLeft, colRight)
        }

        const printableHeight = (gridRect.bottom - sRect.top) / scale - editorIgnoredH + bottomReserve
        const overNow = printableHeight > sheetH + 6
        updateOver(overNow)
      })
    }

    check()
    const ro = new ResizeObserver(check)
    ro.observe(frameEl)
    if (blocksGridRef.current) ro.observe(blocksGridRef.current)
    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
    }
  }, [page.id, freeform, sheetH, sheetW, land, zoom, onOverflow, blocks, page.showHeader, meta.fontPt, meta.margin, meta.lineStyle, printPreview])

  // Tìm các khối bài tập vượt quá ranh giới 297mm để đẩy sang Trang sau bằng 1-click
  const handlePushOverflow = () => {
    const el = localRef.current
    if (!el || blocks.length <= 1) return
    const sRect = el.getBoundingClientRect()
    const scale = sRect.width > 0 ? sRect.width / sheetW : (zoom || 1)
    const csSheet = window.getComputedStyle(el)
    const csFrame = frame.current ? window.getComputedStyle(frame.current) : null
    const bottomReserve =
      (parseFloat(csSheet.paddingBottom) || 0) +
      (csFrame ? (parseFloat(csFrame.paddingBottom) || 0) + (parseFloat(csFrame.borderBottomWidth) || 0) : 0)
    const cutY = sRect.top + (sheetH - bottomReserve) * scale
    const overflowIds = []
    blocks.forEach((b) => {
      const node = el.querySelector(`[data-block-id="${b.id}"]`)
      if (node && node.getBoundingClientRect().bottom > cutY - 4) overflowIds.push(b.id)
    })
    if (!overflowIds.length) overflowIds.push(blocks[blocks.length - 1].id)
    if (overflowIds.length === blocks.length) overflowIds.shift()
    onPushOverflow?.(page.id, overflowIds)
  }

  const safeDeco = Array.isArray(meta.deco) && meta.deco.length === 4 ? meta.deco : [...th.deco]
  const setDeco = (i, v) => setMeta({ deco: safeDeco.map((d, j) => (j === i ? v : d)) })
  const subtitle = meta.subtitle ?? `Bài ${lesson.no}: ${lesson.title}`
  const fStyle = meta.frameBorderStyle || 'auto'
  const resolvedBorderId = fStyle === 'auto' ? (th.border || th.frame || 'dashed') : fStyle
  const borderSpec = PAGE_BORDERS[resolvedBorderId] || null
  const isBwBorder = borderSpec?.kind === 'lineart'
  const showBorderGraphic = !lineArt || isBwBorder
  const borderTile = showBorderGraphic && borderSpec?.img ? borderSpec : null
  const borderCornerImg = showBorderGraphic && borderSpec?.cornerImg ? borderSpec.cornerImg : null
  const cssBorderStyle = fStyle === 'none' || borderSpec?.cssStyle === 'none'
    ? 'none'
    : (borderSpec?.cssStyle || (lineArt ? 'dashed' : th.frame || 'dashed'))
  const frameBorderColor = photocopy || isBwBorder ? '#000000' : (meta.frameBorderColor || th.accent)
  const baseW = meta.frameBorderWidth ?? 3
  const frameBorderWidth = cssBorderStyle === 'none'
    ? 0
    : photocopy
      ? Math.min(2, Math.max(1, Math.round(baseW * (borderSpec?.widthMul ?? 1))))
      : Math.max(1, Math.round(baseW * (borderSpec?.widthMul ?? 1)))
  const frameExtraStyle = {}
  if (borderSpec?.radius) frameExtraStyle.borderRadius = borderSpec.radius
  if (borderSpec?.shadow && !photocopy) frameExtraStyle.boxShadow = borderSpec.shadow
  if (borderSpec?.outlineOffset) {
    frameExtraStyle.outline = `2px solid ${photocopy ? '#000000' : (th.secondary || '#94a3b8')}`
    frameExtraStyle.outlineOffset = '4px'
  }
  if (borderSpec?.stitch) {
    frameExtraStyle.outline = `1.5px solid ${frameBorderColor}`
    frameExtraStyle.outlineOffset = '3px'
  }
  if (borderSpec?.polaroid) {
    frameExtraStyle.borderRadius = '6px'
    frameExtraStyle.paddingBottom = '2.4em'
    if (!photocopy) frameExtraStyle.boxShadow = '0 8px 24px rgba(15,23,42,0.14)'
  }
  if (borderSpec?.chamfer) {
    frameExtraStyle.borderRadius = '0px'
    frameExtraStyle.clipPath = 'polygon(18px 0, calc(100% - 18px) 0, 100% 18px, 100% calc(100% - 18px), calc(100% - 18px) 100%, 18px 100%, 0 calc(100% - 18px), 0 18px)'
  }

  // Layer 0: Màu nền / Gradient / Ảnh nền
  const baseColor = lineArt ? '#ffffff' : (meta.paperBg || th.paper || '#ffffff')
  const bgLayerStyle = { opacity: lineArt ? 1 : (meta.bgOpacity ?? 1) }
  if (!lineArt) {
    if (meta.bgImage) {
      bgLayerStyle.backgroundColor = baseColor
      bgLayerStyle.backgroundImage = `url("${meta.bgImage}")`
      if (meta.bgImageMode === 'tile') {
        bgLayerStyle.backgroundRepeat = 'repeat'
        bgLayerStyle.backgroundSize = '220px auto'
      } else {
        bgLayerStyle.backgroundRepeat = 'no-repeat'
        bgLayerStyle.backgroundPosition = 'center'
        bgLayerStyle.backgroundSize = meta.bgImageMode === 'contain' ? 'contain' : 'cover'
      }
    } else if (meta.bgType === 'gradient') {
      bgLayerStyle.background = `linear-gradient(${meta.bgGradDir || '180deg'}, ${meta.bgGrad1 || '#fffbeb'}, ${meta.bgGrad2 || '#fce7f3'})`
    } else {
      bgLayerStyle.backgroundColor = baseColor
    }
  } else {
    bgLayerStyle.backgroundColor = '#ffffff'
  }

  const pat = !lineArt && meta.bgPattern && meta.bgPattern !== 'none' ? BG_PATTERNS[meta.bgPattern] : null

  const allRects = [
    ...canvasItems.map((c) => ({ id: c.id, x: c.x, y: c.y, w: c.w, h: c.h })),
    ...(freeform ? blocks.filter((b) => b.box).map((b) => ({ id: b.id, x: b.box.x, y: b.box.y, w: b.box.w, h: b.box.h })) : []),
  ]

  const enrichedCtx = {
    ...ctx,
    show: !!ctx.show,
    lineArt,
    lineStyle: meta.lineStyle || 'dotted',
    baseFontPt: meta.fontPt || 13,
    zoom,
    moveMode: printPreview ? false : moveMode,
    printPreview,
    selected: !printPreview && selected?.pageId === page.id ? selected : null,
    selectedId: !printPreview && selected?.pageId === page.id && selected?.kind === 'block' ? selected?.id : null,
    onSelect: (id, kind) => { if (printPreview) return; onActivate?.(); onSelect(id ? { id, kind, pageId: page.id } : null) },
    onSelectTarget: (target) => { if (printPreview) return; onActivate?.(); onSelect(target ? { ...target, pageId: page.id } : null) },
  }

  const hiddenHeaderParts = new Set(Array.isArray(page.hiddenHeaderParts) ? page.hiddenHeaderParts : [])
  const hiddenBorderCorners = new Set(Array.isArray(page.hiddenBorderCorners) ? page.hiddenBorderCorners : [])
  const hideBorder = !!page.hideBorder
  const isSelTarget = (kind, subId, index) =>
    !printPreview &&
    selected?.pageId === page.id &&
    selected?.kind === kind &&
    (subId === undefined || selected?.subId === subId) &&
    (index === undefined || selected?.index === index)
  const pickHeaderPart = (subId) => (e) => {
    if (printPreview) return
    e.stopPropagation()
    onActivate?.()
    onSelect({ id: `hp_${subId}`, kind: 'headerPart', subId, pageId: page.id })
  }

  const hPos = meta.headerPos || {}
  const setHPos = (k, pos) => setMeta({ headerPos: { ...hPos, [k]: pos } }, `hp_${k}`)

  const headerRef = useRef(null)
  const startHeaderResize = (dir) => (e) => {
    e.stopPropagation()
    e.preventDefault()
    onActivate?.()
    onSelect({ id: 'header', kind: 'header', pageId: page.id })
    const el = headerRef.current
    if (!el) return
    const z = zoom || 1
    const rect = el.getBoundingClientRect()
    const origW = Math.max(160, rect.width / z)
    const origH = Math.max(48, rect.height / z)
    const origPt = Number(meta.headerFontPt) || Number(meta.fontPt) || 13
    const sx = e.clientX
    const sy = e.clientY
    const move = (ev) => {
      const dx = (ev.clientX - sx) / z
      const dy = (ev.clientY - sy) / z
      const wRatio = dir.includes('w') ? (origW - dx) / origW : (origW + dx) / origW
      const hRatio = dir.includes('n') ? (origH - dy) / origH : (origH + dy) / origH
      const ratio = Math.max(0.4, Math.abs(wRatio - 1) >= Math.abs(hRatio - 1) ? wRatio : hRatio)
      const nextPt = Math.round(Math.max(8, Math.min(36, origPt * ratio)) * 10) / 10
      setMeta({ headerFontPt: nextPt }, 'header-resize')
    }
    const up = () => {
      markTransformEnd()
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      window.removeEventListener('mouseup', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    window.addEventListener('mouseup', up)
  }

  let fallbackCounter = 0
  const exerciseNos = blocks.map((b) => {
    if (blockNumberMap) {
      return Object.prototype.hasOwnProperty.call(blockNumberMap, b.id) ? blockNumberMap[b.id] : null
    }
    if (b.hidden || isEvalBlock(b.type) || b.type === 'explore') return null
    return ++fallbackCounter
  })

  const hiddenCount = blocks.filter((b) => b.hidden).length + canvasItems.filter((c) => c.hidden).length
  const restoreAllHidden = () => {
    blocks.forEach((b) => { if (b.hidden) ctx.ub(b.id, (x) => ({ ...x, hidden: false })) })
    canvasItems.forEach((c) => { if (c.hidden) onUpdateCanvasItem(page.id, c.id, (x) => ({ ...x, hidden: false })) })
  }

  return (
    <div className={`page-wrapper mb-10 flex flex-col items-center ${printHidden ? 'print-skip print:hidden' : ''} ${isLastPrintPage ? 'print-last' : ''}`}>
      {/* Thanh điều khiển trang kiểu Studio (ẩn khi in, xuất ảnh & chế độ Xem trước In) */}
      {printPreview ? (
        <div
          data-export-ignore="true"
          data-html2canvas-ignore="true"
          className="no-print print:hidden mb-2 flex items-center justify-between text-[11px] font-bold text-slate-500"
          style={{ width: land ? '297mm' : '210mm' }}
        >
          <span>Trang {pageIndex + 1}/{totalPages} · {page.label}</span>
          <span>Bản xem trước in thực tế A4 ({land ? '297 × 210 mm' : '210 × 297 mm'})</span>
        </div>
      ) : (
        <div
          data-export-ignore="true"
          data-html2canvas-ignore="true"
          className={`no-print print:hidden mb-2 flex items-center justify-between gap-2 rounded-xl border px-3 py-1.5 text-xs backdrop-blur-sm transition-all ${
            isActive
              ? 'border-indigo-200/90 bg-white/95 shadow-sm shadow-indigo-950/5'
              : 'border-slate-200/80 bg-white/75 hover:bg-white/95'
          }`}
          style={{ width: land ? '297mm' : '210mm', fontSize: '12px' }}
          onMouseDown={onActivate}
        >
          <div className="flex items-center gap-2 font-semibold text-slate-700">
            <span className={`rounded-lg px-2 py-0.5 text-[11px] font-bold tracking-tight ${isActive ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-white'}`}>
              Trang {pageIndex + 1}/{totalPages}
            </span>
            <Editable value={page.label} onCommit={(t) => onRenamePage?.(page.id, t)} className="font-bold text-slate-800" />
            {(page.forceAnswer || page.isAnswerSheet) && (
              <span className="rounded-full border border-rose-200 bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                Trang Đáp án GV · Tự động đồng bộ
              </span>
            )}
            {hiddenCount > 0 && (
              <button
                type="button"
                onClick={restoreAllHidden}
                title="Bấm để hiện lại tất cả chi tiết đang ẩn trên trang này"
                className="cursor-pointer rounded-full border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-700 transition-colors hover:bg-indigo-100"
              >
                Đang ẩn {hiddenCount} chi tiết · Hiện lại
              </button>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            {/* Bộ chuyển đổi hướng giấy A4 [Dọc | Ngang] dạng Segmented Control */}
            <div role="group" aria-label="Hướng giấy A4" className="inline-flex h-7 items-center rounded-lg border border-slate-200 bg-slate-100/90 p-0.5">
              <button
                type="button"
                onClick={() => setOrientation?.('portrait')}
                title="Khổ A4 Dọc (210 × 297 mm)"
                className={`inline-flex h-full cursor-pointer items-center gap-1 rounded-md px-2 text-[11px] font-bold transition-all ${!land ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
              >
                <span className="inline-block h-3 w-2 rounded-[2px] border-[1.5px] border-current" /> Dọc
              </button>
              <button
                type="button"
                onClick={() => setOrientation?.('landscape')}
                title="Khổ A4 Ngang (297 × 210 mm – tự chia 2 cột bài tập)"
                className={`inline-flex h-full cursor-pointer items-center gap-1 rounded-md px-2 text-[11px] font-bold transition-all ${land ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
              >
                <span className="inline-block h-2 w-3 rounded-[2px] border-[1.5px] border-current" /> Ngang
              </button>
            </div>
            <button type="button" onClick={() => onTogglePageHeader?.(page.id)} title="Bật/tắt phần đầu phiếu (Trường, Lớp, Tiêu đề) ở trang này"
              className={`cursor-pointer rounded-lg border px-2 py-1 text-[11px] font-semibold transition-colors ${page.showHeader ? 'border-indigo-200 bg-indigo-50 text-indigo-700' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'}`}>
              {page.showHeader ? 'Có đầu phiếu' : 'Ẩn đầu phiếu'}
            </button>
            <span className="mx-0.5 h-4 w-px bg-slate-200" />
            <button type="button" disabled={pageIndex === 0} onClick={() => onMovePage?.(page.id, -1)} title="Đưa trang lên trên" aria-label="Đưa trang lên trên" className="tbtn"><ArrowUp size={14} /></button>
            <button type="button" disabled={pageIndex === totalPages - 1} onClick={() => onMovePage?.(page.id, 1)} title="Đưa trang xuống dưới" aria-label="Đưa trang xuống dưới" className="tbtn"><ArrowDown size={14} /></button>
            <button type="button" onClick={() => onDuplicatePage?.(page.id)} title="Nhân bản trang này" aria-label="Nhân bản trang" className="tbtn"><Copy size={14} /></button>
            {totalPages > 1 && (
              <button type="button" onClick={() => onDeletePage?.(page.id)} title="Xóa trang này" aria-label="Xóa trang" className="tbtn !text-rose-600 hover:!bg-rose-50"><Trash2 size={14} /></button>
            )}
          </div>
        </div>
      )}

      {/* Dải thông báo ngoài tờ A4 (cảnh báo Vượt khổ A4 hoặc hướng dẫn Thiết kế tự do) — không bao giờ đè lên Bài 1 hay nội dung phiếu */}
      {!printPreview && !freeform && isOver && (
        <div
          data-export-ignore="true"
          data-html2canvas-ignore="true"
          role="alert"
          className="no-print print:hidden mb-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50/95 px-3 py-1.5 text-xs shadow-xs"
          style={{ width: land ? '297mm' : '210mm', fontSize: '12px' }}
        >
          <div className="flex items-center gap-1.5 font-extrabold text-rose-700">
            <AlertTriangle size={14} className="flex-none" />
            <span>Nội dung đang vượt khổ A4 chuẩn</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onFitOnePage}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-xs transition-colors hover:bg-indigo-700"
            >
              <Ruler size={12} /> Tự động co gọn vừa 1 trang
            </button>
            <button
              type="button"
              onClick={handlePushOverflow}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-xs transition-colors hover:bg-rose-700"
            >
              Đẩy bài dư sang Trang {pageIndex + 2} <ArrowRight size={12} />
            </button>
          </div>
        </div>
      )}

      {!printPreview && freeform && (
        <div
          data-export-ignore="true"
          data-html2canvas-ignore="true"
          className="no-print print:hidden mb-2 flex items-center justify-between gap-2 rounded-xl border border-indigo-200/90 bg-indigo-50/90 px-3 py-1.5 text-[11px] font-bold text-indigo-800 shadow-xs"
          style={{ width: land ? '297mm' : '210mm' }}
        >
          <span className="inline-flex items-center gap-1.5">
            <Move size={13} className="flex-none text-indigo-600" />
            Chế độ Thiết kế tự do: kéo thả, đổi cỡ 8 điểm, xoay, khóa vị trí &amp; căn lề thông minh
          </span>
          <span className="text-[10px] font-semibold text-indigo-600">Bấm biểu tượng Khóa trên khối để cố định vị trí</span>
        </div>
      )}

      <SheetCtx.Provider value={enrichedCtx}>
        <div className={`a4-paper-shell transition-shadow ${!printPreview && isActive ? 'ring-2 ring-indigo-500/35 ring-offset-2 ring-offset-[#EEF2F6]' : ''}`}>
          <div
            ref={bindRef}
            data-page-id={page.id}
            onMouseDown={() => {
              if (printPreview || wasJustTransforming()) return
              onActivate?.()
              onSelect(null)
            }}
            className={`sheet font-body ${printPreview ? 'export-clean print-preview-mode' : ''} ${meta.bw ? 'bw' : ''} ${photocopy ? 'is-photocopy' : ''} ${lineArt ? 'is-lineart' : ''} ${freeform ? 'sheet-freeform' : ''} ${meta.printKeepBg === false ? 'print-no-bg' : ''} ${meta.printEco ? 'print-eco' : ''}`}
          style={{
            width: land ? '297mm' : '210mm',
            minHeight: land ? '210mm' : '297mm',
            height: freeform ? (land ? '210mm' : '297mm') : 'auto',
            padding: `${meta.margin}mm`,
            fontSize: `${meta.fontPt}pt`,
            background: '#ffffff',
            '--accent': photocopy ? '#000000' : th.accent,
            '--soft': lineArt ? '#ffffff' : th.soft,
            '--band': lineArt ? '#ffffff' : th.band,
            '--goal-accent': photocopy || lineArt ? '#000000' : goalPal.accent,
            '--goal-dark': photocopy || lineArt ? '#000000' : goalPal.accentDark,
            '--goal-soft': lineArt ? '#ffffff' : goalPal.soft,
            '--goal-band': lineArt ? '#ffffff' : goalPal.band,
            '--goal-border': photocopy || lineArt ? '#000000' : goalPal.border,
          }}
        >
          {/* Lớp 0: Màu nền / Chuyển sắc / Ảnh nền */}
          <div className="bg-layer-color pointer-events-none absolute inset-0 z-0" style={bgLayerStyle} />
          {/* Lớp 1: Họa tiết nền lặp lại */}
          {pat && (
            <div className="bg-layer-pattern pointer-events-none absolute inset-0 z-0" style={{ ...pat.css, opacity: meta.patternOpacity ?? 0.55 }} />
          )}

          <div
            ref={frame}
            onMouseDown={(e) => {
              if (printPreview) return
              if (e.target === frame.current) {
                e.stopPropagation()
                onActivate?.()
                onSelect(!hideBorder && cssBorderStyle !== 'none' ? { id: 'frame', kind: 'frame', pageId: page.id } : null)
              }
            }}
            className={`frame relative z-10 ${isSelTarget('frame') ? 'ring-2 ring-blue-500 ring-offset-2' : ''}`}
            style={{
              borderColor: frameBorderColor,
              borderStyle: hideBorder ? 'none' : cssBorderStyle,
              borderWidth: hideBorder ? 0 : `${frameBorderWidth}px`,
              background: 'transparent',
              minHeight: `calc(${land ? '210mm' : '297mm'} - ${meta.margin * 2}mm)`,
              ...(hideBorder ? {} : frameExtraStyle),
            }}
          >
            {!hideBorder && borderSpec?.innerLine && (
              <div
                className="pointer-events-none absolute inset-[5px] z-0 rounded-[inherit] border"
                style={{ borderColor: frameBorderColor, opacity: 0.7 }}
              />
            )}
            {!hideBorder && borderTile && (
              <>
                <div className="pointer-events-none absolute left-6 right-6 top-0.5 z-0 opacity-90"
                  style={{ height: `${borderTile.h}px`, backgroundImage: borderTile.img, backgroundRepeat: 'repeat-x', backgroundPosition: 'center', filter: photocopy ? 'grayscale(1) contrast(1.8)' : undefined }} />
                <div className="pointer-events-none absolute bottom-0.5 left-6 right-6 z-0 opacity-90"
                  style={{ height: `${borderTile.h}px`, backgroundImage: borderTile.img, backgroundRepeat: 'repeat-x', backgroundPosition: 'center', filter: photocopy ? 'grayscale(1) contrast(1.8)' : undefined }} />
              </>
            )}
            {!hideBorder && borderCornerImg && !meta.showDeco && CORNERS.map((pos, i) => {
              if (hiddenBorderCorners.has(i)) return null
              const bcSel = isSelTarget('borderCorner', undefined, i)
              return (
                <img
                  key={`bc-${i}`}
                  src={borderCornerImg}
                  alt=""
                  onMouseDown={(e) => {
                    if (printPreview) return
                    e.stopPropagation()
                    onActivate?.()
                    onSelect({ id: `bc_${i}`, kind: 'borderCorner', index: i, pageId: page.id })
                  }}
                  className={`sel-item absolute z-15 h-8 w-8 cursor-pointer border-0 bg-transparent p-0 shadow-none ${bcSel ? 'is-sel' : ''}`}
                  style={{
                    ...pos,
                    filter: photocopy
                      ? 'grayscale(1) contrast(1.8) drop-shadow(0 1px 1px rgba(255, 255, 255, 0.9))'
                      : 'drop-shadow(0 1px 1px rgba(255, 255, 255, 0.85))',
                  }}
                />
              )
            })}

            {meta.showDeco && CORNERS.map((pos, i) => {
              if (!safeDeco[i]) return null
              const decoSel = selected?.kind === 'deco' && selected?.index === i && selected?.pageId === page.id
              return (
                <span
                  key={i}
                  onMouseDown={(e) => {
                    if (printPreview) return
                    e.stopPropagation()
                    onActivate?.()
                    onSelect({ id: `deco_${i}`, kind: 'deco', index: i, pageId: page.id })
                  }}
                  className={`deco sel-item ${decoSel ? 'is-sel' : ''}`}
                  style={pos}
                >
                  <IconSlot name={safeDeco[i]} onChange={(v) => setDeco(i, v)} size="2.4em" ghost={false} lineArt={lineArt} />
                </span>
              )
            })}

            {page.showHeader && (
              <header
                ref={headerRef}
                onMouseDown={(e) => {
                  if (printPreview) return
                  e.stopPropagation()
                  onActivate?.()
                  onSelect({ id: 'header', kind: 'header', pageId: page.id })
                }}
                style={{
                  fontSize: meta.headerStyle?.fontSize ? `${meta.headerStyle.fontSize}pt` : (meta.headerFontPt ? `${meta.headerFontPt}pt` : undefined),
                  fontFamily: meta.headerStyle?.fontFamily || undefined,
                  color: meta.headerStyle?.color || undefined,
                  backgroundColor: meta.headerStyle?.bg && meta.headerStyle.bg !== 'transparent' ? meta.headerStyle.bg : undefined,
                  borderColor: meta.headerStyle?.borderColor || undefined,
                  borderStyle: meta.headerStyle?.borderColor && meta.headerStyle?.borderStyle !== 'none' ? (meta.headerStyle.borderStyle || 'solid') : undefined,
                  borderWidth: meta.headerStyle?.borderColor && meta.headerStyle?.borderStyle !== 'none' ? `${meta.headerStyle.borderWidth ?? 2}px` : undefined,
                  borderRadius: meta.headerStyle?.radius != null ? `${meta.headerStyle.radius}px` : undefined,
                  opacity: meta.headerStyle?.opacity != null ? meta.headerStyle.opacity : undefined,
                  padding: (meta.headerStyle?.bg && meta.headerStyle.bg !== 'transparent') || (meta.headerStyle?.borderColor && meta.headerStyle?.borderStyle !== 'none') ? '0.45em 0.65em' : undefined,
                  WebkitPrintColorAdjust: 'exact',
                  printColorAdjust: 'exact',
                }}
                className={`sel-item relative z-10 mb-3 rounded-xl ${borderTile && !hideBorder ? 'mt-3' : ''} ${isSelTarget('header') ? 'is-sel' : ''}`}
              >
                {isSelTarget('header') && (
                  <div data-html2canvas-ignore="true" className="no-print print:hidden pointer-events-none absolute inset-0 z-20 rounded-xl">
                    {[
                      ['nw', '-left-1.5 -top-1.5 cursor-nwse-resize'],
                      ['ne', '-right-1.5 -top-1.5 cursor-nesw-resize'],
                      ['se', '-right-1.5 -bottom-1.5 cursor-nwse-resize'],
                      ['sw', '-left-1.5 -bottom-1.5 cursor-nesw-resize'],
                    ].map(([dir, cls]) => (
                      <span
                        key={dir}
                        onPointerDown={startHeaderResize(dir)}
                        title="Kéo góc để phóng to/thu nhỏ phần đầu phiếu"
                        className={`pointer-events-auto absolute h-2.5 w-2.5 rounded-full border-[1.5px] border-indigo-600 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.28)] transition-transform hover:scale-125 ${cls}`}
                      />
                    ))}
                  </div>
                )}
                {/* Thanh thông tin học sinh chuẩn ấn phẩm + Ô Điểm / Đánh giá gọn đẹp */}
                {(!hiddenHeaderParts.has('school') || !hiddenHeaderParts.has('date') || !hiddenHeaderParts.has('className') || !hiddenHeaderParts.has('studentName')) && (
                  <div className="flex items-stretch justify-between gap-3 border-b border-slate-200/80 pb-2 text-[0.94em]">
                    <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                      {(!hiddenHeaderParts.has('school') || !hiddenHeaderParts.has('date')) && (
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 font-semibold text-slate-700">
                          {!hiddenHeaderParts.has('school') && (
                            <Movable pos={hPos.school} onMove={(p) => setHPos('school', p)} zoom={zoom} moveMode={moveMode}>
                              <span onMouseDown={pickHeaderPart('school')} className={`sel-item inline-block px-0.5 ${isSelTarget('headerPart', 'school') ? 'is-sel' : ''}`}>
                                Trường: <Editable value={meta.school} onCommit={(v) => setMeta({ school: v })} placeholder="………………………………" />
                              </span>
                            </Movable>
                          )}
                          {!hiddenHeaderParts.has('date') && (
                            <Movable pos={hPos.date} onMove={(p) => setHPos('date', p)} zoom={zoom} moveMode={moveMode}>
                              <span onMouseDown={pickHeaderPart('date')} className={`sel-item inline-block px-0.5 ${isSelTarget('headerPart', 'date') ? 'is-sel' : ''}`}>
                                <Editable value={meta.date} onCommit={(v) => setMeta({ date: v })} placeholder="Ngày ….. / ….. / 20……" />
                              </span>
                            </Movable>
                          )}
                        </div>
                      )}
                      {(!hiddenHeaderParts.has('className') || !hiddenHeaderParts.has('studentName')) && (
                        <div className="flex flex-wrap items-baseline gap-x-5 font-semibold text-slate-800">
                          {!hiddenHeaderParts.has('studentName') && (
                            <Movable pos={hPos.studentName} onMove={(p) => setHPos('studentName', p)} zoom={zoom} moveMode={moveMode} className="min-w-0 flex-1">
                              <span onMouseDown={pickHeaderPart('studentName')} className={`sel-item inline-block px-0.5 ${isSelTarget('headerPart', 'studentName') ? 'is-sel' : ''}`}>
                                Họ và tên: <Editable value={meta.studentName} onCommit={(v) => setMeta({ studentName: v })} placeholder="………………………………………………" />
                              </span>
                            </Movable>
                          )}
                          {!hiddenHeaderParts.has('className') && (
                            <Movable pos={hPos.className} onMove={(p) => setHPos('className', p)} zoom={zoom} moveMode={moveMode}>
                              <span onMouseDown={pickHeaderPart('className')} className={`sel-item inline-block px-0.5 ${isSelTarget('headerPart', 'className') ? 'is-sel' : ''}`}>
                                Lớp: <Editable value={meta.className} onCommit={(v) => setMeta({ className: v })} placeholder="…………" />
                              </span>
                            </Movable>
                          )}
                        </div>
                      )}
                    </div>
                    {!hiddenHeaderParts.has('scoreBox') && (
                      <div
                        onMouseDown={pickHeaderPart('scoreBox')}
                        className={`score-box sel-item flex-none ${isSelTarget('headerPart', 'scoreBox') ? 'is-sel' : ''}`}
                      >
                        <span className="text-[0.68em] font-extrabold uppercase tracking-wider" style={{ color: 'var(--goal-dark, var(--accent))' }}>
                          Điểm / Nhận xét
                        </span>
                        <span className="mt-1 h-[1.35em] w-full border-b border-dotted border-slate-500" />
                      </div>
                    )}
                  </div>
                )}
                {!hiddenHeaderParts.has('titleBand') && (
                  <Movable pos={hPos.titleBand} onMove={(p) => setHPos('titleBand', p)} zoom={zoom} moveMode={moveMode}>
                    <div
                      onMouseDown={pickHeaderPart('titleBand')}
                      className={`title-band sel-item ${isSelTarget('headerPart', 'titleBand') ? 'is-sel' : ''}`}
                    >
                      <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
                        {!hiddenHeaderParts.has('title') && (
                          <div
                            onMouseDown={pickHeaderPart('title')}
                            className={`sel-item font-head text-[1.42em] font-extrabold leading-tight tracking-tight ${isSelTarget('headerPart', 'title') ? 'is-sel' : ''}`}
                            style={{ color: 'var(--goal-dark, var(--accent))' }}
                          >
                            <Editable value={meta.title} onCommit={(v) => setMeta({ title: v })} />
                          </div>
                        )}
                        <span className="goal-pill">
                          <GoalBadgeIconSvg goal={meta.goal} size={13} color={photocopy || lineArt ? '#000000' : '#ffffff'} />
                          <span>{goal}</span>
                        </span>
                      </div>
                      {!hiddenHeaderParts.has('subtitle') && (
                        <div
                          onMouseDown={pickHeaderPart('subtitle')}
                          className={`sel-item mt-0.5 text-[0.95em] font-bold text-slate-700 ${isSelTarget('headerPart', 'subtitle') ? 'is-sel' : ''}`}
                        >
                          <Editable value={subtitle} onCommit={(v) => setMeta({ subtitle: v })} />
                        </div>
                      )}
                    </div>
                  </Movable>
                )}
              </header>
            )}

            {/* Chế độ Tự động xếp gọn: A4 Dọc xếp 1 cột dọc; A4 Ngang tự chia 2 cột grid-cols-2 (khung Đánh giá trải ngang toàn trang) */}
            {!freeform ? (
              <div className={`relative z-10 flex flex-1 flex-col gap-3 ${borderTile ? 'pb-4' : ''}`}>
                <div ref={blocksGridRef} className={land ? 'grid grid-cols-2 items-start gap-4' : 'flex flex-col gap-3'}>
                  {blocks.map((b, i) => {
                    const spanFull = land && isEvalBlock(b.type)
                    return (
                      <div key={b.id} className={spanFull ? 'col-span-2' : 'min-w-0'}>
                        <BlockShell b={b} index={i} exerciseNo={exerciseNos[i]} total={blocks.length} />
                      </div>
                    )
                  })}
                </div>
                {!printPreview && <AddBlock onAdd={(t) => onAdd(t, page.id)} />}
              </div>
            ) : (
              <div className="relative z-10 flex-1" />
            )}
          </div>

          {/* Đường kẻ mảnh gợi ý giới hạn 297mm (không có hộp nổi che chữ — toàn bộ nút xử lý đã chuyển lên dải ngoài tờ A4) */}
          {!printPreview && !freeform && isOver && (
            <div
              data-export-ignore="true"
              data-html2canvas-ignore="true"
              className="no-print print:hidden pointer-events-none absolute left-0 right-0 z-30 border-t-2 border-dashed border-rose-400/80"
              style={{ top: `${sheetH}px` }}
            />
          )}

          {/* Lớp Freeform: khối bài tập */}
          {freeform && blocks.map((b, i) => {
            const box = b.box || { x: 56, y: 190 + i * 180, w: sheetW - 112, h: 160, rotate: 0, z: 12 + i, locked: false }
            return (
              <CanvasBox
                key={b.id}
                item={{ ...box, id: b.id, kind: 'block', style: b.style, autoHeight: true }}
                selected={!printPreview && selected?.pageId === page.id && selected?.id === b.id}
                zoom={zoom}
                sheetW={sheetW}
                sheetH={sheetH}
                baseFontPt={meta.fontPt || 13}
                otherRects={allRects.filter((r) => r.id !== b.id)}
                onSelect={() => { if (printPreview) return; onActivate?.(); onSelect({ id: b.id, kind: 'block', pageId: page.id }) }}
                onChange={(patch, k) => onUpdateBlockBox(page.id, b.id, patch, k)}
                onGuides={setGuides}
                onDelete={() => onDeleteSelected?.(false)}
                onDuplicate={() => onDuplicateSelected?.()}
                onLayer={(d) => onLayerSelected?.(d)}
                onToggleHide={(hid) => ctx.ub(b.id, (x) => ({ ...x, hidden: hid }))}
                onToggleLock={() => onToggleLock?.({ id: b.id, kind: 'block', pageId: page.id })}
              >
                <BlockShell b={b} index={i} exerciseNo={exerciseNos[i]} total={blocks.length} freeform />
              </CanvasBox>
            )
          })}

          {/* Lớp Freeform: Sticker SVG, Văn bản, Hình khối, Ảnh tải lên */}
          {canvasItems.map((item) => (
            <CanvasBox
              key={item.id}
              item={item}
              selected={!printPreview && selected?.pageId === page.id && selected?.id === item.id}
              zoom={zoom}
              sheetW={sheetW}
              sheetH={sheetH}
              baseFontPt={meta.fontPt || 13}
              otherRects={allRects.filter((r) => r.id !== item.id)}
              onSelect={() => { if (printPreview) return; onActivate?.(); onSelect({ id: item.id, kind: 'canvas', pageId: page.id }) }}
              onChange={(patch, k) => onUpdateCanvasItem(page.id, item.id, (c) => ({ ...c, ...patch }), k)}
              onGuides={setGuides}
              onDelete={() => onDeleteSelected?.(false)}
              onDuplicate={() => onDuplicateSelected?.()}
              onLayer={(d) => onLayerSelected?.(d)}
              onToggleHide={(hid) => onUpdateCanvasItem(page.id, item.id, (c) => ({ ...c, hidden: hid }))}
              onToggleLock={() => onToggleLock?.({ id: item.id, kind: 'canvas', pageId: page.id })}
              onUpdateParams={
                item.kind === 'mathviz'
                  ? (nextParams, fieldKey) =>
                      onUpdateCanvasItem(
                        page.id,
                        item.id,
                        (c) => ({ ...c, params: nextParams }),
                        fieldKey ? `params_${item.id}_${fieldKey}` : undefined,
                      )
                  : undefined
              }
            >
              <CanvasItemContent
                item={item}
                lineArt={lineArt}
                show={enrichedCtx.show}
                onUpdate={(patch, key) => onUpdateCanvasItem(page.id, item.id, (c) => ({ ...c, ...patch }), key)}
              />
            </CanvasBox>
          ))}

          <AlignmentGuides guides={guides} />
          </div>
        </div>
      </SheetCtx.Provider>
    </div>
  )
}
