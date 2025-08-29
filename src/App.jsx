import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar.jsx'
import SearchPage from './pages/SearchPage.jsx'
import FavoritesPage from './pages/FavoritesPage.jsx'
import Loader from './components/Loader.jsx'

const BookDetails = lazy(() => import('./pages/BookDetails.jsx'))

export default function App() {
  return (
    <div className="app">
      <NavBar />
      <main className="container" role="main">
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/book/:id" element={
            <Suspense fallback={<Loader label="Loading book details..." />}>
              <BookDetails />
            </Suspense>
          } />
          <Route path="*" element={<p>Not Found</p>} />
        </Routes>
      </main>
    </div>
  )
}
