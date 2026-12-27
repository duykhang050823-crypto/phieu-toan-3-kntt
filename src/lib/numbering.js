// Helper đánh số thứ tự bài tập xuyên trang (Global Continuous Numbering)
// - Trang tiếp nối của cùng 1 phiếu (showHeader === false): nối tiếp runningIndex (Trang 1: 1,2,3 -> Trang 2: 4,5...).
// - Phiếu độc lập mới (Phiếu B, Phân hóa 3 mức, hoặc trang mới có bật đầu phiếu): reset runningIndex = 0 để bắt đầu từ 1.
// - Trang Đáp án GV: ánh xạ đúng số thứ tự từ khối gốc (_srcBlockId) của phiếu học sinh.
// - Không đếm các khối bị ẩn (!block.hidden) hoặc phi bài tập (explore, selfeval, praise, footer, text, heading, sticker).

export const NON_EXERCISE_TYPES = new Set([
  'selfeval',
  'praise',
  'footer',
  'explore',
  'text',
  'heading',
  'sticker',
])

export function isNumberedExerciseBlock(block) {
  if (!block || typeof block !== 'object') return false
  if (block.hidden) return false
  if (block.unnumbered) return false
  return !NON_EXERCISE_TYPES.has(block.type)
}

export function buildBlockNumberMap(pages = []) {
  const map = {}
  let runningIndex = 0

  ;(pages || []).forEach((pg, pageIdx) => {
    if (!pg) return
    const isAnswerPage = !!(pg.forceAnswer || pg.isAnswerSheet)

    if (isAnswerPage) {
      let ansFallback = 0
      ;(pg.blocks || []).forEach((b) => {
        if (!isNumberedExerciseBlock(b)) return
        if (b._srcBlockId && map[b._srcBlockId] != null) {
          map[b.id] = map[b._srcBlockId]
        } else {
          ansFallback += 1
          map[b.id] = ansFallback
        }
      })
      return
    }

    const startsNewSheet =
      pageIdx === 0 ||
      pg.resetNumbering === true ||
      (pg.showHeader === true && pg.continueNumbering !== true)

    if (startsNewSheet) {
      runningIndex = 0
    }

    ;(pg.blocks || []).forEach((b) => {
      if (!isNumberedExerciseBlock(b)) return
      runningIndex += 1
      map[b.id] = runningIndex
    })
  })

  return map
}
