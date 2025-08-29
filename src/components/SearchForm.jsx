import React, { useState } from 'react'
import ErrorMessage from './ErrorMessage.jsx'

export default function SearchForm({onSearch, initialValues}){
  const [title, setTitle] = useState(initialValues?.title || '')
  const [author, setAuthor] = useState(initialValues?.author || '')
  const [genre, setGenre] = useState(initialValues?.genre || '')
  const [error, setError] = useState('')

  const onSubmit = (e) => {
    e.preventDefault()
    if(!title && !author && !genre){
      setError('Please enter at least one field to search.')
      return
    }
    setError('')
    onSearch({title, author, genre})
  }

  return (
    <form onSubmit={onSubmit} aria-label="Search books form" noValidate>
      <div className="form-grid">
        <div>
          <label htmlFor="title">Title</label>
          <input id="title" name="title" value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g., Clean Code" />
        </div>
        <div>
          <label htmlFor="author">Author</label>
          <input id="author" name="author" value={author} onChange={e=>setAuthor(e.target.value)} placeholder="e.g., Martin" />
        </div>
        <div>
          <label htmlFor="genre">Genre / Keyword</label>
          <input id="genre" name="genre" value={genre} onChange={e=>setGenre(e.target.value)} placeholder="e.g., JavaScript" />
        </div>
        <div>
          <button type="submit">Search</button>
        </div>
      </div>
      <ErrorMessage message={error} />
    </form>
  )
}
