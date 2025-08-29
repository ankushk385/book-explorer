import React from 'react'
import { NavLink } from 'react-router-dom'

export default function NavBar(){
  return (
    <nav className="nav" aria-label="Primary">
      <NavLink to="/" end className={({isActive}) => isActive ? 'active' : ''} aria-label="Go to search page">Search</NavLink>
      <NavLink to="/favorites" className={({isActive}) => isActive ? 'active' : ''} aria-label="Go to favorites">Favorites</NavLink>
      <span className="badge" aria-live="polite" aria-atomic="true">Book Explorer</span>
    </nav>
  )
}
