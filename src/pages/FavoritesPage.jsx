import React from 'react'
import { useFavorites } from '../context/FavoritesContext.jsx'
import BookGrid from '../components/BookGrid.jsx'

export default function FavoritesPage(){
  const { favorites } = useFavorites()
  return (
    <section aria-labelledby="fav-heading">
      <div className="header">
        <h2 id="fav-heading">Your Favorites</h2>
        <span className="badge">{favorites.length} saved</span>
      </div>
      <BookGrid books={favorites} />
    </section>
  )
}
