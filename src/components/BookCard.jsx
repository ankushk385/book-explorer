import React from 'react'
import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext.jsx'
import AccessibleImage from './AccessibleImage.jsx'

export default function BookCard({book}){
  const { isFavorite, addFavorite, removeFavorite } = useFavorites()
  const id = book.id
  const info = book.volumeInfo || {}
  const title = info.title || 'Untitled'
  const authors = info.authors?.join(', ') || 'Unknown author'
  const thumb = info.imageLinks?.thumbnail || ''
  const desc = info.description || ''

  const fav = isFavorite(id)

  return (
    <article className="card" aria-labelledby={`title-${id}`}>
      <Link to={`/book/${id}`} aria-label={`See details for ${title}`}>
        <AccessibleImage className="thumb" src={thumb} alt={`Cover of ${title}`} />
      </Link>
      <div className="content">
        <h3 id={`title-${id}`}>{title}</h3>
        <div className="authors">{authors}</div>
        <p className="desc">{desc}</p>
        <div className="controls">
          {!fav ? (
            <button onClick={() => addFavorite(book)} aria-label={`Add ${title} to favorites`}>Add to Favorites</button>
          ) : (
            <button onClick={() => removeFavorite(id)} aria-label={`Remove ${title} from favorites`}>Remove Favorite</button>
          )}
          <Link className="btn" to={`/book/${id}`}>Details</Link>
        </div>
      </div>
    </article>
  )
}
