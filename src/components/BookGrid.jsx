import React from 'react'
import BookCard from './BookCard.jsx'

export default function BookGrid({books}){
  if(!books?.length) return <p>No books found.</p>
  return (
    <div className="grid" role="list">
      {books.map(b => (
        <div role="listitem" key={b.id}>
          <BookCard book={b} />
        </div>
      ))}
    </div>
  )
}
