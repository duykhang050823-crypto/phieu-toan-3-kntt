import { toPng } from 'html-to-image'

const waitNextFrame = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))

// Xuất ảnh PNG siêu nét (3x pixelRatio) theo đúng danh sách trang đã chọn để gửi Zalo phụ huynh
// Tự động bật trạng thái xuất sạch (.export-clean) để loại bỏ hoàn toàn viền khung thiết kế & nút phụ trợ
export async function exportPagesToPng(pageItems, lessonNo) {
  const normalized = (pageItems || [])
    .map((item, idx) => (item && item.el ? { el: item.el, pageNo: item.pageNo ?? idx + 1 } : { el: item, pageNo: idx + 1 }))
    .filter((item) => Boolean(item.el))
  if (!normalized.length) throw new Error('Không tìm thấy trang phiếu để xuất ảnh.')

  const filter = (node) =>
    !(node?.classList && node.classList.contains('no-print')) &&
    !(node?.getAttribute && node.getAttribute('data-html2canvas-ignore') === 'true')

  for (let i = 0; i < normalized.length; i++) {
    const { el, pageNo } = normalized[i]
    el.classList.add('export-clean')
    let dataUrl
    try {
      await waitNextFrame()
      dataUrl = await toPng(el, {
        pixelRatio: 3,
        backgroundColor: '#ffffff',
        filter,
        cacheBust: true,
      })
    } finally {
      el.classList.remove('export-clean')
    }
    const a = document.createElement('a')
    a.download = `phieu-toan-3-bai-${lessonNo}-trang-${pageNo}.png`
    a.href = dataUrl
    a.click()
    if (normalized.length > 1) await new Promise((r) => setTimeout(r, 250))
  }
}
