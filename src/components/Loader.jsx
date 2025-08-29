import React from 'react'

export default function Loader({label = 'Loading...'}){
  return (
    <div role="status" aria-live="polite" style={{padding:'1rem'}}>
      <span className="visually-hidden">{label}</span>
      <span>{label}</span>
    </div>
  )
}
