import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  AlignCenter, AlignLeft, AlignRight, ArrowDownToLine, ArrowUpToLine,
  Bold, Copy, Italic, Lock, Minus, Palette, Plus, RotateCcw, Trash2, Underline, Unlock,
} from 'lucide-react'

const FONTS = [
  ['"Be Vietnam Pro", Nunito, sans-serif', 'Be Vietnam Pro'],
  ['Nunito, sans-serif', 'Nunito'],
  ['Quicksand, sans-serif', 'Quicksand'],
  ['"Baloo 2", sans-serif', 'Baloo 2'],
  ['"Comic Neue", cursive', 'Comic Neue'],
]

const BORDERS = [
  ['none', 'Không viền'],
  ['solid', 'Nét liền'],
  ['dashed', 'Nét đứt'],
  ['dotted', 'Nét chấm'],
]

const BG_SWATCHES = [
  '#ffffff', '#f8fafc', '#eef2ff', '#ecfeff',
  '#f0fdf4', '#fefce8', '#fff7ed', '#fdf2f8',
]

const POPOVER_W = 284
const VIEWPORT_PAD = 12

const Sep = () => <span className="mx-1 h-5 w-px flex-none bg-slate-200" />
const IBtn = ({ active, title, onClick, children, danger }) => (
  <button
    type="button"
    title={title}
    aria-label={title}
    onClick={onClick}
    className={`flex h-8 w-8 flex-none cursor-pointer items-center justify-center rounded-lg border text-sm font-bold transition-colors ${
      danger ? 'border-transparent text-rose-600 hover:bg-rose-50'
      : active ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
      : 'border-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`}
  >
    {children}
  </button>
)

// Thanh công cụ ngữ cảnh 1 dòng duy nhất (chiều cao cố định 44px, Progressive Disclosure)
export default function CanvaToolbar({ selected, onStyle, onLayer, onDuplicate, onToggleLock, onDelete }) {
  const [popOpen, setPopOpen] = useState(false)
  const [popPos, setPopPos] = useState(null)
  const triggerRef = useRef(null)
  const popoverRef = useRef(null)

  const updatePopPos = useCallback(() => {
    const el = triggerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const vw = window.innerWidth
    const vh = window.innerHeight
    let left = rect.left
    if (left + POPOVER_W > vw - VIEWPORT_PAD) {
      left = vw - POPOVER_W - VIEWPORT_PAD
    }
    left = Math.max(VIEWPORT_PAD, left)
    const top = Math.min(rect.bottom + 8, vh - 120)
    const maxHeight = Math.max(200, vh - top - VIEWPORT_PAD)
    setPopPos({ left: Math.round(left), top: Math.round(top), maxHeight })
  }, [])

  useEffect(() => { setPopOpen(false) }, [selected?.id])

  useLayoutEffect(() => {
    if (!popOpen) return
    updatePopPos()
  }, [popOpen, updatePopPos])

  useEffect(() => {
    if (!popOpen) return
    const onDown = (e) => {
      if (triggerRef.current?.contains(e.target) || popoverRef.current?.contains(e.target)) return
      setPopOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        setPopOpen(false)
      }
    }
    const onReposition = () => updatePopPos()
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onReposition)
    window.addEventListener('scroll', onReposition, true)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onReposition)
      window.removeEventListener('scroll', onReposition, true)
    }
  }, [popOpen, updatePopPos])

  if (!selected) return null
  const { kind, style = {}, locked } = selected
  const hasText = kind === 'block' || kind === 'text' || kind === 'g3frame' || (kind === 'shape' && ['ribbon', 'titleFrame', 'summaryBox'].includes(selected.shape))
  const hasBox = kind !== 'sticker' && kind !== 'g3sticker'
  const fs = style.fontSize || 13
  const curBorderStyle = style.borderStyle || (style.borderColor ? 'solid' : 'none')
  const curBorderWidth = style.borderWidth ?? 2
  const curRadius = style.radius ?? 10
  const curOpacity = style.opacity ?? 1

  const resetBgBorder = () => {
    onStyle({
      bg: undefined,
      borderColor: undefined,
      borderStyle: undefined,
      borderWidth: undefined,
      radius: undefined,
      opacity: 1,
    })
  }

  return (
    <div
      data-html2canvas-ignore="true"
      onMouseDown={(e) => e.stopPropagation()}
      className="no-print print:hidden relative z-40 flex h-11 flex-none items-center gap-1 overflow-visible border-b border-slate-200/90 bg-white/95 px-3.5 text-xs backdrop-blur-sm"
    >
      <span className="mr-1.5 flex-none rounded-lg bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700 ring-1 ring-indigo-200/80">
        {kind === 'block' ? 'Khối bài tập' : kind === 'text' ? 'Văn bản' : kind === 'sticker' || kind === 'g3sticker' ? 'Sticker' : kind === 'g3frame' ? 'Khung SVG' : kind === 'image' ? 'Hình ảnh' : 'Thành phần'}
      </span>

      {hasText && (
        <>
          <select
            aria-label="Chọn phông chữ tiểu học"
            title="Chọn phông chữ thân thiện học sinh tiểu học"
            value={style.fontFamily || FONTS[0][0]}
            onChange={(e) => onStyle({ fontFamily: e.target.value })}
            className="h-8 w-28 flex-none cursor-pointer rounded-lg border border-slate-300 bg-white px-2 font-bold text-slate-800"
          >
            {FONTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>

          <div className="flex flex-none items-center rounded-lg border border-slate-300 bg-white">
            <button type="button" title="Giảm cỡ chữ" aria-label="Giảm cỡ chữ" onClick={() => onStyle({ fontSize: Math.max(8, +(fs - 1).toFixed(1)) })} className="flex h-8 w-7 cursor-pointer items-center justify-center hover:bg-slate-100"><Minus size={13} /></button>
            <span className="w-8 text-center font-bold text-slate-800">{fs}</span>
            <button type="button" title="Tăng cỡ chữ" aria-label="Tăng cỡ chữ" onClick={() => onStyle({ fontSize: Math.min(36, +(fs + 1).toFixed(1)) })} className="flex h-8 w-7 cursor-pointer items-center justify-center hover:bg-slate-100"><Plus size={13} /></button>
          </div>

          <label title="Chọn màu chữ" className="flex h-8 flex-none cursor-pointer items-center gap-1 rounded-lg border border-slate-300 bg-white px-1.5 font-bold text-slate-800">
            <span>A</span>
            <input type="color" aria-label="Màu chữ" value={style.color || '#111827'} onChange={(e) => onStyle({ color: e.target.value })} className="h-5 w-5 cursor-pointer border-0 bg-transparent p-0" />
          </label>

          <IBtn active={style.bold} title="In đậm" onClick={() => onStyle({ bold: !style.bold })}><Bold size={15} /></IBtn>
          <IBtn active={style.italic} title="In nghiêng" onClick={() => onStyle({ italic: !style.italic })}><Italic size={15} /></IBtn>
          <IBtn active={style.underline} title="Gạch chân" onClick={() => onStyle({ underline: !style.underline })}><Underline size={15} /></IBtn>
          <Sep />
          <IBtn active={!style.align || style.align === 'left'} title="Căn trái" onClick={() => onStyle({ align: 'left' })}><AlignLeft size={15} /></IBtn>
          <IBtn active={style.align === 'center'} title="Căn giữa" onClick={() => onStyle({ align: 'center' })}><AlignCenter size={15} /></IBtn>
          <IBtn active={style.align === 'right'} title="Căn phải" onClick={() => onStyle({ align: 'right' })}><AlignRight size={15} /></IBtn>
          <Sep />
        </>
      )}

      {/* Popover Nền & Viền render qua createPortal (z-index: 9999) để không bao giờ bị tờ A4 che khuất */}
      <div className="relative flex-none">
        <button
          ref={triggerRef}
          type="button"
          title="Chỉnh màu nền, màu viền, kiểu viền, độ dày, bo góc và độ mờ"
          onClick={() => setPopOpen((o) => !o)}
          className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 font-bold transition-colors ${
            popOpen
              ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-xs'
              : 'border-slate-300 bg-white text-slate-700 hover:border-indigo-300 hover:bg-slate-50'
          }`}
        >
          <Palette size={14} /> Nền &amp; Viền
        </button>

        {popOpen && popPos && createPortal(
          <div
            ref={popoverRef}
            data-html2canvas-ignore="true"
            onMouseDown={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
            className="no-print print:hidden thin-scroll fixed overflow-y-auto rounded-2xl border border-slate-200/90 bg-white p-3.5 text-xs shadow-2xl shadow-slate-900/15"
            style={{
              left: `${popPos.left}px`,
              top: `${popPos.top}px`,
              width: `${POPOVER_W}px`,
              maxHeight: `${popPos.maxHeight}px`,
              zIndex: 9999,
            }}
          >
            <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="font-extrabold text-slate-800">Tùy chỉnh Nền &amp; Viền</span>
              <button
                type="button"
                onClick={resetBgBorder}
                title="Đặt lại nền & viền về mặc định ban đầu"
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-bold text-slate-600 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
              >
                <RotateCcw size={11} /> Đặt lại
              </button>
            </div>

            {hasBox && (
              <>
                {/* Màu nền khối */}
                <div className="mb-3">
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="font-bold text-slate-700">Màu nền khối</span>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="color"
                        aria-label="Chọn màu nền khối"
                        value={style.bg && style.bg !== 'transparent' ? style.bg : '#ffffff'}
                        onChange={(e) => onStyle({ bg: e.target.value })}
                        className="h-6 w-8 cursor-pointer rounded border border-slate-300 bg-white p-0.5"
                      />
                      <button
                        type="button"
                        onClick={() => onStyle({ bg: 'transparent' })}
                        className={`cursor-pointer rounded-lg border px-2 py-0.5 text-[10.5px] font-bold transition-colors ${
                          !style.bg || style.bg === 'transparent'
                            ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        Trong suốt
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {BG_SWATCHES.map((col) => (
                      <button
                        key={col}
                        type="button"
                        title={`Màu nền ${col}`}
                        onClick={() => onStyle({ bg: col })}
                        className={`h-5 w-5 cursor-pointer rounded-md border transition-transform hover:scale-110 ${
                          style.bg === col ? 'border-indigo-600 ring-2 ring-indigo-300' : 'border-slate-300'
                        }`}
                        style={{ backgroundColor: col }}
                      />
                    ))}
                  </div>
                </div>

                {/* Màu viền & Kiểu viền */}
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="font-bold text-slate-700">Màu viền</span>
                  <input
                    type="color"
                    aria-label="Chọn màu viền"
                    value={style.borderColor || '#4f46e5'}
                    onChange={(e) => onStyle({
                      borderColor: e.target.value,
                      borderStyle: curBorderStyle !== 'none' ? curBorderStyle : 'solid',
                      borderWidth: curBorderWidth || 2,
                    })}
                    className="h-6 w-8 cursor-pointer rounded border border-slate-300 bg-white p-0.5"
                  />
                </div>

                <div className="mb-2.5 flex items-center justify-between">
                  <span className="font-bold text-slate-700">Kiểu viền</span>
                  <select
                    aria-label="Chọn kiểu viền"
                    value={curBorderStyle}
                    onChange={(e) => onStyle({
                      borderStyle: e.target.value,
                      borderColor: e.target.value === 'none' ? '' : (style.borderColor || '#4f46e5'),
                      borderWidth: e.target.value === 'none' ? 0 : (curBorderWidth || 2),
                    })}
                    className="h-7 cursor-pointer rounded-lg border border-slate-300 bg-white px-2 font-bold text-slate-800"
                  >
                    {BORDERS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </div>

                {curBorderStyle !== 'none' && (
                  <div className="mb-2.5">
                    <div className="mb-0.5 flex justify-between font-bold text-slate-700">
                      <span>Độ dày viền</span>
                      <span className="text-indigo-600">{curBorderWidth}px</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={6}
                      step={1}
                      value={curBorderWidth}
                      onChange={(e) => onStyle({ borderWidth: Number(e.target.value) })}
                      className="w-full cursor-pointer accent-indigo-600"
                    />
                  </div>
                )}

                {/* Bo góc */}
                <div className="mb-2.5">
                  <div className="mb-0.5 flex justify-between font-bold text-slate-700">
                    <span>Bo góc</span>
                    <span className="text-indigo-600">{curRadius}px</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={32}
                    value={curRadius}
                    onChange={(e) => onStyle({ radius: Number(e.target.value) })}
                    className="w-full cursor-pointer accent-indigo-600"
                  />
                </div>
              </>
            )}

            {/* Độ mờ Opacity 10% – 100% */}
            <div>
              <div className="mb-0.5 flex justify-between font-bold text-slate-700">
                <span>Độ mờ (Opacity)</span>
                <span className="text-indigo-600">{Math.round(curOpacity * 100)}%</span>
              </div>
              <input
                type="range"
                min={0.1}
                max={1}
                step={0.05}
                value={curOpacity}
                onChange={(e) => onStyle({ opacity: Number(e.target.value) })}
                className="w-full cursor-pointer accent-indigo-600"
              />
            </div>
          </div>,
          document.body,
        )}
      </div>

      <Sep />
      <IBtn title="Đưa lên lớp trên (Bring Forward)" onClick={() => onLayer(1)}><ArrowUpToLine size={15} /></IBtn>
      <IBtn title="Đưa xuống lớp dưới (Send Backward)" onClick={() => onLayer(-1)}><ArrowDownToLine size={15} /></IBtn>
      <IBtn title="Nhân bản nhanh (Ctrl+D)" onClick={onDuplicate}><Copy size={15} /></IBtn>
      <IBtn active={locked} title={locked ? 'Mở khóa vị trí' : 'Khóa vị trí để không kéo lệch'} onClick={onToggleLock}>
        {locked ? <Lock size={15} /> : <Unlock size={15} />}
      </IBtn>
      <IBtn danger title="Xóa (Delete / Backspace)" onClick={onDelete}><Trash2 size={15} /></IBtn>
    </div>
  )
}
