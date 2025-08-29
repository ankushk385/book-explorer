import React, { useEffect, useMemo, useState } from 'react'
import SearchForm from '../components/SearchForm.jsx'
import BookGrid from '../components/BookGrid.jsx'
import Loader from '../components/Loader.jsx'
import Pagination from '../components/Pagination.jsx'
import { fetchBooks } from '../utils/api.js'

const PAGE_SIZE = 20

export default function SearchPage(){
  const [query, setQuery] = useState({ title:'', author:'', genre:'' })
  const [books, setBooks] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = (q) => {
    setQuery(q)
    setPage(1)
  }

  useEffect(() => {
    const run = async () => {
      if(!query.title && !query.author && !query.genre){
        setBooks([]); setTotal(0); return
      }
      setLoading(true); setError('')
      try{
        const startIndex = (page - 1) * PAGE_SIZE
        const res = await fetchBooks(query, PAGE_SIZE, startIndex)
        setBooks(res.items || [])
        setTotal(res.totalItems || (res.items?.length || 0))
      }catch(err){
        setError(err.message || 'Failed to fetch books')
      }finally{
        setLoading(false)
      }
    }
    run()
  }, [query, page])

  return (
    <section aria-labelledby="search-heading">
      <div className="header">
        <h2 id="search-heading">Search Books</h2>
        <span className="badge" aria-live="polite">{total} results</span>
      </div>
      <SearchForm onSearch={handleSearch} initialValues={query} />
      {loading && <Loader label="Searching books..." />}
      {error && <p className="error">{error}</p>}
      {!loading && !error && <BookGrid books={books} />}
      <Pagination page={page} total={total} pageSize={PAGE_SIZE} onChange={setPage} />
    </section>
  )
}
