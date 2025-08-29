# Book Explorer (React + Vite, JS only)

A responsive, accessible React app to search Google Books, view details, and manage a favorites list with notes.

## Features
- **Multi-field search** (title, author, genre/keyword) with validation
- **Responsive grid** with title, authors, cover, and brief description
- **Details page** at `/book/:id` (lazy-loaded for performance)
- **Favorites**: add/remove, persisted in `localStorage`, and **notes/tags**
- **Routing**: `/`, `/book/:id`, `/favorites` with React Router v6
- **Accessibility**: semantic HTML, ARIA attributes, keyboard-friendly
- **Performance**: code-splitting, memoized context usage
- **Testing**: Jest + React Testing Library (form, routing, details, basics)

## Getting Started
```bash
# 1) Install deps
npm install

# 2) Run dev server
npm run dev

# 3) Build production
npm run build

# 4) Run tests
npm test
```

Open the dev server URL from your terminal output (usually http://localhost:5173).

> Note: The Google Books API used here does **not** require an API key for basic queries.

## Project Structure
```
book-explorer/
  src/
    components/      # UI building blocks
    context/         # Favorites global state
    hooks/           # Reusable hooks
    pages/           # Route pages
    utils/           # API utilities
    __tests__/       # Jest + RTL tests
    tests/setupTests.js
  public/            # (optional) static assets
```

## Implementation Notes
- **Search**: builds a `q` string using `intitle:`, `inauthor:`, and `subject:`.
- **Pagination**: client paging with Google API `startIndex`/`maxResults`.
- **Favorites**: stored `{ items: Book[], notes: Record<id,string> }` in `localStorage`.
- **Error handling**: friendly alerts + fallbacks for missing images.
- **CSS**: simple dark theme; tweak `:root` colors as desired.

## Accessibility
- Proper ARIA labels for nav, forms, pagination, and live regions.
- `AccessibleImage` adds a reasonable placeholder if a cover fails to load.

## Performance
- Details page uses `React.lazy` + `Suspense`.
- Context updates are kept minimal; values memoized.

## License
MIT
