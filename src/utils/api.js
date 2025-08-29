const BASE = 'https://www.googleapis.com/books/v1/volumes'

export function buildQuery({title, author, genre}){
  const parts = []
  if(title) parts.push(`intitle:${encodeURIComponent(title)}`)
  if(author) parts.push(`inauthor:${encodeURIComponent(author)}`)
  if(genre) parts.push(`subject:${encodeURIComponent(genre)}`)
  return parts.join('+') || 'javascript'
}

export async function fetchBooks(query, maxResults=20, startIndex=0){
  const q = buildQuery(query)
  const url = `${BASE}?q=${q}&maxResults=${maxResults}&startIndex=${startIndex}`
  const res = await fetch(url)
  if(!res.ok) throw new Error('Network error while fetching books')
  return await res.json()
}

export async function fetchBookById(id){
  const res = await fetch(`${BASE}/${id}`)
  if(!res.ok) throw new Error('Failed to fetch book')
  return await res.json()
}
