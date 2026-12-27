// Bộ đồ họa vector SVG chuẩn ấn phẩm Toán Tiểu học (sắc nét ở mọi tỉ lệ phóng & in 3x)
import React from 'react'

/* 1. Mũi tên nối chuỗi phép tính (thay thế ký tự ASCII ───▶) */
export function ArrowConnectorSvg({ width = 46, height = 14, color = '#1E293B', className = '' }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 48 14"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2 7H40M34 2.5L41.5 7L34 11.5"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/* 2. Tia số vector chuẩn SGK (vạch chia đều + đầu mũi tên sắc nét) */
export function NumberLineTrackSvg({ count = 6, color = '#1E293B', className = '' }) {
  const n = Math.max(2, count)
  const w = 420
  const padL = 28
  const padR = 36
  const span = (w - padL - padR) / Math.max(1, n - 1)
  return (
    <svg
      viewBox={`0 0 ${w} 22`}
      preserveAspectRatio="none"
      className={`w-full ${className}`}
      style={{ height: '1.1em' }}
      aria-hidden="true"
    >
      <line x1="6" y1="11" x2={w - 14} y2="11" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
      <polygon points={`${w - 4},11 ${w - 17},5 ${w - 17},17`} fill={color} />
      {Array.from({ length: n }).map((_, i) => {
        const x = padL + i * span
        return <line key={i} x1={x} y1="4" x2={x} y2="18" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      })}
    </svg>
  )
}

/* 3. Bó que tính chục & que rời chuẩn Tiểu học */
export function TenStickBundleSvg({ tens = 2, ones = 3, lineArt = false, accent = '#0284C7' }) {
  const safeT = Math.max(0, Math.min(5, tens))
  const safeO = Math.max(0, Math.min(9, ones))
  const stroke = '#0F172A'
  return (
    <svg viewBox="0 0 220 72" className="h-full w-full" aria-label={`${safeT} bó chục và ${safeO} que rời`}>
      {Array.from({ length: safeT }).map((_, bi) => {
        const bx = 12 + bi * 32
        return (
          <g key={`b${bi}`} transform={`translate(${bx}, 6)`}>
            {Array.from({ length: 5 }).map((__, si) => (
              <rect
                key={si}
                x={si * 4.2}
                y="2"
                width="3.4"
                height="56"
                rx="1.5"
                fill={lineArt ? '#FFFFFF' : '#FDE68A'}
                stroke={stroke}
                strokeWidth="1.2"
              />
            ))}
            <rect
              x="-1.5"
              y="26"
              width="24"
              height="7"
              rx="3"
              fill={lineArt ? '#FFFFFF' : accent}
              stroke={stroke}
              strokeWidth="1.4"
            />
          </g>
        )
      })}
      {Array.from({ length: safeO }).map((_, oi) => (
        <rect
          key={`o${oi}`}
          x={18 + safeT * 32 + oi * 7}
          y="10"
          width="4"
          height="52"
          rx="1.8"
          fill={lineArt ? '#FFFFFF' : '#BAE6FD'}
          stroke={stroke}
          strokeWidth="1.2"
        />
      ))}
    </svg>
  )
}

/* 4. Khối lập phương 3D Isometric chuẩn tỉ lệ hình học (có nét đứt cạnh khuất) */
export function IsometricCubeSvg({ size = 84, label = '', lineArt = false, accent = '#0284C7' }) {
  const stroke = '#0F172A'
  return (
    <svg width={size} height={size} viewBox="0 0 110 110" aria-label={label || 'Khối lập phương 3D'}>
      {/* Cạnh khuất nét đứt */}
      <line x1="55" y1="16" x2="55" y2="62" stroke={stroke} strokeWidth="1.3" strokeDasharray="3 3" opacity="0.55" />
      <line x1="20" y1="78" x2="55" y2="62" stroke={stroke} strokeWidth="1.3" strokeDasharray="3 3" opacity="0.55" />
      <line x1="90" y1="78" x2="55" y2="62" stroke={stroke} strokeWidth="1.3" strokeDasharray="3 3" opacity="0.55" />
      {/* Mặt trên */}
      <polygon points="55,16 90,34 55,52 20,34" fill={lineArt ? '#FFFFFF' : '#E0F2FE'} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      {/* Mặt trái */}
      <polygon points="20,34 55,52 55,94 20,76" fill={lineArt ? '#FFFFFF' : '#BAE6FD'} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      {/* Mặt phải */}
      <polygon points="90,34 55,52 55,94 90,76" fill={lineArt ? '#FFFFFF' : accent} fillOpacity={lineArt ? 1 : 0.35} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      {label && (
        <text x="55" y="106" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={stroke}>{label}</text>
      )}
    </svg>
  )
}

/* 5. Các huy hiệu SVG vector tinh tế thay thế hoàn toàn emoji trên tờ phiếu */
export function RuleStarBadgeSvg({ size = 14, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" className="inline-block flex-none">
      <path d="M10 2L12.4 6.9L17.8 7.7L13.9 11.5L14.8 16.9L10 14.3L5.2 16.9L6.1 11.5L2.2 7.7L7.6 6.9L10 2Z" fill={color} stroke={color} strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  )
}

export function AlertLensBadgeSvg({ size = 14, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" className="inline-block flex-none">
      <circle cx="9" cy="9" r="5.5" stroke={color} strokeWidth="2" />
      <path d="M13.2 13.2L17.5 17.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <circle cx="9" cy="9" r="1.4" fill={color} />
    </svg>
  )
}

export function TargetGoalBadgeSvg({ size = 14, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" className="inline-block flex-none">
      <circle cx="10" cy="10" r="7.5" stroke={color} strokeWidth="1.8" />
      <circle cx="10" cy="10" r="4.2" stroke={color} strokeWidth="1.6" />
      <circle cx="10" cy="10" r="1.6" fill={color} />
    </svg>
  )
}

export function SpeedBoltBadgeSvg({ size = 14, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" className="inline-block flex-none">
      <path d="M11.2 2L4 11.2H10L8.8 18L16 8.8H10L11.2 2Z" fill={color} stroke={color} strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  )
}

export function RobotMiniBadgeSvg({ size = 15, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="inline-block flex-none">
      <line x1="12" y1="3" x2="12" y2="6.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="2.5" r="1.5" fill={color} />
      <rect x="4" y="6.5" width="16" height="13" rx="4" stroke={color} strokeWidth="2" />
      <circle cx="9.2" cy="12.5" r="1.4" fill={color} />
      <circle cx="14.8" cy="12.5" r="1.4" fill={color} />
      <path d="M9 16.2H15" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

/* 6. Biểu tượng mục tiêu tiết học SVG dùng trong Header phiếu A4 (không phụ thuộc emoji) */
export function GoalBadgeIconSvg({ goal = 'lt', size = 13, color = 'currentColor' }) {
  if (goal === 'kp') {
    return (
      <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" className="inline-block flex-none">
        <circle cx="10" cy="10" r="7.5" stroke={color} strokeWidth="1.8" />
        <polygon points="13.5,6.5 11.2,11.2 6.5,13.5 8.8,8.8" fill={color} />
      </svg>
    )
  }
  if (goal === 'hd') {
    return (
      <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" className="inline-block flex-none">
        <path d="M13.8 3.2L16.8 6.2L7 16H4V13L13.8 3.2Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    )
  }
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" className="inline-block flex-none">
      <path d="M6 3H14V8.5C14 10.9 12.2 12.8 10 12.8C7.8 12.8 6 10.9 6 8.5V3Z" stroke={color} strokeWidth="1.7" />
      <path d="M6 5H3.5C3.5 7.4 4.5 8.8 6 9M14 5H16.5C16.5 7.4 15.5 8.8 14 9" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M10 12.8V16.5M7 16.5H13" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}
