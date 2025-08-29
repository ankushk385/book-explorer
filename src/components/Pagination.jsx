import React from 'react'

export default function Pagination({page, total, pageSize, onChange}){
  const totalPages = Math.ceil(total / pageSize)
  if(totalPages <= 1) return null

  const prev = () => onChange(Math.max(1, page-1))
  const next = () => onChange(Math.min(totalPages, page+1))

  return (
    <nav className="pagination" aria-label="Pagination">
      <button onClick={prev} disabled={page===1} aria-label="Previous page">Prev</button>
      <span aria-live="polite" className="badge">Page {page} / {totalPages}</span>
      <button onClick={next} disabled={page===totalPages} aria-label="Next page">Next</button>
    </nav>
  )
}
