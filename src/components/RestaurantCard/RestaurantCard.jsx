'use client'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart } from '@fortawesome/free-solid-svg-icons'
import { faHeart as faRegularHeart } from '@fortawesome/free-regular-svg-icons'
import { useState } from 'react'
export default function RestaurantCard({ image, location, name, isNew }) {
  const [isLiked, setIsLiked] = useState(false)

  return (
    <section className='restaurant'>
      <img src={image} alt={name}></img>
      {isNew && <span className='new-badge'>Nouveau</span>}
      <div className='restaurant-info'>
        <h3>{name}</h3>
        <span>{location}</span>
        <button
          className={`favoriteButton ${isLiked ? 'is-liked' : ''}`}
          onClick={(e) => {
            e.preventDefault()
            setIsLiked(!isLiked)
          }}
          aria-label={isLiked ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        >
          <FontAwesomeIcon icon={isLiked ? faHeart : faRegularHeart} />
        </button>
      </div>
    </section>
  )
}
