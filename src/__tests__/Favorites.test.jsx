import React from 'react'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import FavoritesPage from '../pages/FavoritesPage.jsx'
import { FavoritesProvider } from '../context/FavoritesContext.jsx'

test('shows empty favorites', () => {
  render(
    <BrowserRouter>
      <FavoritesProvider>
        <FavoritesPage />
      </FavoritesProvider>
    </BrowserRouter>
  )
  expect(screen.getByText(/Your Favorites/i)).toBeInTheDocument()
})
