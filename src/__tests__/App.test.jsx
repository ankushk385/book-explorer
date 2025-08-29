import React from 'react'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import App from '../App.jsx'
import { FavoritesProvider } from '../context/FavoritesContext.jsx'

test('renders navbar links', () => {
  render(
    <BrowserRouter>
      <FavoritesProvider>
        <App />
      </FavoritesProvider>
    </BrowserRouter>
  )
  expect(screen.getByRole('link', {name:/search/i})).toBeInTheDocument()
  expect(screen.getByRole('link', {name:/favorites/i})).toBeInTheDocument()
})
