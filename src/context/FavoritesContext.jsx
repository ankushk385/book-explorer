import React, { createContext, useContext, useMemo, useReducer } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

const FavoritesContext = createContext(null)

function reducer(state, action){
  switch(action.type){
    case 'INIT':
      return action.payload
    case 'ADD':
      if(state.items.find(b => b.id === action.book.id)) return state
      return { ...state, items: [...state.items, action.book] }
    case 'REMOVE':
      return { ...state, items: state.items.filter(b => b.id !== action.id), notes: Object.fromEntries(Object.entries(state.notes).filter(([k]) => k !== action.id)) }
    case 'UPSERT_NOTE':
      return { ...state, notes: { ...state.notes, [action.id]: action.note } }
    default:
      return state
  }
}

export function FavoritesProvider({children}){
  const [persisted, setPersisted] = useLocalStorage('book-explorer:favorites', { items: [], notes: {} })
  const [state, dispatch] = useReducer(reducer, persisted)

  React.useEffect(() => { dispatch({type:'INIT', payload: persisted}) }, []) // init from storage
  React.useEffect(() => { setPersisted(state) }, [state, setPersisted])

  const value = useMemo(() => ({
    favorites: state.items,
    addFavorite: (book) => dispatch({type:'ADD', book}),
    removeFavorite: (id) => dispatch({type:'REMOVE', id}),
    isFavorite: (id) => state.items.some(b => b.id === id),
    upsertNote: (id, note) => dispatch({type:'UPSERT_NOTE', id, note}),
    getNote: (id) => state.notes[id]
  }), [state])

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites(){
  const ctx = useContext(FavoritesContext)
  if(!ctx) throw new Error('useFavorites must be used within FavoritesProvider')
  return ctx
}
