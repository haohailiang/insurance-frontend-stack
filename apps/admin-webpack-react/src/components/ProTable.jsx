import { useEffect, useMemo, useRef, useState } from 'react'

export default function ProTable({ columns, rows }) {
  const viewport = useRef(null)
  const [scrollTop, setScrollTop] = useState(() => Number(sessionStorage.getItem('react:scroll') || 0))
  const rowHeight = 48
  const height = 480

  useEffect(() => {
    if (viewport.current) viewport.current.scrollTop = scrollTop
    return () => sessionStorage.setItem('react:scroll', String(scrollTop))
  }, [scrollTop])

  const { start, visible } = useMemo(() => {
    const first = Math.max(0, Math.floor(scrollTop / rowHeight) - 5)
    const count = Math.ceil(height / rowHeight) + 10
    return { start: first, visible: rows.slice(first, first + count) }
  }, [rows, scrollTop])

  return (
    <div>
      <div
        ref={viewport}
        className="viewport"
        style={{ height }}
        onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
      >
        <div style={{ height: rows.length * rowHeight, position: 'relative' }}>
          {visible.map((row, index) => (
            <div
              key={row.id}
              className="vrow"
              style={{ transform: `translateY(${(start + index) * rowHeight}px)`, height: rowHeight }}
            >
              {columns.map((col) => (
                <span key={col.prop} style={{ width: col.width ? col.width : '20%' }}>
                  {row[col.prop]}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="foot">共 {rows.length.toLocaleString()} 行 · DOM 行 {visible.length}</div>
    </div>
  )
}
