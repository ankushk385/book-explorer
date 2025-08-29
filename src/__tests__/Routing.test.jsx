import React from 'react'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../App.jsx'
import { FavoritesProvider } from '../context/FavoritesContext.jsx'

test('not found route renders Not Found', () => {
  render(
    <MemoryRouter initialEntries={['/non-existent']}>
      <FavoritesProvider>
        <App />
      </FavoritesProvider>
    </MemoryRouter>
  )
  expect(screen.getByText(/Not Found/i)).toBeInTheDocument()
})
