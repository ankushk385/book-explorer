import React from 'react'

export default function AccessibleImage({src, alt, ...rest}){
  const handleError = (e) => {
    e.currentTarget.src = 'https://via.placeholder.com/300x400?text=No+Cover'
  }
  return <img src={src} alt={alt} onError={handleError} {...rest} />
}
