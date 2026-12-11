import React, { useMemo, useState } from 'react'
import { BookOpen, Frame, Search, Sparkles, Sticker, X } from 'lucide-react'
import { normalizeVi } from '../data/themes'
import { G3_STICKER_CATS, G3_STICKERS, G3StickerSvg } from '../data/grade3Stickers'
import { G3_FRAME_GROUPS, G3_FRAME_PRESETS } from './Grade3Frames'
import { MATH_VIZ_PRESETS } from './MathVisualizers'
import { ADD_TYPES_CLASSIC, ADD_TYPES_NEW } from './SheetPreview'

const SUB_TABS = [
  { id: 'math3', label: 'Khối Toán 3', icon: BookOpen },
  { id: 'games', label: 'Bài sinh động', icon: Sparkles },
  { id: 'frames', label: 'Khung & Hình', icon: Frame },
  { id: 'stickers', label: 'Sticker Lớp 3', icon: Sticker },
]

// 12 Khối sư phạm Toán 3 – KNTT
const PEDAGOGICAL_12 = [
  { id: 'longdiv', mode: 'block', label: '1. Đặt tính chia cột dọc (T)', desc: '2–5 chữ số : 1 chữ số (hết & dư)' },
  { id: 'expr', mode: 'block', label: '2. Tính giá trị biểu thức số', desc: '2 dòng dấu = thẳng hàng, ngoặc ()' },
  { id: 'word2', mode: 'block', label: '3. Sơ đồ đoạn thẳng + Lời văn 2 bước', desc: 'Nhiều hơn, ít hơn, gấp/giảm lần' },
  { id: 'placevalue', mode: 'block', label: '4. Bảng cấu tạo số đến 100 000', desc: 'Chục nghìn → Đơn vị · Viết/Đọc số' },
  { id: 'fraction', mode: 'viz', label: '5. Một phần mấy (1/2 – 1/9)', desc: 'SVG chia đều hình + phân số chuẩn' },
  { id: 'areaGrid', mode: 'viz', label: '6. Lưới 1 cm² & Hình ghép L / H', desc: 'Tính chu vi, diện tích ô vuông' },
  { id: 'circleGeo', mode: 'viz', label: '7a. Hình tròn tâm O', desc: 'Bán kính, đường kính, nhãn điểm' },
  { id: 'angleGeo', mode: 'viz', label: '7b. Góc vuông & Thước Ê ke', desc: 'Góc vuông / không vuông + ê ke' },
  { id: 'measure3', mode: 'viz', label: '8. Đo lường Lớp 3 (mm, g, ml, °C)', desc: 'Thước mm, Cân g, Ca ml, Nhiệt kế' },
  { id: 'clock', mode: 'viz', label: '9. Đồng hồ 60 vạch & La Mã I–XII', desc: 'Phút lẻ 5:43 · 9 giờ kém 10' },
  { id: 'calendar', mode: 'viz', label: '10. Tờ lịch tháng tự sinh (T2–CN)', desc: 'Đếm ngày, tìm thứ trong tuần' },
  { id: 'vnMoney', mode: 'viz', label: '11. Thẻ Tiền Việt Nam', desc: '1 000 đ – 500 000 đ rõ khi photo' },
  { id: 'statstable', mode: 'block', label: '12. Bảng số liệu thống kê chuẩn', desc: '2–5 cột kèm câu hỏi phân tích' },
]

// 10 Dạng bài tập sinh động mới cho Lớp 3
const GAMES_10 = [
  { id: 'cipher', label: '1. Giải mã mật thư di tích VN', desc: 'Tính đúng ghép từ khóa (HẠ LONG...)' },
  { id: 'roundmachine', label: '2. Cỗ máy làm tròn số', desc: 'SVG hộp máy vào → ra chuẩn SGK' },
  { id: 'mulwheel', label: '3. Vòng quay Bảng nhân – chia', desc: 'Bánh răng × 6, 7, 8, 9 & phép chia' },
  { id: 'pyramid', label: '4. Tháp 4 tầng & Tam giác tích', desc: 'Tư duy nâng cao lớp 3' },
  { id: 'romanmaze', label: '5. Mê cung Số La Mã (I → XX)', desc: 'Tự tô đường đúng khi bật Đáp án GV' },
  { id: 'racechain', label: '6. Đường đua Gấp – Giảm liên hoàn', desc: '4 chặng mũi tên tính chuỗi' },
  { id: 'areacompare', label: '7. So sánh diện tích lưới cm²', desc: '2 hình cạnh nhau + dấu >, <, =' },
  { id: 'minimarket', label: '8. Quầy hàng Siêu thị mini', desc: 'Tính tổng tiền & tiền thừa VNĐ' },
  { id: 'probbox', label: '9. Khung Xác suất (Xúc xắc)', desc: 'Chắc chắn – Có thể – Không thể' },
  { id: 'robotquiz', label: '10. Thẻ "Góc Rô-bốt đố em"', desc: 'Thử thách tư duy mở rộng' },
]

export default function ElementsTab({ onAdd, onAddCanvas }) {
  const [subTab, setSubTab] = useState('math3')
  const [query, setQuery] = useState('')
  const [stickerCat, setStickerCat] = useState('all')

  const q = normalizeVi(query)

  const insertPed = (item) => {
    if (item.mode === 'block') {
      onAdd(item.id)
      return
    }
    const mv = MATH_VIZ_PRESETS.find((x) => x.vizType === item.id)
    if (mv) {
      onAddCanvas({ kind: 'mathviz', vizType: mv.vizType, w: mv.w, h: mv.h, params: { ...mv.params } })
    }
  }

  const filteredPed = useMemo(
    () => PEDAGOGICAL_12.filter((x) => !q || normalizeVi(`${x.label} ${x.desc}`).includes(q)),
    [q],
  )
  const filteredGames = useMemo(
    () => GAMES_10.filter((x) => !q || normalizeVi(`${x.label} ${x.desc}`).includes(q)),
    [q],
  )
  const filteredFrames = useMemo(
    () => G3_FRAME_PRESETS.filter((x) => !q || x.searchKey.includes(q)),
    [q],
  )
  const filteredStickers = useMemo(
    () => G3_STICKERS.filter((s) => (stickerCat === 'all' || s.cat === stickerCat) && (!q || s.searchKey.includes(q))),
    [stickerCat, q],
  )

  return (
    <div className="flex flex-col gap-3">
      {/* Thanh tìm kiếm tiếng Việt không dấu */}
      <div className="relative">
        <Search size={14} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm thành phần (vd: chia, la ma, dong ho, robot)…"
          aria-label="Tìm thành phần Toán 3"
          className="h-9 w-full rounded-xl border-2 border-slate-200 bg-white pl-8 pr-8 text-xs font-semibold text-slate-800 focus:border-blue-500"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Xóa từ khóa"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-700"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* 4 Sub-tabs lọc nhanh */}
      <div className="grid grid-cols-2 gap-1.5">
        {SUB_TABS.map(({ id, label, icon: I }) => {
          const on = subTab === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => setSubTab(id)}
              className={`flex min-h-[36px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 px-2 text-[11px] font-extrabold transition-colors ${
                on ? 'border-blue-600 bg-blue-600 text-white shadow-xs' : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50'
              }`}
            >
              <I size={13} />
              <span>{label}</span>
            </button>
          )
        })}
      </div>

      {/* TAB 1: KHỐI TOÁN 3 – KNTT (12 KHỐI SƯ PHẠM + ĐÁNH GIÁ) */}
      {subTab === 'math3' && (
        <div className="flex flex-col gap-3">
          <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-3 shadow-xs">
            <div className="mb-1.5 font-head text-sm font-extrabold text-blue-950">12 Khối sư phạm Toán 3 – KNTT</div>
            <p className="mb-2 text-[11px] font-semibold text-blue-900/75">Bấm để chèn thẳng lên A4 · Tự đồng bộ Đáp án GV &amp; In Đen Trắng</p>
            <div className="flex flex-col gap-1.5">
              {filteredPed.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => insertPed(item)}
                  className="flex cursor-pointer flex-col rounded-xl border border-blue-200 bg-white px-2.5 py-2 text-left transition-colors hover:border-blue-500 hover:bg-blue-50"
                >
                  <span className="text-xs font-extrabold text-slate-900">+ {item.label}</span>
                  <span className="text-[10px] font-semibold text-slate-500">{item.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-3 shadow-xs">
            <div className="mb-1.5 font-head text-sm font-extrabold text-amber-950">Đánh giá &amp; Khen thưởng Lớp 3</div>
            <div className="flex flex-col gap-1.5">
              <button type="button" onClick={() => onAdd('selfeval')} className="flex min-h-[36px] cursor-pointer items-center justify-between rounded-xl border border-amber-200 bg-white px-2.5 text-xs font-bold text-slate-800 hover:bg-amber-50">
                <span>+ Góc tự đánh giá &amp; Chinh phục</span><span className="text-[10px] text-slate-500">3 mức</span>
              </button>
              <button type="button" onClick={() => onAdd('praise')} className="flex min-h-[36px] cursor-pointer items-center justify-between rounded-xl border border-amber-200 bg-white px-2.5 text-xs font-bold text-slate-800 hover:bg-amber-50">
                <span>+ Lời nhận xét của thầy/cô</span><span className="text-[10px] text-slate-500">5 sao</span>
              </button>
              <button type="button" onClick={() => onAdd('footer')} className="flex min-h-[36px] cursor-pointer items-center justify-between rounded-xl border border-amber-300 bg-amber-100/80 px-2.5 text-xs font-extrabold text-amber-950 hover:bg-amber-100">
                <span>+ Cụm chân trang đầy đủ</span><span className="text-[10px] text-amber-800">Cả 2 khung</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 10 DẠNG BÀI TẬP SINH ĐỘNG MỚI + CƠ BẢN */}
      {subTab === 'games' && (
        <div className="flex flex-col gap-3">
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-3 shadow-xs">
            <div className="mb-1.5 font-head text-sm font-extrabold text-indigo-950">10 Dạng bài tập tư duy Lớp 3 ✨</div>
            <div className="flex flex-col gap-1.5">
              {filteredGames.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => onAdd(g.id)}
                  className="flex cursor-pointer flex-col rounded-xl border border-indigo-200 bg-white px-2.5 py-2 text-left transition-colors hover:border-indigo-500 hover:bg-indigo-50"
                >
                  <span className="text-xs font-extrabold text-indigo-950">+ {g.label}</span>
                  <span className="text-[10px] font-semibold text-slate-500">{g.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
            <div className="mb-1.5 font-head text-xs font-extrabold uppercase text-slate-500">Dạng SGK &amp; Trò chơi mở rộng</div>
            <div className="grid grid-cols-2 gap-1.5">
              {[...ADD_TYPES_CLASSIC, ...ADD_TYPES_NEW].map(([t, l]) => (
                <button key={t} type="button" onClick={() => onAdd(t)}
                  className="min-h-[34px] cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-2 text-left text-[11px] font-bold text-slate-700 hover:border-amber-400 hover:bg-amber-50">
                  + {l}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: 20 KHUNG & HÌNH KHỐI TRANG TRÍ LỚP 3 + KÍ TỰ TOÁN */}
      {subTab === 'frames' && (
        <div className="flex flex-col gap-3">
          {G3_FRAME_GROUPS.map((grp) => {
            const list = filteredFrames.filter((f) => f.group === grp.id)
            if (!list.length) return null
            return (
              <div key={grp.id} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
                <div className="mb-2 font-head text-xs font-extrabold uppercase tracking-wide text-slate-600">{grp.label}</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {list.map((fr) => (
                    <button
                      key={fr.id}
                      type="button"
                      onClick={() => onAddCanvas({ kind: 'g3frame', frameId: fr.id, w: fr.w, h: fr.h, text: fr.text })}
                      className="flex min-h-[44px] cursor-pointer flex-col justify-center rounded-xl border border-slate-200 bg-slate-50/70 px-2 py-1.5 text-left hover:border-blue-400 hover:bg-blue-50"
                    >
                      <span className="text-[11px] font-extrabold leading-tight text-slate-800">+ {fr.label}</span>
                      <span className="mt-0.5 truncate text-[9.5px] font-semibold text-slate-500">{fr.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            )
          })}

          <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-3 shadow-xs">
            <div className="mb-1.5 font-head text-xs font-extrabold uppercase text-sky-900">Kí tự &amp; Dấu Toán học rời</div>
            <div className="flex flex-wrap gap-1">
              {['+', '−', '×', ':', '=', '>', '<', '?', '(', ')', 'mm', 'cm²', 'g', 'ml', '°C', 'đ'].map((sym) => (
                <button
                  key={sym}
                  type="button"
                  onClick={() => onAddCanvas({
                    kind: 'text',
                    text: sym,
                    w: sym.length > 1 ? 64 : 46,
                    h: 46,
                    style: { fontFamily: '"Baloo 2", sans-serif', fontSize: 20, bold: true, align: 'center', color: '#0f172a' },
                  })}
                  className="flex h-8 min-w-[34px] cursor-pointer items-center justify-center rounded-lg border border-sky-200 bg-white px-2 font-head text-sm font-extrabold text-slate-800 hover:border-sky-500 hover:bg-sky-100"
                >
                  {sym}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: 60 STICKER SVG LỚP 3 (TRONG SUỐT 100%, 6 NHÓM CON) */}
      {subTab === 'stickers' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="font-head text-sm font-extrabold text-slate-900">60 Sticker SVG Lớp 3</span>
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-800">Trong suốt 100%</span>
          </div>
          <div className="thin-scroll mb-2.5 flex gap-1 overflow-x-auto pb-1">
            {G3_STICKER_CATS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setStickerCat(c.id)}
                className={`flex-none cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-1 text-[10.5px] font-extrabold transition-colors ${
                  stickerCat === c.id ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {filteredStickers.map((st) => (
              <button
                key={st.id}
                type="button"
                title={st.label}
                onClick={() => onAddCanvas({ kind: 'g3sticker', stickerId: st.id, w: 80, h: 80 })}
                className="flex h-16 cursor-pointer flex-col items-center justify-center rounded-xl border border-slate-100 bg-slate-50/70 p-1 hover:border-blue-400 hover:bg-blue-50"
              >
                <G3StickerSvg id={st.id} size="34px" />
                <span className="mt-0.5 max-w-full truncate text-[9.5px] font-bold text-slate-700">{st.label}</span>
              </button>
            ))}
          </div>
          {filteredStickers.length === 0 && (
            <p className="py-4 text-center text-xs font-semibold text-slate-400">Không tìm thấy sticker phù hợp.</p>
          )}
        </div>
      )}
    </div>
  )
}
