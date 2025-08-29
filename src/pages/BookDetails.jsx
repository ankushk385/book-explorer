import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchBookById } from '../utils/api.js'
import { useFavorites } from '../context/FavoritesContext.jsx'
import AccessibleImage from '../components/AccessibleImage.jsx'
import Loader from '../components/Loader.jsx'

export default function BookDetails(){
  const { id } = useParams()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [note, setNote] = useState('')
  const { isFavorite, addFavorite, removeFavorite, upsertNote, getNote } = useFavorites()

  useEffect(() => {
    const run = async () => {
      try{
        const res = await fetchBookById(id)
        setBook(res)
      }catch(err){
        setError(err.message || 'Failed to load book')
      }finally{
        setLoading(false)
      }
    }
    run()
  }, [id])

  useEffect(() => {
    setNote(getNote(id) || '')
  }, [id, getNote])

  if(loading) return <Loader label="Loading book details..." />
  if(error) return <p className="error">{error}</p>
  if(!book) return <p>Not found.</p>

  const info = book.volumeInfo || {}
  const title = info.title || 'Untitled'
  const authors = info.authors?.join(', ') || 'Unknown author'
  const thumb = info.imageLinks?.thumbnail || ''
  const desc = info.description || 'No description available.'
  const published = info.publishedDate || '—'
  const publisher = info.publisher || '—'
  const categories = info.categories?.join(', ') || '—'
  const fav = isFavorite(id)

  const handleSaveNote = () => {
    upsertNote(id, note)
  }

  return (
    <section className="details">
      <div>
        <AccessibleImage className="cover" src={thumb} alt={`Cover of ${title}`} />
      </div>
      <div>
        <h1>{title}</h1>
        <p className="meta" aria-label="Authors">By {authors}</p>
        <p className="meta">Published: {published} — {publisher}</p>
        <p className="meta">Categories: {categories}</p>
        <p style={{marginTop:'.75rem'}} dangerouslySetInnerHTML={{__html: desc}}></p>

        <div className="controls" style={{marginTop:'1rem'}}>
          {!fav ? (
            <button onClick={() => addFavorite(book)} aria-label={`Add ${title} to favorites`}>Add to Favorites</button>
          ) : (
            <button onClick={() => removeFavorite(id)} aria-label={`Remove ${title} from favorites`}>Remove Favorite</button>
          )}
        </div>

        <div style={{marginTop:'1rem'}}>
          <label htmlFor="note">Notes/Tags (optional)</label>
          <textarea id="note" className="note-input" value={note} onChange={e=>setNote(e.target.value)} placeholder="e.g., Great for beginners; JS fundamentals, etc."/>
          <div className="controls">
            <button onClick={handleSaveNote}>Save Note</button>
          </div>
        </div>
      </div>
    </section>
  )
}
