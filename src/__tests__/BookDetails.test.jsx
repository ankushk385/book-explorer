import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { FavoritesProvider } from '../context/FavoritesContext.jsx'
import BookDetails from '../pages/BookDetails.jsx'

global.fetch = jest.fn(() => Promise.resolve({
  ok: true,
  json: () => Promise.resolve({ id:'abc', volumeInfo: { title:'Test Book', authors:['A'], description:'Hello' } })
}))

test('loads and renders book details', async () => {
  render(
    <MemoryRouter initialEntries={['/book/abc']}>
      <FavoritesProvider>
        <Routes>
          <Route path="/book/:id" element={<BookDetails />} />
        </Routes>
      </FavoritesProvider>
    </MemoryRouter>
  )
  await waitFor(() => expect(screen.getByRole('heading', {name:/Test Book/})).toBeInTheDocument())
})
